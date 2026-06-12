import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Trabajador, TrabajadorInput, EspecialidadTecnica } from "@/types/trabajador";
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
  trabajador: Trabajador | null;
  onSaved: () => void;
}

export function TrabajadorDialog({ open, onOpenChange, trabajador, onSaved }: Props) {
  const [especialidades, setEspecialidades] = useState<EspecialidadTecnica[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TrabajadorInput>({
    defaultValues: {
      nombres: "",
      apellido_paterno: "",
      apellido_materno: "",
      dni: "",
      numero_telefono: "",
      correo: "",
      especialidad_tecnica_id: "",
    },
  });

  useEffect(() => {
    supabase
      .from("especialidades_tecnicas")
      .select("*")
      .order("nombre")
      .then(({ data }) => setEspecialidades(data ?? []));
  }, []);

  useEffect(() => {
    if (open) {
      reset(
        trabajador
          ? {
              nombres: trabajador.nombres,
              apellido_paterno: trabajador.apellido_paterno,
              apellido_materno: trabajador.apellido_materno,
              dni: trabajador.dni,
              numero_telefono: trabajador.numero_telefono,
              correo: trabajador.correo ?? "",
              especialidad_tecnica_id: trabajador.especialidad_tecnica_id,
            }
          : {
              nombres: "",
              apellido_paterno: "",
              apellido_materno: "",
              dni: "",
              numero_telefono: "",
              correo: "",
              especialidad_tecnica_id: especialidades[0]?.id ?? "",
            },
      );
    }
  }, [open, trabajador, reset, especialidades]);

  const onSubmit = async (data: TrabajadorInput) => {
    const payload = {
      ...data,
      correo: data.correo || null,
    };

    if (trabajador) {
      await supabase.from("trabajadores").update(payload).eq("id", trabajador.id);
    } else {
      await supabase.from("trabajadores").insert(payload);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {trabajador ? "Editar trabajador" : "Nuevo trabajador"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={cx.label}>Nombres *</label>
              <input
                {...register("nombres", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.nombres && (
                <p className="mt-1 text-xs text-red-500">{errors.nombres.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Apellido paterno *</label>
              <input
                {...register("apellido_paterno", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.apellido_paterno && (
                <p className="mt-1 text-xs text-red-500">{errors.apellido_paterno.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Apellido materno *</label>
              <input
                {...register("apellido_materno", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.apellido_materno && (
                <p className="mt-1 text-xs text-red-500">{errors.apellido_materno.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>DNI *</label>
              <input
                {...register("dni", {
                  required: "Requerido",
                  pattern: { value: /^\d{8}$/, message: "Debe tener 8 dígitos" },
                })}
                maxLength={8}
                className={cx.field}
              />
              {errors.dni && (
                <p className="mt-1 text-xs text-red-500">{errors.dni.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Teléfono *</label>
              <input
                {...register("numero_telefono", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.numero_telefono && (
                <p className="mt-1 text-xs text-red-500">{errors.numero_telefono.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Correo</label>
              <input type="email" {...register("correo")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Especialidad técnica *</label>
              <select
                {...register("especialidad_tecnica_id", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="">Seleccionar...</option>
                {especialidades.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.nombre}
                  </option>
                ))}
              </select>
              {errors.especialidad_tecnica_id && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.especialidad_tecnica_id.message}
                </p>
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
