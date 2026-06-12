import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { useLang } from "./LangContext";
import type { Lang } from "./translations";

const LANGS: Lang[] = ["ES", "EN", "PT"];

const LANG_MAP: Record<Lang, { name: string; flag: string }> = {
  ES: { name: "Español", flag: "🇪🇸" },
  EN: { name: "English", flag: "🇺🇸" },
  PT: { name: "Português", flag: "🇧🇷" },
};

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
        aria-label="Select language"
      >
        <span className="text-base leading-none">{LANG_MAP[lang].flag}</span>
        <span>{LANG_MAP[lang].name}</span>
        <ChevronDown className="h-3 w-3" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-[140px] overflow-hidden rounded-md border border-white/10 bg-white shadow-xl">
          {LANGS.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLang(l);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-[#d9d9d9]/40 ${l === lang ? "font-semibold text-[#005baa]" : "text-[#333]"}`}
            >
              <span className="text-base">{LANG_MAP[l].flag}</span>
              <span className="whitespace-nowrap">{LANG_MAP[l].name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
