import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLang } from "./LangContext";
import { getWaUrl } from "./translations";

const LOGO_URL = "https://i.postimg.cc/Jhd75f8V/jmg-logo-(2).png";

export function Navbar() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#inicio", label: t.nav.home },
    { href: "#servicios", label: t.nav.services },
    { href: "#nosotros", label: t.nav.about },
    { href: "#casos", label: t.nav.cases },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#001a33]/95 backdrop-blur-xl border-b border-white/10 shadow-sm transition-all duration-300">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center shrink-0">
          <img
            src={LOGO_URL}
            alt="J.M.G. Ascensores S.R.L."
            className="h-10 md:h-12 w-auto object-contain shrink-0 max-w-[200px] md:max-w-xs brightness-0 invert"
          />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-white/90 transition hover:text-[#f5b301]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitcher />
          <a
            href={getWaUrl(lang, "quote")}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="cta_whatsapp_navbar"
            className="hidden items-center gap-2 rounded-md bg-[#1E8E3E] px-4 py-2 text-sm font-bold text-white shadow transition hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#177132] hover:shadow-lg sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t.nav.cta}
          </a>
          <button
            className="rounded-md p-2 text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#001a33]/95 backdrop-blur-xl lg:hidden">
          <ul className="space-y-1 px-4 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={getWaUrl(lang, "quote")}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-event="cta_whatsapp_navbar_mobile"
                className="mt-2 flex items-center justify-center gap-2 rounded-md bg-[#1E8E3E] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#177132]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.nav.cta}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
