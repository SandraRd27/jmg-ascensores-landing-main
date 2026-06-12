import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { Building2, CalendarCheck, Hammer, HardHat, LayoutDashboard, LogOut, ScrollText, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

const NAV_ITEMS: { to: string; icon: LucideIcon; label: string }[] = [
  { to: "/admin/dashboard",    icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/clientes",     icon: Users,    label: "Clientes" },
  { to: "/admin/trabajadores",   icon: HardHat,       label: "Trabajadores" },
  { to: "/admin/mantenimientos", icon: CalendarCheck, label: "Mantenimientos" },
  { to: "/admin/ascensores",    icon: Building2,     label: "Ascensores" },
  { to: "/admin/contratos",     icon: ScrollText,    label: "Contratos" },
  { to: "/admin/instalaciones", icon: Hammer,        label: "Instalaciones" },
];

export function AdminLayout() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login", { replace: true });
  };

  if (session === undefined) return null;
  if (!session) return <Navigate to="/admin/login" replace />;

  return (
    <div className="flex min-h-screen font-body">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-700 bg-slate-800 shadow-2xl">
        {/* Logo area */}
        <div className="flex min-h-[88px] items-center justify-center border-b border-slate-700/50 bg-slate-900/30 px-6 py-5">
          <div>
            <div className="font-display text-2xl font-black tracking-tight text-white">JMG</div>
            <div className="font-display text-[9px] font-semibold uppercase tracking-[0.35em] text-[#F5B301]">
              Ascensores S.R.L.
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-6">
          {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-[15px] font-semibold no-underline transition-all duration-200 ${
                  isActive
                    ? "translate-x-0.5 bg-gradient-to-br from-[#005BAA] to-[#003B73] text-white shadow-[0_4px_16px_rgba(0,59,115,0.4)]"
                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                      isActive ? "bg-white/20" : ""
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 transition-colors duration-200 ${
                        isActive ? "text-[#F5B301]" : "group-hover:text-[#F5B301]"
                      }`}
                      strokeWidth={isActive ? 2.25 : 1.75}
                    />
                  </div>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User / Logout */}
        <div className="border-t border-slate-700/50 bg-slate-900/20 p-4">
          <p className="mb-3 truncate px-1 text-[11px] text-slate-400">{session.user.email}</p>
          <button
            onClick={handleLogout}
            className="group flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-[15px] font-semibold text-slate-400 transition-all duration-200 hover:bg-red-900/30 hover:text-red-400"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg">
              <LogOut
                className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                strokeWidth={1.75}
              />
            </div>
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 flex-1 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
