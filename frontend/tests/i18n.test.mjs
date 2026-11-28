import test from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { formatBenefit } from "../src/lib/schemesData.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesDir = path.resolve(__dirname, "../src/locales");

const en = JSON.parse(fs.readFileSync(path.join(localesDir, "en.json"), "utf8"));
const hi = JSON.parse(fs.readFileSync(path.join(localesDir, "hi.json"), "utf8"));
const ta = JSON.parse(fs.readFileSync(path.join(localesDir, "ta.json"), "utf8"));

const testLocales = { en, hi, ta };

function resolveKey(obj, key) {
  if (!obj || typeof obj !== "object") return undefined;
  if (typeof obj[key] === "string" && obj[key].trim() !== "") return obj[key];
  if (obj.ui && typeof obj.ui[key] === "string" && obj.ui[key].trim() !== "") return obj.ui[key];

  const parts = key.split(".");
  let cur = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") {
      cur = undefined;
      break;
    }
    cur = cur[part];
  }
  if (typeof cur === "string" && cur.trim() !== "") return cur;

  if (obj.ui && typeof obj.ui === "object") {
    let curUi = obj.ui;
    for (const part of parts) {
      if (curUi == null || typeof curUi !== "object") {
        curUi = undefined;
        break;
      }
      curUi = curUi[part];
    }
    if (typeof curUi === "string" && curUi.trim() !== "") return curUi;
  }
  return undefined;
}

function createT(lang, customLocales = testLocales) {
  return (key) => {
    // 1. Current language
    const currentVal = resolveKey(customLocales[lang], key);
    if (currentVal !== undefined) return currentVal;

    // 2. English fallback (NEVER Tamil)
    if (lang !== "en") {
      const enVal = resolveKey(customLocales.en, key);
      if (enVal !== undefined) return enVal;
    }

    // 3. Key name fallback
    return key;
  };
}

test("t() returns accurate localized text for active locale", () => {
  const tEn = createT("en");
  const tHi = createT("hi");
  const tTa = createT("ta");

  assert.equal(tEn("hero.h1"), "Discover your eligibility in seconds!");
  assert.equal(tHi("hero.h1"), "अपनी पात्रता सेकंडों में जानें!");
  assert.equal(tTa("hero.h1"), "உங்கள் தகுதியை நொடியில் கண்டறியுங்கள்!");

  assert.equal(tEn("badges.central"), "Central Govt");
  assert.equal(tHi("badges.central"), "केंद्र सरकार");
  assert.equal(tTa("badges.central"), "மத்திய அரசு");

  assert.equal(tEn("category.farmer"), "Farmer");
  assert.equal(tHi("category.farmer"), "किसान");
  assert.equal(tTa("category.farmer"), "விவசாயி");
});

test("t() never returns text from another locale when key is present", () => {
  const tHi = createT("hi");
  const tTa = createT("ta");
  const tEn = createT("en");

  // Hindi must NOT contain Tamil characters
  const tamilRegex = /[\u0B80-\u0BFF]/;
  const hindiRegex = /[\u0900-\u097F]/;

  const testKeys = [
    "hero.h1",
    "hero.mic",
    "badges.central",
    "badges.state",
    "category.farmer",
    "category.women",
    "category.seniors",
    "category.students",
    "featured.title",
    "chat.welcome",
    "disclaimer"
  ];

  for (const k of testKeys) {
    const hiText = tHi(k);
    const taText = tTa(k);
    const enText = tEn(k);

    assert.equal(tamilRegex.test(hiText), false, `Hindi key ${k} unexpectedly contains Tamil text: ${hiText}`);
    assert.equal(hindiRegex.test(taText), false, `Tamil key ${k} unexpectedly contains Hindi text: ${taText}`);
    assert.equal(tamilRegex.test(enText), false, `English key ${k} unexpectedly contains Tamil text: ${enText}`);
    assert.equal(hindiRegex.test(enText), false, `English key ${k} unexpectedly contains Hindi text: ${enText}`);
  }
});

test("t() falls back to English when key is missing in selected language, NEVER to Tamil", () => {
  // Create mock locales with a missing key in Hindi and a value in Tamil
  const mockLocales = {
    en: { ui: { "test.fallback": "English Fallback Value" } },
    ta: { ui: { "test.fallback": "தமிழ் மதிப்பு (Should not be used for Hindi)" } },
    hi: { ui: {} } // missing
  };

  const tHi = createT("hi", mockLocales);
  const result = tHi("test.fallback");

  assert.equal(result, "English Fallback Value");
  assert.equal(result.includes("தமிழ்"), false);
});

test("t() falls back to key name when missing in both selected language and English", () => {
  const mockLocales = {
    en: { ui: {} },
    ta: { ui: { "test.missing": "தமிழ் மதிப்பு" } },
    hi: { ui: {} }
  };

  const tHi = createT("hi", mockLocales);
  const result = tHi("test.missing");

  // Must return the key name "test.missing", NEVER the Tamil value
  assert.equal(result, "test.missing");
  assert.notEqual(result, "தமிழ் மதிப்பு");
});

test("formatBenefit() formats amounts without embedding units into numeric data", () => {
  const tEn = createT("en");
  const tHi = createT("hi");
  const tTa = createT("ta");

  const enBenefit = formatBenefit(6000, "perYear", "en", tEn);
  const hiBenefit = formatBenefit(6000, "perYear", "hi", tHi);
  const taBenefit = formatBenefit(6000, "perYear", "ta", tTa);

  assert.equal(enBenefit, "₹6,000 / year");
  assert.equal(hiBenefit, "₹6,000 / वर्ष");
  assert.equal(taBenefit, "₹6,000 / ஆண்டு");

  // Verify Hindi does not contain Tamil characters like "ஆண்டு"
  assert.equal(/[\u0B80-\u0BFF]/.test(hiBenefit), false);
  // Verify Tamil does not contain English "installments" or Hindi
  assert.equal(/[\u0900-\u097F]/.test(taBenefit), false);

  const enOneTime = formatBenefit(300000, "oneTime", "en", tEn);
  const hiOneTime = formatBenefit(300000, "oneTime", "hi", tHi);
  const taOneTime = formatBenefit(300000, "oneTime", "ta", tTa);

  assert.equal(enOneTime, "₹3,00,000 (one-time financial assistance)");
  assert.equal(hiOneTime, "₹3,00,000 (एकमुश्त वित्तीय सहायता)");
  assert.equal(taOneTime, "₹3,00,000 (ஒருமுறை நிதி உதவி)");
});
