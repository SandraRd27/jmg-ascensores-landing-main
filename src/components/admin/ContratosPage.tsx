import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, ScrollText, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Contrato, TipoContrato } from "@/types/contrato";
import type { Cliente } from "@/types/cliente";
import { ContratoDialog } from "./ContratoDialog";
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

const TIPO_LABELS: Record<TipoContrato, string> = {
  preventivo: "Mant. preventivo",
  correctivo: "Mant. correctivo",
  instalacion: "Instalación",
  modernizacion: "Modernización",
};

export function ContratosPage() {
  const [contratos, setContratos] = useState<Contrato[]>([]);
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Contrato | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Contrato | null>(null);
  const { toasts, show } = useToast();

  const fetchContratos = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("contratos")
      .select("*")
      .order("created_at", { ascending: false });
    setContratos(data ?? []);
    setLoading(false);
  };

  const fetchClientes = async () => {
    const { data } = await supabase.from("clientes").select("id, nombre_comercial");
    setClientes((data as Pick<Cliente, "id" | "nombre_comercial">[]) ?? []);
  };

  useEffect(() => {
    fetchContratos();
    fetchClientes();
  }, []);

  const getClienteNombre = (id: string) =>
    clientes.find((c) => c.id === id)?.nombre_comercial ?? "—";

  const handleEdit = (cont: Contrato) => {
    setEditing(cont);
    setDialogOpen(true);
  };
  const handleNew = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const handleSaved = () => {
    fetchContratos();
    show(
      editing ? "Contrato actualizado" : "Contrato creado",
      editing
        ? "El contrato fue actualizado correctamente."
        : "El nuevo contrato fue registrado en el sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from("contratos").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchContratos();
    show("Contrato eliminado", `El contrato ${deleteTarget.numero_contrato} fue eliminado.`);
  };

  const formatCuota = (cont: Contrato) => {
    if (cont.cuota_contrato == null) return "—";
    const prefix = cont.moneda === "PEN" ? "S/." : "USD";
    return `${prefix} ${cont.cuota_contrato.toLocaleString("es-PE")}`;
  };

  return (
    <>
      <ToastContainer toasts={toasts} />

      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Contratos</h1>
          {!loading && (
            <p className={cx.pageCount}>
              {contratos.length} {contratos.length === 1 ? "registro" : "registros"}
            </p>
          )}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nuevo contrato
        </button>
      </div>

      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-2 gap-4">
          <AdminStatCard
            label="Total contratos"
            value={contratos.length}
            icon={ScrollText}
            variant="brand"
          />
          <AdminStatCard
            label="Activos"
            value={contratos.filter((c) => c.estado_contrato === "activo").length}
            icon={CheckCircle2}
            variant="success"
          />
        </div>
      )}

      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : contratos.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <ScrollText className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay contratos registrados</p>
            <p className={cx.emptyHint}>Crea el primero con el botón "Nuevo contrato"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>N° Contrato</TableHead>
                <TableHead className={cx.tableHeadCell}>Cliente</TableHead>
                <TableHead className={cx.tableHeadCell}>Tipo</TableHead>
                <TableHead className={cx.tableHeadCell}>Vigencia</TableHead>
                <TableHead className={cx.tableHeadCell}>Cuota</TableHead>
                <TableHead className={cx.tableHeadCell}>Estado</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {contratos.map((cont) => (
                <TableRow key={cont.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{cont.numero_contrato}</TableCell>
                  <TableCell className={cx.cellMuted}>{getClienteNombre(cont.cliente_id)}</TableCell>
                  <TableCell>{TIPO_LABELS[cont.tipo_contrato]}</TableCell>
                  <TableCell className="text-sm text-slate-600">
                    {cont.fecha_inicio} → {cont.fecha_fin ?? "indefinida"}
                  </TableCell>
                  <TableCell>{formatCuota(cont)}</TableCell>
                  <TableCell>
                    <span
                      className={
                        cont.estado_contrato === "activo"
                          ? "inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700"
                          : "inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500"
                      }
                    >
                      {cont.estado_contrato === "activo" ? "Activo" : "Inactivo"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleEdit(cont)}
                        className={cx.btnIconEdit}
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(cont)}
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

      <ContratoDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        contrato={editing}
        onSaved={handleSaved}
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>¿Eliminar contrato?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente el contrato{" "}
              <strong>{deleteTarget?.numero_contrato}</strong>.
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
