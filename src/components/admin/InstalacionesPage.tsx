import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Hammer, Loader, CheckCircle2, Check, X } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Instalacion, EstadoInstalacion } from "@/types/instalacion";
import type { Cliente } from "@/types/cliente";
import { InstalacionDialog } from "./InstalacionDialog";
import { AdminStatCard } from "./AdminStatCard";
import { useToast, ToastContainer } from "./useToast";
import { cx } from "./adminStyles";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ESTADO_COLORS: Record<EstadoInstalacion, string> = {
  planificado: "bg-[#003B73]/10 text-[#003B73]",
  en_progreso: "bg-amber-50 text-amber-700",
  terminado: "bg-emerald-50 text-emerald-700",
};

const ESTADO_LABELS: Record<EstadoInstalacion, string> = {
  planificado: "Planificado",
  en_progreso: "En progreso",
  terminado: "Terminado",
};

export function InstalacionesPage() {
  const [instalaciones, setInstalaciones] = useState<Instalacion[]>([]);
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Instalacion | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Instalacion | null>(null);
  const [editingProgressId, setEditingProgressId] = useState<string | null>(null);
  const [progressInputValue, setProgressInputValue] = useState(0);
  const { toasts, show } = useToast();

  const fetchInstalaciones = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("instalaciones")
      .select("*")
      .order("created_at", { ascending: false });
    setInstalaciones(data ?? []);
    setLoading(false);
  };

  const fetchClientes = async () => {
    const { data } = await supabase.from("clientes").select("id, nombre_comercial");
    setClientes((data as Pick<Cliente, "id" | "nombre_comercial">[]) ?? []);
  };

  useEffect(() => {
    fetchInstalaciones();
    fetchClientes();
  }, []);

  const handleEdit = (i: Instalacion) => {
    setEditing(i);
    setDialogOpen(true);
  };

  const handleNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const handleSaved = () => {
    fetchInstalaciones();
    show(
      editing ? "Instalación actualizada" : "Instalación creada",
      editing
        ? "El registro fue actualizado correctamente."
        : "La nueva instalación fue registrada en el sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from("instalaciones").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchInstalaciones();
    show("Instalación eliminada", "El registro fue eliminado del sistema.");
  };

  const handleSaveProgress = async (id: string) => {
    const clamped = Math.min(100, Math.max(0, progressInputValue));
    await supabase.from("instalaciones").update({ progreso: clamped }).eq("id", id);
    setEditingProgressId(null);
    fetchInstalaciones();
    show("Progreso actualizado", `El progreso fue actualizado a ${clamped}%.`);
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Instalaciones</h1>
          {!loading && (
            <p className={cx.pageCount}>
              {instalaciones.length} {instalaciones.length === 1 ? "registro" : "registros"}
            </p>
          )}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nueva instalación
        </button>
      </div>

      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-3 gap-4">
          <AdminStatCard
            label="Total"
            value={instalaciones.length}
            icon={Hammer}
            variant="brand"
          />
          <AdminStatCard
            label="En progreso"
            value={instalaciones.filter((i) => i.estado === "en_progreso").length}
            icon={Loader}
            variant="warning"
          />
          <AdminStatCard
            label="Terminadas"
            value={instalaciones.filter((i) => i.estado === "terminado").length}
            icon={CheckCircle2}
            variant="success"
          />
        </div>
      )}

      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : instalaciones.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <Hammer className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay instalaciones registradas</p>
            <p className={cx.emptyHint}>Crea la primera con el botón "Nueva instalación"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>Nombre</TableHead>
                <TableHead className={cx.tableHeadCell}>Cliente</TableHead>
                <TableHead className={cx.tableHeadCell}>Fechas</TableHead>
                <TableHead className={cx.tableHeadCell}>Presupuesto</TableHead>
                <TableHead className={cx.tableHeadCell}>Estado</TableHead>
                <TableHead className={cx.tableHeadCell}>Progreso</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {instalaciones.map((i) => (
                <TableRow key={i.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{i.nombre}</TableCell>
                  <TableCell className={cx.cellMuted}>
                    {clientes.find((c) => c.id === i.cliente_id)?.nombre_comercial ?? "—"}
                  </TableCell>
                  <TableCell className={cx.cellMuted}>
                    {i.fecha_inicio} → {i.fecha_fin_estimado ?? "—"}
                  </TableCell>
                  <TableCell className={cx.cellMuted}>
                    {i.presupuesto != null
                      ? `S/. ${i.presupuesto.toLocaleString("es-PE")}`
                      : "—"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${ESTADO_COLORS[i.estado] ?? "bg-slate-100 text-slate-500"}`}
                    >
                      {ESTADO_LABELS[i.estado] ?? i.estado}
                    </span>
                  </TableCell>
                  <TableCell>
                    {editingProgressId === i.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={progressInputValue}
                          onChange={(e) => setProgressInputValue(Number(e.target.value))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSaveProgress(i.id);
                            if (e.key === "Escape") setEditingProgressId(null);
                          }}
                          className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-xs focus:border-[#003B73] focus:outline-none focus:ring-1 focus:ring-[#003B73]/20"
                          autoFocus
                        />
                        <span className="text-xs text-slate-400">%</span>
                        <button
                          onClick={() => handleSaveProgress(i.id)}
                          className="rounded-lg p-1 text-emerald-600 transition-colors hover:bg-emerald-50"
                          title="Guardar"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingProgressId(null)}
                          className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100"
                          title="Cancelar"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#003B73] transition-all duration-300"
                            style={{ width: `${i.progreso}%` }}
                          />
                        </div>
                        <span className="min-w-[2.5rem] text-xs text-slate-500">
                          {i.progreso}%
                        </span>
                        <button
                          onClick={() => {
                            setEditingProgressId(i.id);
                            setProgressInputValue(i.progreso);
                          }}
                          className="rounded-lg p-1 text-slate-300 transition-colors hover:bg-slate-100 hover:text-[#003B73]"
                          title="Editar progreso"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(i)}
                        className={cx.btnIconEdit}
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(i)}
                        className={cx.btnIconDelete}
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <InstalacionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        instalacion={editing}
        onSaved={handleSaved}
      />

      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>
              ¿Eliminar instalación?
            </AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente la instalación{" "}
              <span className="font-semibold">{deleteTarget?.nombre}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
