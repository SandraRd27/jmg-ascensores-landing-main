import { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";
import { pushEvent } from "@/lib/analytics";
import { useLang } from "./LangContext";

const BREVO_ACTION =
  "https://76950fe5.sibforms.com/serve/MUIFAIb8MPeeH3_gsEOk76ZSvLOVjGsums4etaFjHyCM0LvkSrpJBOBc4TJJs3jkySTT-RDwcGpTgmlskFiLPJ8wJcOSxH5vs5BFAAOAHtEglWzFT8EayLM7ZQbUaX80gCm3GzDlCHYKPmMrJAwVeOwUx-ajUxn7aOaR0nOQb13ZZK3icvWIaMeBkF69YsKe-6S3BQRsQvZnR3Vx1A==";

export function LeadCapture() {
  const { t } = useLang();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        mode: "no-cors",
      });
    } catch {
      // no-cors swallows the response; ignore network reporting
    }
    setIsSubmitted(true);
    pushEvent({ event: "generate_lead", form_id: "lead_guide_brevo" });
  };

  return (
    <section className="bg-[#f4f6f8] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl shadow-2xl lg:grid-cols-2">
          {/* Left Side - Brand Identity */}
          <div className="relative isolate flex flex-col justify-center bg-[#003b73] p-10 text-white sm:p-16">
            <div className="absolute inset-0 -z-10 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <span className="font-heading text-sm font-bold uppercase tracking-widest text-[#f5b301]">
              {t.leadCapture.label}
            </span>
            <h2 className="font-heading mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              {t.leadCapture.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">{t.leadCapture.text}</p>
            <ul className="mt-10 space-y-4 text-base text-white/90">
              {[t.leadCapture.bullet1, t.leadCapture.bullet2, t.leadCapture.bullet3].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#f5b301]" strokeWidth={2.5} /> 
                  <span className="font-medium">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white p-10 sm:p-16 flex flex-col justify-center">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl bg-[#005baa]/5 p-10 text-center border border-[#005baa]/10 animate-fade-in-up">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f5b301] text-[#333] shadow-lg mb-6">
                  <CheckCircle2 className="h-10 w-10" strokeWidth={2.5} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#003b73]">
                  {t.leadCapture.successTitle}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#333]/70">
                  {t.leadCapture.successText}
                </p>
              </div>
            ) : (
              <form
                method="POST"
                action={BREVO_ACTION}
                onSubmit={handleSubmit}
                className="flex flex-col space-y-6"
              >
                <div className="space-y-2">
                  <label htmlFor="EMAIL" className="font-heading text-sm font-bold text-[#333] uppercase tracking-wide">
                    {t.leadCapture.emailLabel}
                  </label>
                  <input
                    id="EMAIL"
                    name="EMAIL"
                    type="email"
                    required
                    maxLength={255}
                    className="w-full rounded-xl border-2 border-[#d9d9d9] bg-[#f9f9f9] px-4 py-3.5 text-base text-[#333] outline-none transition-all focus:border-[#005baa] focus:bg-white focus:ring-4 focus:ring-[#005baa]/10"
                    placeholder={t.leadCapture.emailPlaceholder}
                  />
                </div>

                {/* Hidden fields required by Brevo */}
                <input type="text" name="email_address_check" defaultValue="" className="hidden" />
                <input type="hidden" name="locale" value="es" />
                <input type="hidden" name="html_type" value="simple" />

                <button
                  type="submit"
                  data-analytics-event="cta_lead_form_submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#003b73] px-6 py-4 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-[#002a55] hover:shadow-xl"
                >
                  <Download className="h-5 w-5 transition-transform group-hover:-translate-y-1" />
                  {t.leadCapture.button}
                </button>
                <p className="text-center text-xs font-medium text-[#333]/50 uppercase tracking-wide">{t.leadCapture.disclaimer}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
