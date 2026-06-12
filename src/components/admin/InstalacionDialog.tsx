import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Instalacion, InstalacionInput, EstadoInstalacion } from "@/types/instalacion";
import type { Cliente } from "@/types/cliente";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { cx } from "./adminStyles";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  instalacion: Instalacion | null;
  onSaved: () => void;
}

export function InstalacionDialog({ open, onOpenChange, instalacion, onSaved }: Props) {
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InstalacionInput>({
    defaultValues: {
      cliente_id: "",
      nombre: "",
      fecha_inicio: "",
      fecha_fin_estimado: "",
      presupuesto: "" as unknown as number,
      estado: "planificado" as EstadoInstalacion,
      progreso: 0,
    },
  });

  useEffect(() => {
    supabase
      .from("clientes")
      .select("id, nombre_comercial")
      .order("nombre_comercial")
      .then(({ data }) => setClientes((data as Pick<Cliente, "id" | "nombre_comercial">[]) ?? []));
  }, []);

  useEffect(() => {
    if (open) {
      reset(
        instalacion
          ? {
              cliente_id: instalacion.cliente_id,
              nombre: instalacion.nombre,
              fecha_inicio: instalacion.fecha_inicio,
              fecha_fin_estimado: instalacion.fecha_fin_estimado ?? "",
              presupuesto: instalacion.presupuesto ?? ("" as unknown as number),
              estado: instalacion.estado,
              progreso: instalacion.progreso,
            }
          : {
              cliente_id: "",
              nombre: "",
              fecha_inicio: "",
              fecha_fin_estimado: "",
              presupuesto: "" as unknown as number,
              estado: "planificado" as EstadoInstalacion,
              progreso: 0,
            },
      );
    }
  }, [open, instalacion, reset]);

  const onSubmit = async (data: InstalacionInput) => {
    const payload: InstalacionInput = {
      ...data,
      presupuesto: data.presupuesto ? Number(data.presupuesto) : null,
      fecha_fin_estimado: data.fecha_fin_estimado || null,
      progreso: Math.min(100, Math.max(0, Number(data.progreso))),
    };

    if (instalacion) {
      await supabase.from("instalaciones").update(payload).eq("id", instalacion.id);
    } else {
      await supabase.from("instalaciones").insert(payload);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {instalacion ? "Editar instalación" : "Nueva instalación"}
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

            <div className="col-span-2">
              <label className={cx.label}>Nombre *</label>
              <input
                {...register("nombre", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.nombre && (
                <p className="mt-1 text-xs text-red-500">{errors.nombre.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Fecha de inicio *</label>
              <input
                type="date"
                {...register("fecha_inicio", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.fecha_inicio && (
                <p className="mt-1 text-xs text-red-500">{errors.fecha_inicio.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Fecha fin estimado</label>
              <input
                type="date"
                {...register("fecha_fin_estimado")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Presupuesto</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register("presupuesto")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Estado *</label>
              <select
                {...register("estado", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="planificado">Planificado</option>
                <option value="en_progreso">En progreso</option>
                <option value="terminado">Terminado</option>
              </select>
              {errors.estado && (
                <p className="mt-1 text-xs text-red-500">{errors.estado.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Progreso (%) *</label>
              <input
                type="number"
                min="0"
                max="100"
                {...register("progreso", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.progreso && (
                <p className="mt-1 text-xs text-red-500">{errors.progreso.message}</p>
              )}
            </div>
          </div>

          <DialogFooter className="pt-2">
            <button type="button" onClick={() => onOpenChange(false)} className={cx.btnOutline}>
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
