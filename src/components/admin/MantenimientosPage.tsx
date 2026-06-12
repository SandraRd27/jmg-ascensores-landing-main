import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, CalendarCheck, Clock, CheckCircle2, Loader } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Mantenimiento } from "@/types/mantenimiento";
import type { Cliente } from "@/types/cliente";
import { MantenimientoDialog } from "./MantenimientoDialog";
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

const ESTADO_COLORS: Record<string, string> = {
  programado:  "bg-[#003B73]/10 text-[#003B73]",
  en_progreso: "bg-amber-50 text-amber-700",
  terminado:   "bg-emerald-50 text-emerald-700",
};

const ESTADO_LABELS: Record<string, string> = {
  programado:  "Programado",
  en_progreso: "En progreso",
  terminado:   "Terminado",
};

export function MantenimientosPage() {
  const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Mantenimiento | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Mantenimiento | null>(null);
  const { toasts, show } = useToast();

  const fetchMantenimientos = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("mantenimientos")
      .select("*")
      .order("fecha_programacion", { ascending: false });
    setMantenimientos(data ?? []);
    setLoading(false);
  };

  const fetchClientes = async () => {
    const { data } = await supabase.from("clientes").select("id, nombre_comercial");
    setClientes((data as Cliente[]) ?? []);
  };

  useEffect(() => { fetchMantenimientos(); fetchClientes(); }, []);

  const getClienteNombre = (id: string) =>
    clientes.find((c) => c.id === id)?.nombre_comercial ?? "—";

  const handleEdit = (m: Mantenimiento) => { setEditing(m); setDialogOpen(true); };
  const handleNew  = () => { setEditing(null); setDialogOpen(true); };

  const handleSaved = () => {
    fetchMantenimientos();
    show(
      editing ? "Mantenimiento actualizado" : "Mantenimiento creado",
      editing
        ? "El registro fue actualizado correctamente."
        : "El nuevo mantenimiento fue registrado en el sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from("mantenimientos").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchMantenimientos();
    show("Mantenimiento eliminado", "El registro fue eliminado del sistema.");
  };

  const stats = {
    total:       mantenimientos.length,
    programado:  mantenimientos.filter((m) => m.estado === "programado").length,
    en_progreso: mantenimientos.filter((m) => m.estado === "en_progreso").length,
    terminado:   mantenimientos.filter((m) => m.estado === "terminado").length,
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      {/* Page header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Mantenimientos</h1>
          {!loading && (
            <p className={cx.pageCount}>
              {mantenimientos.length} {mantenimientos.length === 1 ? "registro" : "registros"}
            </p>
          )}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nuevo mantenimiento
        </button>
      </div>

      {/* Stat cards */}
      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-2 gap-4 sm:grid-cols-4">
          <AdminStatCard label="Total"       value={stats.total}       icon={CalendarCheck} variant="brand"   />
          <AdminStatCard label="Programados" value={stats.programado}  icon={Clock}         variant="slate"   />
          <AdminStatCard label="En progreso" value={stats.en_progreso} icon={Loader}        variant="warning" />
          <AdminStatCard label="Terminados"  value={stats.terminado}   icon={CheckCircle2}  variant="success" />
        </div>
      )}

      {/* Table */}
      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : mantenimientos.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <CalendarCheck className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay mantenimientos registrados</p>
            <p className={cx.emptyHint}>Crea el primero con el botón "Nuevo mantenimiento"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>Fecha</TableHead>
                <TableHead className={cx.tableHeadCell}>Cliente</TableHead>
                <TableHead className={cx.tableHeadCell}>Tipo</TableHead>
                <TableHead className={cx.tableHeadCell}>Estado</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {mantenimientos.map((m) => (
                <TableRow key={m.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{m.fecha_programacion}</TableCell>
                  <TableCell className={cx.cellMuted}>{getClienteNombre(m.cliente_id)}</TableCell>
                  <TableCell className="capitalize">{m.tipo}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${ESTADO_COLORS[m.estado] ?? "bg-slate-100 text-slate-500"}`}
                    >
                      {ESTADO_LABELS[m.estado] ?? m.estado}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(m)} className={cx.btnIconEdit} title="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(m)} className={cx.btnIconDelete} title="Eliminar">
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

      <MantenimientoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mantenimiento={editing}
        onSaved={handleSaved}
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>¿Eliminar mantenimiento?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el registro del
              mantenimiento seleccionado y sus trabajadores asignados.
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
