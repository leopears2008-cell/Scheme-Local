import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { makeT, shared_, SupportedLanguage } from "./i18n";
import { getProfile, saveProfile, ProfileData } from "./profile-vault";

interface Ctx {
  lang: SupportedLanguage;
  setLang: (l: SupportedLanguage | string) => void;
  t: (k: string) => string;
  label: (ns: string, k: string) => string;
  profile: ProfileData;
  updateProfile: (p: ProfileData) => Promise<void>;
  sessionId: string;
}

const C = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(C);

const VALID_LANGS: SupportedLanguage[] = ["ta", "en", "hi"];

function getInitialLang(): SupportedLanguage {
  try {
    const saved = localStorage.getItem("msg_lang") || localStorage.getItem("sahayak-lang");
    if (saved && VALID_LANGS.includes(saved as SupportedLanguage)) {
      return saved as SupportedLanguage;
    }
  } catch {}
  return "en";
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SupportedLanguage>(getInitialLang);
  const [profile, setProfile] = useState<ProfileData>({});
  const sessionId = useMemo(() => crypto.randomUUID(), []);

  useEffect(() => {
    getProfile().then(setProfile).catch(() => undefined);
  }, []);

  const updateProfile = useCallback(async (p: ProfileData) => {
    const merged = { ...profile, ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined && v !== "")) };
    setProfile(merged);
    await saveProfile(merged);
  }, [profile]);

  const setLang = useCallback((l: string) => {
    const validLang = (VALID_LANGS.includes(l as SupportedLanguage) ? l : "en") as SupportedLanguage;
    try {
      localStorage.setItem("msg_lang", validLang);
      localStorage.setItem("sahayak-lang", validLang);
    } catch {}
    setLangState(validLang);
    document.documentElement.lang = validLang;
    document.documentElement.dir = "ltr";
  }, []);

  // Ensure document language is set on mount and when lang changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
  }, [lang]);

  const t = useMemo(() => makeT(lang), [lang]);
  const label = useCallback((ns: string, k: string) => shared_(lang, ns, k), [lang]);

  return (
    <C.Provider value={{ lang, setLang, t, label, profile, updateProfile, sessionId }}>
      {children}
    </C.Provider>
  );
}
