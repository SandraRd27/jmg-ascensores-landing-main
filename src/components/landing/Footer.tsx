import { Mail, MapPin } from "lucide-react";
import { useLang } from "./LangContext";

const LOGO_URL = "https://i.postimg.cc/Jhd75f8V/jmg-logo-(2).png";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-[#001020] pt-20 pb-10 text-white border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div>
            <img
              src={LOGO_URL}
              alt="J.M.G. Ascensores S.R.L."
              className="h-10 md:h-12 w-auto object-contain shrink-0 max-w-[200px] md:max-w-xs brightness-0 invert opacity-90 transition-opacity hover:opacity-100"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">{t.footer.description}</p>
          </div>
          <div className="md:text-right">
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-[#f5b301]">
              {t.footer.contactLabel}
            </h3>
            <ul className="mt-6 space-y-4 text-base font-medium text-white/80">
              <li className="flex items-center gap-3 md:justify-end transition-colors hover:text-white">
                <Mail className="h-5 w-5 text-[#f5b301]" />
                <span>info@jmgascensores.com</span>
              </li>
              <li className="flex items-start gap-3 md:justify-end transition-colors hover:text-white">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f5b301]" />
                <span className="max-w-[250px] text-left md:text-right">{t.footer.address}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium uppercase tracking-wider text-white/50">
          <p>© {new Date().getFullYear()} J.M.G. Ascensores S.R.L.</p>
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
