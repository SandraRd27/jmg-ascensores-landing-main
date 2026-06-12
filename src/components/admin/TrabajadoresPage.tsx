import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, HardHat, Wrench } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Trabajador, EspecialidadTecnica } from "@/types/trabajador";
import { TrabajadorDialog } from "./TrabajadorDialog";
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

export function TrabajadoresPage() {
  const [trabajadores, setTrabajadores] = useState<Trabajador[]>([]);
  const [especialidades, setEspecialidades] = useState<EspecialidadTecnica[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Trabajador | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Trabajador | null>(null);
  const { toasts, show } = useToast();

  const fetchTrabajadores = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("trabajadores")
      .select("*")
      .order("created_at", { ascending: false });
    setTrabajadores(data ?? []);
    setLoading(false);
  };

  const fetchEspecialidades = async () => {
    const { data } = await supabase.from("especialidades_tecnicas").select("*").order("nombre");
    setEspecialidades(data ?? []);
  };

  useEffect(() => { fetchTrabajadores(); fetchEspecialidades(); }, []);

  const getEspecialidadNombre = (id: string) =>
    especialidades.find((e) => e.id === id)?.nombre ?? "—";

  const handleEdit = (t: Trabajador) => { setEditing(t); setDialogOpen(true); };
  const handleNew  = () => { setEditing(null); setDialogOpen(true); };

  const handleSaved = () => {
    fetchTrabajadores();
    show(
      editing ? "Trabajador actualizado" : "Trabajador creado",
      editing
        ? `${editing.nombres} ${editing.apellido_paterno} fue actualizado correctamente.`
        : "El nuevo trabajador fue agregado al sistema.",
    );
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const nombre = `${deleteTarget.nombres} ${deleteTarget.apellido_paterno}`;
    await supabase.from("trabajadores").delete().eq("id", deleteTarget.id);
    setDeleteTarget(null);
    fetchTrabajadores();
    show("Trabajador eliminado", `${nombre} fue eliminado del sistema.`);
  };

  const fullName = (t: Trabajador) => `${t.apellido_paterno} ${t.apellido_materno}, ${t.nombres}`;

  return (
    <>
      <ToastContainer toasts={toasts} />

      {/* Page header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className={cx.pageTitle}>Trabajadores</h1>
          {!loading && <p className={cx.pageCount}>{trabajadores.length} {trabajadores.length === 1 ? "registro" : "registros"}</p>}
        </div>
        <button onClick={handleNew} className={cx.btnPrimary}>
          <Plus className="h-4 w-4" />
          Nuevo trabajador
        </button>
      </div>

      {/* Stat cards */}
      {!loading && (
        <div className="mb-6 grid animate-admin-fade-in-up grid-cols-2 gap-4">
          <AdminStatCard label="Total trabajadores"     value={trabajadores.length}   icon={HardHat} variant="brand" />
          <AdminStatCard label="Especialidades activas" value={especialidades.length} icon={Wrench}  variant="slate" />
        </div>
      )}

      {/* Table */}
      <div className={cx.tableCard}>
        {loading ? (
          <p className={cx.loadingText}>Cargando...</p>
        ) : trabajadores.length === 0 ? (
          <div className={cx.emptyRoot}>
            <div className={cx.emptyIconBox}>
              <HardHat className={cx.emptyIcon} />
            </div>
            <p className={cx.emptyTitle}>No hay trabajadores registrados</p>
            <p className={cx.emptyHint}>Crea el primero con el botón "Nuevo trabajador"</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className={cx.tableHeadRow}>
                <TableHead className={cx.tableHeadCell}>Nombre completo</TableHead>
                <TableHead className={cx.tableHeadCell}>DNI</TableHead>
                <TableHead className={cx.tableHeadCell}>Teléfono</TableHead>
                <TableHead className={cx.tableHeadCell}>Especialidad</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {trabajadores.map((t) => (
                <TableRow key={t.id} className={cx.tableBodyRow}>
                  <TableCell className={cx.cellPrimary}>{fullName(t)}</TableCell>
                  <TableCell className={cx.cellMuted}>{t.dni}</TableCell>
                  <TableCell>{t.numero_telefono}</TableCell>
                  <TableCell>
                    <span className={cx.badgeBrand}>
                      {getEspecialidadNombre(t.especialidad_tecnica_id)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(t)} className={cx.btnIconEdit} title="Editar">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => setDeleteTarget(t)} className={cx.btnIconDelete} title="Eliminar">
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

      <TrabajadorDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        trabajador={editing}
        onSaved={handleSaved}
      />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className={cx.dialogTitle}>¿Eliminar trabajador?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente a{" "}
              <strong>{deleteTarget ? fullName(deleteTarget) : ""}</strong>.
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
