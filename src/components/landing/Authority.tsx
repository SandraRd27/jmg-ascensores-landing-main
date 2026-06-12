import { useLang } from "./LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Authority() {
  const { t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  const stats = [
    { value: "+25", label: t.authority.stat1Label },
    { value: "100%", label: t.authority.stat2Label },
    { value: "24/7", label: t.authority.stat3Label },
  ];

  const testimonials = [
    {
      quote: t.authority.test1Quote,
      author: "Carlos M.",
      role: t.authority.test1Role,
    },
    {
      quote: t.authority.test2Quote,
      author: "Patricia S.",
      role: t.authority.test2Role,
    },
  ];

  return (
    <section
      id="casos"
      className="relative isolate overflow-hidden bg-[#003b73] py-24 text-white sm:py-32 bg-blend-overlay bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,59,115,0.85), rgba(0,59,115,0.85)), url('https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid gap-10 sm:grid-cols-3">
          {stats.map((s, index) => (
            <div 
              key={s.label} 
              className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="font-heading text-5xl font-black tracking-tight text-[#f5b301] sm:text-7xl">
                {s.value}
              </div>
              <div className="mt-3 text-sm font-bold uppercase tracking-widest text-white/80">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {testimonials.map((tt, index) => (
            <figure
              key={tt.author}
              className={`rounded-2xl bg-white p-8 text-[#333] shadow-xl transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${400 + index * 200}ms` }}
            >
              <svg
                className="h-8 w-8 text-[#f5b301]"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M7.17 6C4.32 6 2 8.32 2 11.17V18h6.83v-6.83H5.17c0-1.66 1.34-3 3-3V6h-1zm10 0c-2.85 0-5.17 2.32-5.17 5.17V18h6.83v-6.83h-3.66c0-1.66 1.34-3 3-3V6h-1z" />
              </svg>
              <blockquote className="mt-6 text-lg italic leading-relaxed text-[#333]/90">
                "{tt.quote}"
              </blockquote>
              <figcaption className="mt-6 border-t border-[#d9d9d9] pt-6 flex items-center justify-between">
                <div>
                  <div className="font-heading text-lg font-bold text-[#003b73]">{tt.author}</div>
                  <div className="text-sm font-medium text-[#333]/70">{tt.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
