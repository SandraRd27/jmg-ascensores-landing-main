import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLang } from "./LangContext";
import { getWaUrl } from "./translations";

export function FloatingWhatsApp() {
  const { lang, t } = useLang();
  return (
    <a
      href={getWaUrl(lang, "generic")}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics-event="cta_whatsapp_floating"
      aria-label={t.floatingWa.ariaLabel}
      className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1E8E3E] text-white shadow-2xl ring-4 ring-[#1E8E3E]/30 transition hover:-translate-y-1 hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
