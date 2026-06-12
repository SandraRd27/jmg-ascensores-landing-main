import { ClockAlert, HardHat, FileSearch } from "lucide-react";
import { useLang } from "./LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function PainsGains() {
  const { t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  const cards = [
    {
      icon: ClockAlert,
      title: t.painsGains.card1Title,
      text: t.painsGains.card1Text,
    },
    {
      icon: HardHat,
      title: t.painsGains.card2Title,
      text: t.painsGains.card2Text,
    },
    {
      icon: FileSearch,
      title: t.painsGains.card3Title,
      text: t.painsGains.card3Text,
    },
  ];

  return (
    <section id="nosotros" className="bg-[#d9d9d9] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-4xl font-extrabold tracking-tight text-[#333] sm:text-5xl">
            {t.painsGains.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#333]/80 sm:text-xl">
            {t.painsGains.subtitle}
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className={`group rounded-2xl border border-white/60 bg-white p-8 shadow-sm transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="mb-6 inline-flex items-center justify-center rounded-2xl bg-[#005baa]/10 p-4 text-[#005baa] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#005baa] group-hover:text-white group-hover:shadow-lg">
                <Icon className="h-10 w-10" strokeWidth={1.75} />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#333]">{title}</h3>
              <p className="mt-4 text-base leading-relaxed text-[#333]/80">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
