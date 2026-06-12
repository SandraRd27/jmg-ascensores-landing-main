import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Building2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Ascensor, TipoAscensor } from "@/types/ascensor";
import type { Cliente } from "@/types/cliente";
import { AscensorDialog } from "./AscensorDialog";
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

export function AscensoresPage() {
  const [ascensores, setAscensores] = useState<Ascensor[]>([]);
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);
  const [tipos, setTipos] = useState<TipoAscensor[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Ascensor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Ascensor | null>(null);
  const { toasts, show } = useToast();

  const fetchAscensores = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("ascensores")
      .select("*")
      .order("created_at", { ascending: false });
    setAscensores(data ?? []);
    setLoading(false);
  };

  const fetchClientes = async () => {
    const { data } = await supabase.from("clientes").select("id, nombre_comercial");
    setClientes((data as Pick<Cliente, "id" | "nombre_comercial">[]) ?? []);
  };

  const fetchTipos = async () => {
    const { data } = await supabase.from("tipo_ascensores").select("*").order("nombre");
    setTipos(data ?? []);
  };

  useEffect(() => {
    fetchAscensores();
    fetchClientes();
    fetchTipos();
  }, []);

  const getClienteNombre = (id: string) =>
    clientes.find((c) => c.id === id)?.nombre_comercial ?? "—";

  const getTipoNombre = (id: string) => tipos.find((t) => t.id === id)?.nombre ?? "—";

  const handleEdit = (a: Ascensor) => {
    setEditing(a);
    setDialogOpen(true);
  };
  const handleNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const handleSaved = () => {
    fetchAscensores();
    show(
      editing ? "Ascensor actualizado" : "Ascensor creado",
      editing
        ? "El ascensor fue actualizado correctamente."
        : "El nuevo ascensor fue registrado en el sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from("ascensores").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchAscensores();
    show("Ascensor eliminado", `El ascensor ${deleteTarget.codigo} fue eliminado del sistema.`);
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      {/* Page header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Ascensores</h1>
          {!loading && (
            <p className={cx.pageCount}>
              {ascensores.length} {ascensores.length === 1 ? "registro" : "registros"}
            </p>
          )}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nuevo ascensor
        </button>
      </div>

      {/* Stat cards */}
      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-2 gap-4">
          <AdminStatCard
            label="Total ascensores"
            value={ascensores.length}
            icon={Building2}
            variant="brand"
          />
          <AdminStatCard
            label="Activos"
            value={ascensores.filter((a) => a.estado === "activo").length}
            icon={CheckCircle2}
            variant="success"
          />
        </div>
      )}

      {/* Table */}
      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : ascensores.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <Building2 className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay ascensores registrados</p>
            <p className={cx.emptyHint}>Crea el primero con el botón "Nuevo ascensor"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>Código</TableHead>
                <TableHead className={cx.tableHeadCell}>Cliente</TableHead>
                <TableHead className={cx.tableHeadCell}>Tipo</TableHead>
                <TableHead className={cx.tableHeadCell}>Marca / Modelo</TableHead>
                <TableHead className={cx.tableHeadCell}>Estado</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {ascensores.map((a) => (
                <TableRow key={a.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{a.codigo}</TableCell>
                  <TableCell className={cx.cellMuted}>{getClienteNombre(a.cliente_id)}</TableCell>
                  <TableCell>{getTipoNombre(a.tipo_ascensor_id)}</TableCell>
                  <TableCell>
                    <p className={cx.cellPrimary}>
                      {a.marca} {a.modelo}
                    </p>
                  </TableCell>
                  <TableCell>
                    {a.estado === "activo" ? (
                      <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        Activo
                      </span>
                    ) : (
                      <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500">
                        Inactivo
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(a)}
                        className={cx.btnIconEdit}
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(a)}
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

      <AscensorDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        ascensor={editing}
        onSaved={handleSaved}
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>¿Eliminar ascensor?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el ascensor{" "}
              <strong>{deleteTarget?.codigo}</strong>.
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
