import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { isSupportedLanguage, makeT, shared_, SupportedLanguage } from "./i18n";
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

function getInitialLang(): SupportedLanguage {
  try {
    const saved = localStorage.getItem("msg_lang") || localStorage.getItem("sahayak-lang");
    if (saved && isSupportedLanguage(saved)) {
      return saved;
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
    const validLang: SupportedLanguage = isSupportedLanguage(l) ? l : "en";
    try {
      localStorage.setItem("msg_lang", validLang);
      localStorage.setItem("sahayak-lang", validLang);
    } catch {}
    setLangState(validLang);
  }, []);

  // Ensure document language is set on mount and when lang changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
  }, [lang]);

  const t = useMemo(() => makeT(lang), [lang]);
  const label = useCallback((ns: string, k: string) => shared_(lang, ns, k), [lang]);
  const value = useMemo(
    () => ({ lang, setLang, t, label, profile, updateProfile, sessionId }),
    [lang, setLang, t, label, profile, updateProfile, sessionId]
  );

  return <C.Provider value={value}>{children}</C.Provider>;
}
