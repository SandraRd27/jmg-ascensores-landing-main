import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLang } from "./LangContext";
import { getWaUrl } from "./translations";

export function Hero() {
  const { lang, t } = useLang();
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#003b73] text-white">
      {/* Background image */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Heavy gradient overlay for readable white text */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#003b73]/95 to-[#003b73]/75"
      />
      
      {/* Decorative vertical elevator shaft lines */}
      <div aria-hidden className="absolute inset-0 flex justify-center opacity-[0.07] pointer-events-none">
        <div className="w-full max-w-7xl flex justify-between px-4">
          <div className="w-[1px] h-full bg-white"></div>
          <div className="w-[1px] h-full bg-white"></div>
          <div className="w-[1px] h-full bg-white"></div>
          <div className="w-[1px] h-full bg-white"></div>
          <div className="w-[1px] h-full bg-white"></div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-white/90 backdrop-blur animate-fade-in-up" style={{ animationDelay: '0ms' }}>
            <span className="h-2 w-2 rounded-full bg-[#f5b301]" />
            {t.hero.badge}
          </div>
          <h1 className="font-heading text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl animate-fade-in-up opacity-0" style={{ animationDelay: '150ms' }}>
            {t.hero.h1}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl animate-fade-in-up opacity-0" style={{ animationDelay: '300ms' }}>
            {t.hero.sub}
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center animate-fade-in-up opacity-0" style={{ animationDelay: '450ms' }}>
            <a
              href={getWaUrl(lang, "inspection")}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="cta_whatsapp_hero_primary"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E8E3E] px-8 py-4 text-lg font-bold text-white shadow-[0_0_20px_rgba(30,142,62,0.25)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#177132] hover:shadow-[0_0_35px_rgba(30,142,62,0.4)]"
            >
              <WhatsAppIcon className="h-6 w-6" />
              {t.hero.primary}
            </a>
            <a
              href="#casos"
              data-analytics-event="cta_portfolio_hero"
              className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/5 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:border-white"
            >
              {t.hero.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
