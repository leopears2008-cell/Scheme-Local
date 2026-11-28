import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const localesDir = path.resolve(__dirname, "../src/locales");

const enPath = path.join(localesDir, "en.json");
const hiPath = path.join(localesDir, "hi.json");
const taPath = path.join(localesDir, "ta.json");

const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
const hi = JSON.parse(fs.readFileSync(hiPath, "utf8"));
const ta = JSON.parse(fs.readFileSync(taPath, "utf8"));

function getAllLeafKeys(obj, prefix = "") {
  let keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      keys = keys.concat(getAllLeafKeys(v, fullKey));
    } else {
      keys.push({ key: fullKey, value: v });
    }
  }
  return keys;
}

const enLeaves = getAllLeafKeys(en.ui, "ui");
const hiLeaves = getAllLeafKeys(hi.ui, "ui");
const taLeaves = getAllLeafKeys(ta.ui, "ui");

const enKeyMap = new Map(enLeaves.map(x => [x.key, x.value]));
const hiKeyMap = new Map(hiLeaves.map(x => [x.key, x.value]));
const taKeyMap = new Map(taLeaves.map(x => [x.key, x.value]));

let errors = [];

// 1. Check for missing keys in hi or ta
for (const [k, v] of enKeyMap.entries()) {
  if (!hiKeyMap.has(k)) {
    errors.push(`Missing key in hi.json: ${k}`);
  }
  if (!taKeyMap.has(k)) {
    errors.push(`Missing key in ta.json: ${k}`);
  }
}

// 2. Check for extra keys in hi or ta
for (const k of hiKeyMap.keys()) {
  if (!enKeyMap.has(k)) {
    errors.push(`Extra key in hi.json not in en.json: ${k}`);
  }
}
for (const k of taKeyMap.keys()) {
  if (!enKeyMap.has(k)) {
    errors.push(`Extra key in ta.json not in en.json: ${k}`);
  }
}

// 3. Check for empty values
for (const [k, v] of enKeyMap.entries()) {
  if (v === "" || v === null || v === undefined) {
    errors.push(`Empty value in en.json for key: ${k}`);
  }
}
for (const [k, v] of hiKeyMap.entries()) {
  if (v === "" || v === null || v === undefined) {
    errors.push(`Empty value in hi.json for key: ${k}`);
  }
}
for (const [k, v] of taKeyMap.entries()) {
  if (v === "" || v === null || v === undefined) {
    errors.push(`Empty value in ta.json for key: ${k}`);
  }
}

if (errors.length > 0) {
  console.error("FAIL: Key parity and non-empty check failed:");
  errors.forEach(e => console.error(" - " + e));
  process.exit(1);
} else {
  console.log(`PASS: All ${enKeyMap.size} UI keys are identical across en.json, hi.json, and ta.json with no empty values.`);
  process.exit(0);
}
