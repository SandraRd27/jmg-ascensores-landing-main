import { useState, useCallback } from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";

interface Toast {
  id: number;
  title: string;
  message: string;
  type: "success" | "error";
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback(
    (title: string, message: string, type: "success" | "error" = "success") => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, title, message, type }]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
    },
    [],
  );

  return { toasts, show };
}

export function ToastContainer({ toasts }: { toasts: Toast[] }) {
  if (toasts.length === 0) return null;
  return (
    <div className="pointer-events-none fixed right-6 top-6 z-[9999] flex flex-col gap-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex min-w-[300px] max-w-[420px] animate-admin-slide-in items-start gap-3 overflow-hidden rounded-2xl border border-white/30 bg-white/90 p-4 shadow-[0_10px_40px_-8px_rgba(0,0,0,0.15)] backdrop-blur-sm"
          style={{ borderLeft: `4px solid ${t.type === "success" ? "#22c55e" : "#ef4444"}` }}
        >
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
            style={{ background: t.type === "success" ? "#dcfce7" : "#fee2e2" }}
          >
            {t.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600" />
            )}
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">{t.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{t.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
