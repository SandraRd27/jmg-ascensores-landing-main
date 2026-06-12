import { useEffect, useState } from "react";
import { Users, Building2, ScrollText, Hammer, CalendarCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { AdminStatCard } from "./AdminStatCard";
import { cx } from "./adminStyles";

interface DashboardData {
  clientes: Array<{ id: string; nombre_comercial: string; estado: string; created_at: string }>;
  ascensores: Array<{ id: string; estado: string; tipo_ascensor_id: string }>;
  tiposAscensor: Array<{ id: string; nombre: string }>;
  contratos: Array<{ id: string; estado_contrato: string; tipo_contrato: string }>;
  mantenimientos: Array<{
    id: string;
    estado: string;
    fecha_programacion: string;
    cliente_id: string;
  }>;
  instalaciones: Array<{
    id: string;
    estado: string;
    progreso: number;
    nombre: string;
    cliente_id: string;
  }>;
  trabajadores: Array<{ id: string }>;
}

const TIPOS_CONTRATO = [
  { key: "preventivo", label: "Preventivo", color: "bg-[#003B73]" },
  { key: "correctivo", label: "Correctivo", color: "bg-amber-400" },
  { key: "instalacion", label: "Instalación", color: "bg-emerald-500" },
  { key: "modernizacion", label: "Modernización", color: "bg-purple-500" },
] as const;

export function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [
        { data: clientes },
        { data: ascensores },
        { data: tiposAscensor },
        { data: contratos },
        { data: mantenimientos },
        { data: instalaciones },
        { data: trabajadores },
      ] = await Promise.all([
        supabase
          .from("clientes")
          .select("id, nombre_comercial, estado, created_at")
          .order("created_at", { ascending: false }),
        supabase.from("ascensores").select("id, estado, tipo_ascensor_id"),
        supabase.from("tipo_ascensores").select("id, nombre"),
        supabase.from("contratos").select("id, estado_contrato, tipo_contrato"),
        supabase
          .from("mantenimientos")
          .select("id, estado, fecha_programacion, cliente_id")
          .order("fecha_programacion", { ascending: true }),
        supabase.from("instalaciones").select("id, estado, progreso, nombre, cliente_id"),
        supabase.from("trabajadores").select("id"),
      ]);
      setData({
        clientes: clientes ?? [],
        ascensores: ascensores ?? [],
        tiposAscensor: tiposAscensor ?? [],
        contratos: contratos ?? [],
        mantenimientos: mantenimientos ?? [],
        instalaciones: instalaciones ?? [],
        trabajadores: trabajadores ?? [],
      });
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-48 rounded-xl bg-slate-100" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-slate-100" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-56 rounded-2xl bg-slate-100" />
          ))}
        </div>
      </div>
    );
  }

  const clientesActivos = data!.clientes.filter((c) => c.estado === "activo").length;
  const ascensoresActivos = data!.ascensores.filter((a) => a.estado === "activo").length;
  const contratosActivos = data!.contratos.filter((c) => c.estado_contrato === "activo").length;
  const instalEnProgreso = data!.instalaciones.filter((i) => i.estado === "en_progreso").length;

  const mantProgramados = data!.mantenimientos.filter((m) => m.estado === "programado").length;
  const mantEnProgreso = data!.mantenimientos.filter((m) => m.estado === "en_progreso").length;
  const mantTerminados = data!.mantenimientos.filter((m) => m.estado === "terminado").length;
  const proximosMant = data!.mantenimientos.filter((m) => m.estado === "programado").slice(0, 5);

  const totalContratos = data!.contratos.length || 1;

  const instalProgreso = data!.instalaciones
    .filter((i) => i.estado === "en_progreso")
    .sort((a, b) => b.progreso - a.progreso)
    .slice(0, 4);
  const promedioProgreso = instalProgreso.length
    ? Math.round(instalProgreso.reduce((s, i) => s + i.progreso, 0) / instalProgreso.length)
    : 0;

  const ascensoresPorTipo = data!.tiposAscensor
    .map((t) => ({
      nombre: t.nombre,
      count: data!.ascensores.filter((a) => a.tipo_ascensor_id === t.id).length,
    }))
    .filter((t) => t.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
  const totalAscensores = data!.ascensores.length || 1;

  const ultimosClientes = data!.clientes.slice(0, 5);

  return (
    <div className="animate-admin-fade-in-up space-y-6">
      <div>
        <h1 className={cx.pageTitle}>Dashboard</h1>
        <p className="mt-1 text-sm capitalize text-slate-400">
          {new Date().toLocaleDateString("es-PE", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <AdminStatCard
          label="Clientes activos"
          value={clientesActivos}
          icon={Users}
          variant="brand"
        />
        <AdminStatCard
          label="Ascensores activos"
          value={ascensoresActivos}
          icon={Building2}
          variant="success"
        />
        <AdminStatCard
          label="Contratos activos"
          value={contratosActivos}
          icon={ScrollText}
          variant="warning"
        />
        <AdminStatCard
          label="Instalaciones en curso"
          value={instalEnProgreso}
          icon={Hammer}
          variant="slate"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
            Mantenimientos
          </h2>
          <div className="mb-5 space-y-2">
            {[
              {
                label: "Programados",
                count: mantProgramados,
                color: "bg-[#003B73]/10 text-[#003B73]",
              },
              { label: "En progreso", count: mantEnProgreso, color: "bg-amber-50 text-amber-700" },
              {
                label: "Terminados",
                count: mantTerminados,
                color: "bg-emerald-50 text-emerald-700",
              },
            ].map(({ label, count, color }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{label}</span>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}
                >
                  {count}
                </span>
              </div>
            ))}
          </div>
          <h3 className="mb-2 text-xs font-semibold text-slate-400">Próximos</h3>
          {proximosMant.length === 0 ? (
            <p className="text-xs text-slate-400">Sin mantenimientos programados</p>
          ) : (
            <ul className="space-y-1.5">
              {proximosMant.map((m) => (
                <li key={m.id} className="flex items-center justify-between">
                  <span className="truncate text-sm text-slate-700">{m.fecha_programacion}</span>
                  <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
            Contratos por tipo
          </h2>
          <div className="space-y-3">
            {TIPOS_CONTRATO.map(({ key, label, color }) => {
              const count = data!.contratos.filter((c) => c.tipo_contrato === key).length;
              const pct = Math.round((count / totalContratos) * 100);
              return (
                <div key={key}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs text-slate-600">{label}</span>
                    <span className="text-xs font-semibold text-slate-700">{count}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-400">
              <span className="font-semibold text-slate-700">{contratosActivos}</span> de{" "}
              {data!.contratos.length} contratos activos
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
            Instalaciones
          </h2>
          <div className="mb-4 flex items-end gap-2">
            <span className="font-display text-4xl font-bold text-slate-900">
              {promedioProgreso}%
            </span>
            <span className="mb-1 text-xs text-slate-400">promedio en curso</span>
          </div>
          {instalProgreso.length === 0 ? (
            <p className="text-xs text-slate-400">Sin instalaciones en progreso</p>
          ) : (
            <ul className="space-y-3">
              {instalProgreso.map((i) => (
                <li key={i.id}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="truncate text-xs text-slate-600">{i.nombre}</span>
                    <span className="text-xs font-semibold text-slate-700">{i.progreso}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#003B73] transition-all"
                      style={{ width: `${i.progreso}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
            Ascensores por tipo
          </h2>
          {ascensoresPorTipo.length === 0 ? (
            <p className="text-xs text-slate-400">Sin ascensores registrados</p>
          ) : (
            <div className="space-y-3">
              {ascensoresPorTipo.map(({ nombre, count }) => {
                const pct = Math.round((count / totalAscensores) * 100);
                return (
                  <div key={nombre}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-slate-600">{nombre}</span>
                      <span className="text-xs font-semibold text-slate-700">{count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#005BAA] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-400">
              <span className="font-semibold text-slate-700">{ascensoresActivos}</span> de{" "}
              {data!.ascensores.length} ascensores activos
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-display text-xs font-semibold uppercase tracking-wider text-slate-400">
            Últimos clientes
          </h2>
          {ultimosClientes.length === 0 ? (
            <p className="text-xs text-slate-400">Sin clientes registrados</p>
          ) : (
            <ul className="divide-y divide-slate-50">
              {ultimosClientes.map((c) => (
                <li key={c.id} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{c.nombre_comercial}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(c.created_at).toLocaleDateString("es-PE")}
                    </p>
                  </div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      c.estado === "activo"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {c.estado}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
