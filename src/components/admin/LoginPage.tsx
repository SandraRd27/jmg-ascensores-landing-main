import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError("Credenciales incorrectas. Verifica tu email y contraseña.");
    } else {
      navigate("/admin/clientes", { replace: true });
    }
  };

  return (
    <div className="flex min-h-screen items-stretch font-body">
      {/* Left panel — desktop only */}
      <div className="relative hidden overflow-hidden bg-[#002a52] lg:flex lg:w-1/2 lg:items-center lg:justify-center">
        {/* Abstract shapes */}
        <div className="absolute inset-0">
          <div className="absolute left-10 top-20 h-96 w-96 -rotate-12 rounded-bl-[50px] rounded-br-[150px] rounded-tr-[100px] bg-[#003B73] opacity-90" />
          <div className="absolute right-[-60px] top-[-40px] h-[560px] w-[460px] rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] bg-[#F5B301] opacity-[0.12]" />
          <div className="absolute bottom-[-80px] left-16 h-[420px] w-[520px] rotate-12 rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%] bg-white opacity-[0.05]" />
        </div>

        {/* Brand lockup */}
        <div className="relative z-10 flex flex-col items-center justify-center p-10 text-center">
          <div className="font-display text-7xl font-black tracking-tight text-white drop-shadow-lg">
            JMG
          </div>
          <div className="mt-2 font-display text-sm font-semibold uppercase tracking-[0.4em] text-[#F5B301]">
            Ascensores S.R.L.
          </div>
          <div className="mt-6 h-px w-16 bg-white/20" />
          <p className="mt-4 max-w-[180px] text-sm leading-relaxed text-white/40">
            Sistema de gestión interna
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full items-center justify-center bg-white p-8 lg:w-1/2 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="text-center lg:hidden">
            <div className="font-display text-4xl font-black tracking-tight text-[#003B73]">JMG</div>
            <div className="mt-1 font-display text-[10px] font-semibold uppercase tracking-[0.35em] text-[#F5B301]">
              Ascensores S.R.L.
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              INICIAR SESIÓN
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Accede al panel de gestión de J.M.G. Ascensores.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-500">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 placeholder-slate-400 outline-none transition-all focus:border-[#003B73] focus:ring-2 focus:ring-[#003B73]/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-500">Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 placeholder-slate-400 outline-none transition-all focus:border-[#003B73] focus:ring-2 focus:ring-[#003B73]/20"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#003B73] py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#002a55] active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? "Verificando..." : "Iniciar sesión"}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400">
            © J.M.G. Ascensores S.R.L. — Derechos reservados
          </p>
        </div>
      </div>
    </div>
  );
}
