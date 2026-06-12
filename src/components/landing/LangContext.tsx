import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { translations, type Lang } from "./translations";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (typeof translations)[Lang] };
const LangContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "jmg-lang";
const SUPPORTED_LANGS: Lang[] = ["ES", "EN", "PT"];

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

    const browserLang = navigator.language.slice(0, 2).toUpperCase() as Lang;
    if (SUPPORTED_LANGS.includes(browserLang)) return browserLang;
  } catch {
    // Ignore errors (e.g., localStorage disabled)
  }
  return "ES";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore errors
    }
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
