import en from "../locales/en.json";
import hi from "../locales/hi.json";
import ta from "../locales/ta.json";
import bn from "../locales/bn.json";
import te from "../locales/te.json";
import mr from "../locales/mr.json";
import gu from "../locales/gu.json";
import kn from "../locales/kn.json";
import ml from "../locales/ml.json";
import pa from "../locales/pa.json";
import or_ from "../locales/or.json";
import as_ from "../locales/as.json";
import ur from "../locales/ur.json";

export type SupportedLanguage = "ta" | "en" | "hi";

export const LANGS: { code: SupportedLanguage; script: string }[] = [
  { code: "ta", script: "தமிழ்" },
  { code: "en", script: "English" },
  { code: "hi", script: "हिन्दी" },
];

/** BCP-47 tags for browser speech APIs (STT / TTS). */
export const SPEECH_TAG: Record<string, string> = {
  ta: "ta-IN",
  en: "en-IN",
  hi: "hi-IN",
  bn: "bn-IN",
  te: "te-IN",
  mr: "mr-IN",
  gu: "gu-IN",
  kn: "kn-IN",
  ml: "ml-IN",
  pa: "pa-IN",
  or: "or-IN",
  as: "as-IN",
  ur: "ur-IN",
};

// All available locales
const locales: Record<string, any> = {
  en,
  hi,
  ta,
  bn,
  te,
  mr,
  gu,
  kn,
  ml,
  pa,
  or: or_,
  as: as_,
  ur,
};

function resolveKey(obj: any, key: string): string | undefined {
  if (!obj || typeof obj !== "object") return undefined;

  // 1. Direct key on root object
  if (typeof obj[key] === "string" && obj[key].trim() !== "") {
    return obj[key];
  }

  // 2. Direct key in ui namespace (e.g. obj.ui["hero.h1"])
  if (obj.ui && typeof obj.ui[key] === "string" && obj.ui[key].trim() !== "") {
    return obj.ui[key];
  }

  // 3. Dot-nested path traversal (e.g. "hero.h1" -> obj.hero.h1 or obj.ui.hero.h1)
  const parts = key.split(".");
  let cur = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") {
      cur = undefined;
      break;
    }
    cur = cur[part];
  }
  if (typeof cur === "string" && cur.trim() !== "") {
    return cur;
  }

  // Try dot-nested in obj.ui
  if (obj.ui && typeof obj.ui === "object") {
    let curUi = obj.ui;
    for (const part of parts) {
      if (curUi == null || typeof curUi !== "object") {
        curUi = undefined;
        break;
      }
      curUi = curUi[part];
    }
    if (typeof curUi === "string" && curUi.trim() !== "") {
      return curUi;
    }
  }

  return undefined;
}

/**
 * Creates a translation function t(key) for the given locale.
 * Strict Fallback Order:
 * 1. Selected language (lang)
 * 2. English (en)
 * 3. Key name (key)
 *
 * RULE: NEVER falls back to Tamil unless Tamil is the actively selected language.
 * RULE: Logs console.warn in development when a key is missing.
 */
export function makeT(lang: string) {
  const isDev = Boolean(import.meta.env?.DEV);

  return (key: string): string => {
    // 1. Try selected language
    const langObj = locales[lang];
    const val = resolveKey(langObj, key);
    if (val !== undefined) {
      return val;
    }

    // 2. Fall back to English (NEVER to Tamil)
    if (lang !== "en") {
      const enVal = resolveKey(locales.en, key);
      if (enVal !== undefined) {
        return enVal;
      }
    }

    // 3. Fall back to key name and log warning in development
    if (isDev) {
      console.warn(`[i18n] Missing translation for key: "${key}" in language: "${lang}"`);
    }
    return key;
  };
}

/**
 * Shared category / status / docType label lookup with fallback to English then formatted key.
 */
export function shared_(lang: string, ns: string, key: string): string {
  const isDev = Boolean(import.meta.env?.DEV);

  const cur = locales[lang]?.[ns]?.[key];
  if (cur !== undefined && cur !== null && String(cur).trim() !== "") {
    return String(cur);
  }

  // Fall back to English
  if (lang !== "en") {
    const enVal = locales.en?.[ns]?.[key];
    if (enVal !== undefined && enVal !== null && String(enVal).trim() !== "") {
      return String(enVal);
    }
  }

  if (isDev) {
    console.warn(`[i18n] Missing shared label for [${ns}][${key}] in language: "${lang}"`);
  }
  return key.replace(/_/g, " ");
}

export { formatBenefit } from "./schemesData";
