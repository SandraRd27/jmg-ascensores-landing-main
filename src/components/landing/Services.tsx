import { Wrench, Building2, Cpu, AlertTriangle } from "lucide-react";
import { useLang } from "./LangContext";

export function Services() {
  const { t } = useLang();

  const services = [
    {
      icon: Wrench,
      title: t.services.card1Title,
      text: t.services.card1Text,
      image:
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
      alt: t.services.card1Alt,
    },
    {
      icon: Building2,
      title: t.services.card2Title,
      text: t.services.card2Text,
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
      alt: t.services.card2Alt,
    },
    {
      icon: Cpu,
      title: t.services.card3Title,
      text: t.services.card3Text,
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      alt: t.services.card3Alt,
    },
    {
      icon: AlertTriangle,
      title: t.services.card4Title,
      text: t.services.card4Text,
      image:
        "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80",
      alt: t.services.card4Alt,
    },
  ];

  return (
    <section id="servicios" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#005baa]">
            {t.services.label}
          </span>
          <h2 className="font-heading mt-4 text-4xl font-extrabold tracking-tight text-[#333] sm:text-5xl">
            {t.services.title}
          </h2>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text, image, alt }) => (
            <div
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-black min-h-[420px] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={image}
                alt={alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
              />
              {/* Permanent Gradient overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#003b73] via-[#003b73]/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
              
              {/* Content container with glassmorphism on hover */}
              <div className="relative mt-auto flex flex-col p-6 transition-all duration-500 before:absolute before:inset-0 before:bg-[#003b73]/80 before:opacity-0 before:backdrop-blur-md before:transition-opacity before:duration-500 group-hover:before:opacity-100">
                <div className="relative z-10">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5b301] text-[#333] shadow-lg transition-transform duration-500 group-hover:scale-90">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white">{title}</h3>
                  
                  {/* Expandable description on hover via grid-rows */}
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm leading-relaxed text-white/90 opacity-0 transition-opacity duration-500 delay-100 group-hover:opacity-100 group-hover:mt-3">
                      {text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
