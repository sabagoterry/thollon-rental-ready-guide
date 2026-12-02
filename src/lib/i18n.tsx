import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "fr";
export const LANG_KEY = "les-cyclamens-lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (en: string, fr: string) => string };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, tr: (en) => en });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY);
    const referrer = typeof document !== "undefined" ? document.referrer : "";

    // If coming from the French site and the user hasn't already manually chosen English
    if (referrer.startsWith("https://example-french-page.com/") && saved !== "en") {
      setLangState("fr");
      localStorage.setItem(LANG_KEY, "fr");
    } else if (saved === "fr") {
      setLangState("fr");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(LANG_KEY, l);
  }, []);

  const tr = useCallback((en: string, fr: string) => (lang === "fr" ? fr : en), [lang]);

  return <LangContext.Provider value={{ lang, setLang, tr }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
