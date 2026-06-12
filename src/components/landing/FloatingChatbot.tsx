import { useState, useRef, useEffect } from "react";
import { MessageSquareText, X, ShieldCheck, AlertOctagon, Building, ArrowLeft } from "lucide-react";
import { pushEvent } from "@/lib/analytics";
import { useLang } from "./LangContext";
import { getWaUrl } from "./translations";

type OptionId = 1 | 2 | 3 | 4 | 'faq1' | 'faq2' | 'faq3';

function Answer({ id }: { id: OptionId }) {
  const { lang, t } = useLang();

  if (id === 1) return <p>{t.chatbot.ans1}</p>;
  if (id === 2) {
    return (
      <p>
        {t.chatbot.ans2Text}
        <a
          href={getWaUrl(lang, "emergency")}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-event="cta_whatsapp_chatbot"
          className="font-semibold text-[#1E8E3E] underline underline-offset-2 hover:text-[#177132]"
        >
          {t.chatbot.ans2Link}
        </a>
        .
      </p>
    );
  }
  if (id === 3) return <p>{t.chatbot.ans3}</p>;
  if (id === 'faq1') return <p>{t.chatbot.faq1Ans}</p>;
  if (id === 'faq2') return <p>{t.chatbot.faq2Ans}</p>;
  if (id === 'faq3') return <p>{t.chatbot.faq3Ans}</p>;
  return null;
}

