import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLang } from "./LangContext";
import { getWaUrl } from "./translations";

export function FinalCTA() {
  const { lang, t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-[#001f3f] py-24 text-white sm:py-32 lg:py-40">
      {/* Structural Image Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80"
          alt="Ascensor Industrial"
          className="h-full w-full object-cover opacity-20 mix-blend-luminosity grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001f3f]/90 via-[#003b73]/80 to-[#001a33]/90" />
      </div>
      
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 h-1.5 w-24 rounded-full bg-[#f5b301] shadow-[0_0_15px_rgba(245,179,1,0.5)]" />
        <h2 className="font-heading text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
          {t.finalCta.title}
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
          {t.finalCta.text}
        </p>
        <a
          href={getWaUrl(lang, "diagnosis")}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-event="cta_whatsapp_final"
          className="mt-12 inline-flex items-center justify-center gap-2 rounded-md bg-[#1E8E3E] px-10 py-5 text-lg font-bold text-white shadow-[0_0_20px_rgba(30,142,62,0.25)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#177132] hover:shadow-[0_0_35px_rgba(30,142,62,0.4)] ring-1 ring-white/10"
        >
          <WhatsAppIcon className="h-6 w-6" />
          {t.finalCta.button}
        </a>
      </div>
    </section>
  );
}
