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

const IS_DEV = Boolean(import.meta.env?.DEV);

export function isSupportedLanguage(code: string): code is SupportedLanguage {
  return LANGS.some((l) => l.code === code);
}

// All available locales
const locales: Record<string, Record<string, unknown>> = {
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

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

function getNestedString(root: unknown, parts: string[]): string | undefined {
  let cur: unknown = root;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") {
      return undefined;
    }
    cur = (cur as Record<string, unknown>)[part];
  }
  return isNonEmptyString(cur) ? cur : undefined;
}

function resolveKey(obj: Record<string, unknown> | undefined, key: string): string | undefined {
  if (!obj || typeof obj !== "object") return undefined;

  // 1. Direct key on root object or ui namespace
  if (isNonEmptyString(obj[key])) return obj[key];

  const ui = obj.ui as Record<string, unknown> | undefined;
  if (ui && isNonEmptyString(ui[key])) return ui[key];

  // 2. Dot-nested path traversal on root object, then ui namespace
  const parts = key.split(".");
  return getNestedString(obj, parts) ?? (ui ? getNestedString(ui, parts) : undefined);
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
  return (key: string): string => {
    // 1. Try selected language
    const val = resolveKey(locales[lang], key);
    if (val !== undefined) return val;

    // 2. Fall back to English (NEVER to Tamil)
    if (lang !== "en") {
      const enVal = resolveKey(locales.en, key);
      if (enVal !== undefined) return enVal;
    }

    // 3. Fall back to key name and log warning in development
    if (IS_DEV) {
      console.warn(`[i18n] Missing translation for key: "${key}" in language: "${lang}"`);
    }
    return key;
  };
}

function readSharedEntry(localeObj: Record<string, unknown> | undefined, ns: string, key: string): string | undefined {
  const section = localeObj?.[ns];
  if (!section || typeof section !== "object") return undefined;
  const val = (section as Record<string, unknown>)[key];
  if (val === undefined || val === null) return undefined;
  const text = String(val);
  return text.trim() !== "" ? text : undefined;
}

/**
 * Shared category / status / docType label lookup with fallback to English then formatted key.
 */
export function shared_(lang: string, ns: string, key: string): string {
  const cur = readSharedEntry(locales[lang], ns, key);
  if (cur !== undefined) return cur;

  if (lang !== "en") {
    const enVal = readSharedEntry(locales.en, ns, key);
    if (enVal !== undefined) return enVal;
  }

  if (IS_DEV) {
    console.warn(`[i18n] Missing shared label for [${ns}][${key}] in language: "${lang}"`);
  }
  return key.replace(/_/g, " ");
}

export { formatBenefit } from "./schemesData";