export function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<OptionId | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const { t } = useLang();
  const scrollRef = useRef<HTMLDivElement>(null);

  const options = [
    { id: 1 as OptionId, icon: ShieldCheck, label: t.chatbot.opt1 },
    { id: 2 as OptionId, icon: AlertOctagon, label: t.chatbot.opt2 },
    { id: 3 as OptionId, icon: Building, label: t.chatbot.opt3 },
    { id: 4 as OptionId, icon: MessageSquareText, label: t.chatbot.opt4 },
  ];

  const faqs = ['faq1', 'faq2', 'faq3'] as const;

  const handleSelect = (id: OptionId | null) => {
    setSelected(id);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 900); // 900ms for a more realistic typing feel
  };

  const closeChat = () => {
    setOpen(false);
    setTimeout(() => {
      setMounted(false);
      setSelected(null);
      setIsTyping(false);
    }, 300);
  };

  const toggleChat = () => {
    if (!open) {
      setMounted(true);
      // Small delay ensures the component renders before adding the open class
      setTimeout(() => setOpen(true), 10);
      pushEvent({ event: "cta_click", cta_id: "chatbot_open", cta_category: "chatbot" });
    } else {
      closeChat();
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [selected, isTyping, open]);

  const getSelectedLabel = (id: OptionId | null) => {
    if (id === null) return "";
    const opt = options.find((o) => o.id === id);
    if (opt) return opt.label;
    if (faqs.includes(id as any)) return t.chatbot[id as keyof typeof t.chatbot];
    return "";
  };

  return (
    <div className="fixed bottom-24 right-5 z-40 flex flex-col items-end gap-4 sm:bottom-5">
      {mounted && (
        <div className={`w-[26rem] max-w-[calc(100vw-2rem)] origin-bottom-right overflow-hidden rounded-3xl border border-white/10 bg-[#f4f6f8] shadow-[0_25px_60px_rgba(0,26,51,0.35)] transition-all duration-300 ${open ? "animate-in fade-in slide-in-from-bottom-5 zoom-in-95 opacity-100 scale-100" : "animate-out fade-out slide-out-to-bottom-5 zoom-out-95 opacity-0 scale-95"}`}>
          {/* Header */}
          <div className="flex items-center justify-between bg-[#001a33] px-6 py-5 text-white shadow-md z-10 relative">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#f5b301] shadow-inner ring-1 ring-white/20">
                <MessageSquareText className="h-6 w-6" />
              </div>
              <div>
                <div className="font-heading text-base font-bold tracking-wide">{t.chatbot.title}</div>
                <div className="text-xs font-medium text-white/80">{t.chatbot.status}</div>
              </div>
            </div>
            <button
              onClick={closeChat}
              aria-label={t.chatbot.closeLabel}
              className="rounded-full p-2 transition-colors hover:bg-[#f5b301] hover:text-[#001a33]"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Chat Body */}
          <div ref={scrollRef} className="flex max-h-[60vh] flex-col gap-5 overflow-y-auto bg-[#f4f6f8] p-6">
            
            {/* Bot Greeting */}
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#001a33] text-[#f5b301] shadow-sm">
                <MessageSquareText className="h-4 w-4" />
              </div>
              <div className="rounded-2xl rounded-tl-none border border-[#d9d9d9]/50 bg-white p-4 text-sm leading-relaxed text-[#333] shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                {t.chatbot.greeting}
              </div>
            </div>

            {/* Main Menu (If nothing selected and not typing) */}
            {selected === null && !isTyping && (
              <div className="flex flex-col gap-3 pl-11 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {options.map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    onClick={() => handleSelect(id)}
                    data-analytics-event={`chatbot_menu_${id}`}
                    className="group flex w-full items-center gap-3 rounded-xl border border-[#d9d9d9]/60 bg-white px-4 py-3.5 text-left text-sm font-semibold text-[#333] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#003b73] hover:text-[#003b73] hover:shadow-md"
                  >
                    <Icon className="h-5 w-5 text-[#005baa] transition-colors group-hover:text-[#f5b301]" />
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* User Selection Bubble */}
            {selected !== null && (
              <div className="flex justify-end gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="rounded-2xl rounded-tr-none bg-[#1E8E3E] p-4 text-sm font-medium text-white shadow-md">
                  {getSelectedLabel(selected)}
                </div>
              </div>
            )}

            {/* Bot Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3 animate-in fade-in duration-200">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#001a33] text-[#f5b301] shadow-sm">
                  <MessageSquareText className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-none border border-[#d9d9d9]/50 bg-white px-5 py-4 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#a0aab2] [animation-delay:-0.3s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#a0aab2] [animation-delay:-0.15s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#a0aab2]"></span>
                </div>
              </div>
            )}

            {/* Bot Response */}
            {selected !== null && !isTyping && (
              <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#001a33] text-[#f5b301] shadow-sm">
                  <MessageSquareText className="h-4 w-4" />
                </div>
                <div className="flex flex-1 flex-col gap-4">
                  {selected === 4 ? (
                    <>
                      <div className="rounded-2xl rounded-tl-none border border-[#d9d9d9]/50 bg-white p-4 text-sm font-semibold text-[#003b73] shadow-sm">
                        Selecciona una pregunta frecuente:
                      </div>
                      <div className="flex flex-col gap-2.5">
                        {faqs.map((faqId) => (
                          <button
                            key={faqId}
                            onClick={() => handleSelect(faqId)}
                            className="flex w-full items-center gap-3 rounded-xl border border-[#d9d9d9]/60 bg-white px-4 py-3.5 text-left text-sm font-medium text-[#333] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#005baa] hover:text-[#005baa] hover:shadow-md"
                          >
                            <MessageSquareText className="h-4 w-4 shrink-0 text-[#f5b301]" />
                            {t.chatbot[faqId as 'faq1' | 'faq2' | 'faq3']}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => handleSelect(null)}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#001a33] px-4 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#002a55]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {t.chatbot.backBtn}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="rounded-2xl rounded-tl-none border border-[#d9d9d9]/50 bg-white p-4 text-sm leading-relaxed text-[#333] shadow-sm">
                        <Answer id={selected} />
                      </div>
                      <button
                        onClick={() => handleSelect(faqs.includes(selected as any) ? 4 : null)}
                        className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#001a33] px-4 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#002a55]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        {faqs.includes(selected as any) ? t.chatbot.backFaqBtn : t.chatbot.backBtn}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <button
        onClick={toggleChat}
        aria-label={t.chatbot.openLabel}
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#001a33] text-white shadow-[0_10px_25px_rgba(0,26,51,0.5)] ring-4 ring-white/50 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[#002850]"
      >
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1E8E3E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#1E8E3E] border-2 border-[#001a33]"></span>
          </span>
        )}
        {open ? <X className="h-7 w-7" /> : <MessageSquareText className="h-7 w-7" />}
      </button>
    </div>
  );
}
