import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Ascensor, AscensorInput, TipoAscensor } from "@/types/ascensor";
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
  ascensor: Ascensor | null;
  onSaved: () => void;
}

type FormValues = Omit<AscensorInput, "capacidad_kg" | "capacidad_personas" | "pisos"> & {
  capacidad_kg: string;
  capacidad_personas: string;
  pisos: string;
};

export function AscensorDialog({ open, onOpenChange, ascensor, onSaved }: Props) {
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);
  const [tipos, setTipos] = useState<TipoAscensor[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      cliente_id: "",
      tipo_ascensor_id: "",
      codigo: "",
      marca: "",
      modelo: "",
      capacidad_kg: "",
      capacidad_personas: "",
      pisos: "",
      ubicacion: "",
      fecha_ingreso: "",
      estado: "activo",
    },
  });

  useEffect(() => {
    supabase
      .from("clientes")
      .select("id, nombre_comercial")
      .then(({ data }) => setClientes(data ?? []));

    supabase
      .from("tipo_ascensores")
      .select("*")
      .order("nombre")
      .then(({ data }) => setTipos(data ?? []));
  }, []);

  useEffect(() => {
    if (open) {
      reset(
        ascensor
          ? {
              cliente_id: ascensor.cliente_id,
              tipo_ascensor_id: ascensor.tipo_ascensor_id,
              codigo: ascensor.codigo,
              marca: ascensor.marca,
              modelo: ascensor.modelo,
              capacidad_kg: ascensor.capacidad_kg != null ? String(ascensor.capacidad_kg) : "",
              capacidad_personas:
                ascensor.capacidad_personas != null ? String(ascensor.capacidad_personas) : "",
              pisos: ascensor.pisos != null ? String(ascensor.pisos) : "",
              ubicacion: ascensor.ubicacion ?? "",
              fecha_ingreso: ascensor.fecha_ingreso ?? "",
              estado: ascensor.estado,
            }
          : {
              cliente_id: "",
              tipo_ascensor_id: "",
              codigo: "",
              marca: "",
              modelo: "",
              capacidad_kg: "",
              capacidad_personas: "",
              pisos: "",
              ubicacion: "",
              fecha_ingreso: "",
              estado: "activo",
            },
      );
    }
  }, [open, ascensor, reset]);

  const onSubmit = async (data: FormValues) => {
    const payload: AscensorInput = {
      cliente_id: data.cliente_id,
      tipo_ascensor_id: data.tipo_ascensor_id,
      codigo: data.codigo,
      marca: data.marca,
      modelo: data.modelo,
      capacidad_kg: data.capacidad_kg ? Number(data.capacidad_kg) : null,
      capacidad_personas: data.capacidad_personas ? Number(data.capacidad_personas) : null,
      pisos: data.pisos ? Number(data.pisos) : null,
      ubicacion: data.ubicacion || null,
      fecha_ingreso: data.fecha_ingreso || null,
      estado: data.estado,
    };

    if (ascensor) {
      await supabase.from("ascensores").update(payload).eq("id", ascensor.id);
    } else {
      await supabase.from("ascensores").insert(payload);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {ascensor ? "Editar ascensor" : "Nuevo ascensor"}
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
              <label className={cx.label}>Tipo de ascensor *</label>
              <select
                {...register("tipo_ascensor_id", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="">Seleccionar tipo...</option>
                {tipos.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.descripcion ? `${t.nombre} — ${t.descripcion}` : t.nombre}
                  </option>
                ))}
              </select>
              {errors.tipo_ascensor_id && (
                <p className="mt-1 text-xs text-red-500">{errors.tipo_ascensor_id.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Código *</label>
              <input
                {...register("codigo", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.codigo && (
                <p className="mt-1 text-xs text-red-500">{errors.codigo.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Marca *</label>
              <input
                {...register("marca", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.marca && (
                <p className="mt-1 text-xs text-red-500">{errors.marca.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Modelo *</label>
              <input
                {...register("modelo", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.modelo && (
                <p className="mt-1 text-xs text-red-500">{errors.modelo.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Capacidad (kg)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register("capacidad_kg")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Capacidad (personas)</label>
              <input
                type="number"
                min="0"
                {...register("capacidad_personas")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Pisos</label>
              <input
                type="number"
                min="1"
                {...register("pisos")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Estado *</label>
              <select
                {...register("estado", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
              {errors.estado && (
                <p className="mt-1 text-xs text-red-500">{errors.estado.message}</p>
              )}
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Ubicación</label>
              <input {...register("ubicacion")} className={cx.field} />
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Fecha de ingreso</label>
              <input type="date" {...register("fecha_ingreso")} className={cx.field} />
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
