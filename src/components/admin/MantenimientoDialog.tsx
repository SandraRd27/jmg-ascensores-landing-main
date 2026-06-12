import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Mantenimiento, MantenimientoInput } from "@/types/mantenimiento";
import type { Cliente } from "@/types/cliente";
import type { Trabajador } from "@/types/trabajador";
import { cx } from "./adminStyles";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const ESTADOS = ["programado", "en_progreso", "terminado"];
const TIPOS = ["preventivo", "correctivo"];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mantenimiento: Mantenimiento | null;
  onSaved: () => void;
}

export function MantenimientoDialog({ open, onOpenChange, mantenimiento, onSaved }: Props) {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [trabajadores, setTrabajadores] = useState<Trabajador[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<MantenimientoInput>({
    defaultValues: {
      cliente_id: "",
      estado: "programado",
      tipo: "preventivo",
      fecha_programacion: "",
      hora_inicio: "",
      hora_fin: "",
      descripcion: "",
      observaciones: "",
      trabajador_ids: [],
    },
  });

  const selectedTrabajadores = watch("trabajador_ids") || [];

  useEffect(() => {
    supabase
      .from("clientes")
      .select("id, nombre_comercial")
      .order("nombre_comercial")
      .then(({ data }) => setClientes((data as Cliente[]) ?? []));
    supabase
      .from("trabajadores")
      .select("id, nombres, apellido_paterno")
      .order("apellido_paterno")
      .then(({ data }) => setTrabajadores((data as Trabajador[]) ?? []));
  }, []);

  useEffect(() => {
    const fetchRelations = async () => {
      if (open) {
        let workerIds: string[] = [];
        if (mantenimiento) {
          const { data } = await supabase
            .from("mantenimiento_trabajadores")
            .select("trabajador_id")
            .eq("mantenimiento_id", mantenimiento.id);
          workerIds = data?.map((r) => r.trabajador_id) ?? [];
        }

        reset(
          mantenimiento
            ? {
                cliente_id: mantenimiento.cliente_id,
                estado: mantenimiento.estado,
                tipo: mantenimiento.tipo,
                fecha_programacion: mantenimiento.fecha_programacion,
                hora_inicio: mantenimiento.hora_inicio ?? "",
                hora_fin: mantenimiento.hora_fin ?? "",
                descripcion: mantenimiento.descripcion ?? "",
                observaciones: mantenimiento.observaciones ?? "",
                trabajador_ids: workerIds,
              }
            : {
                cliente_id: clientes[0]?.id ?? "",
                estado: "programado",
                tipo: "preventivo",
                fecha_programacion: new Date().toISOString().split("T")[0],
                hora_inicio: "",
                hora_fin: "",
                descripcion: "",
                observaciones: "",
                trabajador_ids: [],
              },
        );
      }
    };
    fetchRelations();
  }, [open, mantenimiento, reset, clientes]);

  const toggleTrabajador = (id: string) => {
    if (selectedTrabajadores.includes(id)) {
      setValue("trabajador_ids", selectedTrabajadores.filter((tid) => tid !== id), {
        shouldDirty: true,
      });
    } else {
      setValue("trabajador_ids", [...selectedTrabajadores, id], { shouldDirty: true });
    }
  };

  const onSubmit = async (data: MantenimientoInput) => {
    const payload = {
      cliente_id: data.cliente_id,
      estado: data.estado,
      tipo: data.tipo,
      fecha_programacion: data.fecha_programacion,
      hora_inicio: data.hora_inicio || null,
      hora_fin: data.hora_fin || null,
      descripcion: data.descripcion || null,
      observaciones: data.observaciones || null,
    };

    let maintenanceId = mantenimiento?.id;

    if (mantenimiento) {
      await supabase.from("mantenimientos").update(payload).eq("id", mantenimiento.id);
      await supabase
        .from("mantenimiento_trabajadores")
        .delete()
        .eq("mantenimiento_id", mantenimiento.id);
    } else {
      const { data: insertedData } = await supabase
        .from("mantenimientos")
        .insert(payload)
        .select("id")
        .single();
      maintenanceId = insertedData?.id;
    }

    if (maintenanceId && data.trabajador_ids.length > 0) {
      const relations = data.trabajador_ids.map((tid) => ({
        mantenimiento_id: maintenanceId,
        trabajador_id: tid,
      }));
      await supabase.from("mantenimiento_trabajadores").insert(relations);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {mantenimiento ? "Editar mantenimiento" : "Nuevo mantenimiento"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={cx.label}>Cliente *</label>
              <select
                {...register("cliente_id", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="">Seleccionar cliente...</option>
                {clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre_comercial}
                  </option>
                ))}
              </select>
              {errors.cliente_id && (
                <p className="mt-1 text-xs text-red-500">{errors.cliente_id.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Estado *</label>
              <select
                {...register("estado", { required: "Requerido" })}
                className={cx.field}
              >
                {ESTADOS.map((e) => (
                  <option key={e} value={e}>
                    {e.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={cx.label}>Tipo *</label>
              <select {...register("tipo", { required: "Requerido" })} className={cx.field}>
                {TIPOS.map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Fecha Programada *</label>
              <input
                type="date"
                {...register("fecha_programacion", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.fecha_programacion && (
                <p className="mt-1 text-xs text-red-500">{errors.fecha_programacion.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Hora Inicio</label>
              <input type="time" {...register("hora_inicio")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Hora Fin</label>
              <input type="time" {...register("hora_fin")} className={cx.field} />
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Trabajadores Asignados</label>
              <div className="flex max-h-40 flex-col gap-2 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
                {trabajadores.map((t) => (
                  <label key={t.id} className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={selectedTrabajadores.includes(t.id)}
                      onChange={() => toggleTrabajador(t.id)}
                      className="rounded text-[#005BAA] focus:ring-[#005BAA]"
                    />
                    <span className="text-slate-700">
                      {t.apellido_paterno}, {t.nombres}
                    </span>
                  </label>
                ))}
                {trabajadores.length === 0 && (
                  <span className="text-xs text-slate-400">No hay trabajadores registrados.</span>
                )}
              </div>
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Descripción</label>
              <textarea {...register("descripcion")} rows={3} className={cx.field} />
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Observaciones</label>
              <textarea {...register("observaciones")} rows={2} className={cx.field} />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className={cx.btnOutline}
            >
              Cancelar
            </button>
            <button type="submit" disabled={isSubmitting} className={cx.btnPrimary}>
              {isSubmitting ? "Guardando..." : "Guardar"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
