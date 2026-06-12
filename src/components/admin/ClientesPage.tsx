import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Users, CheckCircle2, TrendingUp, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Cliente } from "@/types/cliente";
import { ClienteDialog } from "./ClienteDialog";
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
  lead:     "bg-amber-50 text-amber-700",
  activo:   "bg-emerald-50 text-emerald-700",
  inactivo: "bg-slate-100 text-slate-500",
};

const ESTADO_LABELS: Record<string, string> = {
  lead:     "Lead",
  activo:   "Activo",
  inactivo: "Inactivo",
};

export function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Cliente | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Cliente | null>(null);
  const { toasts, show } = useToast();

  const fetchClientes = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("clientes")
      .select("*")
      .order("created_at", { ascending: false });
    setClientes(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchClientes(); }, []);

  const handleEdit = (cliente: Cliente) => { setEditing(cliente); setDialogOpen(true); };
  const handleNew  = () => { setEditing(null); setDialogOpen(true); };

  const handleSaved = () => {
    fetchClientes();
    show(
      editing ? "Cliente actualizado" : "Cliente creado",
      editing
        ? `${editing.nombre_comercial} fue actualizado correctamente.`
        : "El nuevo cliente fue agregado al sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const nombre = deleteTarget.nombre_comercial;
    await supabase.from("clientes").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchClientes();
    show("Cliente eliminado", `${nombre} fue eliminado del sistema.`);
  };

  const stats = {
    total:    clientes.length,
    activos:  clientes.filter((c) => c.estado === "activo").length,
    leads:    clientes.filter((c) => c.estado === "lead").length,
    inactivos: clientes.filter((c) => c.estado === "inactivo").length,
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      {/* Page header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Clientes</h1>
          {!loading && <p className={cx.pageCount}>{clientes.length} {clientes.length === 1 ? "registro" : "registros"}</p>}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nuevo cliente
        </button>
      </div>

      {/* Stat cards */}
      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-2 gap-4 sm:grid-cols-4">
          <AdminStatCard label="Total clientes"  value={stats.total}     icon={Users}        variant="brand" />
          <AdminStatCard label="Activos"          value={stats.activos}   icon={CheckCircle2} variant="success" />
          <AdminStatCard label="Leads"            value={stats.leads}     icon={TrendingUp}   variant="warning" />
          <AdminStatCard label="Inactivos"        value={stats.inactivos} icon={Clock}        variant="slate" />
        </div>
      )}

      {/* Table */}
      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : clientes.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <Users className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay clientes registrados</p>
            <p className={cx.emptyHint}>Crea el primero con el botón "Nuevo cliente"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>Nombre comercial</TableHead>
                <TableHead className={cx.tableHeadCell}>RUC</TableHead>
                <TableHead className={cx.tableHeadCell}>Teléfono</TableHead>
                <TableHead className={cx.tableHeadCell}>Estado</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientes.map((c) => (
                <TableRow key={c.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{c.nombre_comercial}</TableCell>
                  <TableCell className={cx.cellMuted}>{c.ruc ?? "—"}</TableCell>
                  <TableCell>{c.telefono}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${ESTADO_COLORS[c.estado] ?? "bg-slate-100 text-slate-500"}`}
                    >
                      {ESTADO_LABELS[c.estado] ?? c.estado}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(c)} className={cx.btnIconEdit} title="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(c)} className={cx.btnIconDelete} title="Eliminar">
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

      <ClienteDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        cliente={editing}
        onSaved={handleSaved}
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>¿Eliminar cliente?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente a{" "}
              <strong>{deleteTarget?.nombre_comercial}</strong>.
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
