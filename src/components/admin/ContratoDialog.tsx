import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Contrato, ContratoInput } from "@/types/contrato";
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
  contrato: Contrato | null;
  onSaved: () => void;
}

export function ContratoDialog({ open, onOpenChange, contrato, onSaved }: Props) {
  const [clientes, setClientes] = useState<Pick<Cliente, "id" | "nombre_comercial">[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContratoInput>({
    defaultValues: {
      cliente_id: "",
      numero_contrato: "",
      tipo_contrato: "preventivo",
      fecha_inicio: "",
      fecha_fin: "" as unknown as null,
      cuota_contrato: "" as unknown as number,
      moneda: "PEN",
      estado_contrato: "activo",
    },
  });

  useEffect(() => {
    supabase
      .from("clientes")
      .select("id, nombre_comercial")
      .then(({ data }) =>
        setClientes((data as Pick<Cliente, "id" | "nombre_comercial">[]) ?? []),
      );
  }, []);

  useEffect(() => {
    if (open) {
      reset(
        contrato
          ? {
              cliente_id: contrato.cliente_id,
              numero_contrato: contrato.numero_contrato,
              tipo_contrato: contrato.tipo_contrato,
              fecha_inicio: contrato.fecha_inicio,
              fecha_fin: (contrato.fecha_fin ?? "") as unknown as null,
              cuota_contrato: (contrato.cuota_contrato ?? "") as unknown as number,
              moneda: contrato.moneda,
              estado_contrato: contrato.estado_contrato,
            }
          : {
              cliente_id: "",
              numero_contrato: "",
              tipo_contrato: "preventivo",
              fecha_inicio: "",
              fecha_fin: "" as unknown as null,
              cuota_contrato: "" as unknown as number,
              moneda: "PEN",
              estado_contrato: "activo",
            },
      );
    }
  }, [open, contrato, reset]);

  const onSubmit = async (data: ContratoInput) => {
    const payload: ContratoInput = {
      ...data,
      fecha_fin: data.fecha_fin || null,
      cuota_contrato: data.cuota_contrato ? Number(data.cuota_contrato) : null,
    };

    if (contrato) {
      await supabase.from("contratos").update(payload).eq("id", contrato.id);
    } else {
      await supabase.from("contratos").insert(payload);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {contrato ? "Editar contrato" : "Nuevo contrato"}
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
              <label className={cx.label}>N° Contrato *</label>
              <input
                {...register("numero_contrato", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.numero_contrato && (
                <p className="mt-1 text-xs text-red-500">{errors.numero_contrato.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Tipo de contrato *</label>
              <select
                {...register("tipo_contrato", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="preventivo">Mantenimiento preventivo</option>
                <option value="correctivo">Mantenimiento correctivo</option>
                <option value="instalacion">Instalación</option>
                <option value="modernizacion">Modernización</option>
              </select>
              {errors.tipo_contrato && (
                <p className="mt-1 text-xs text-red-500">{errors.tipo_contrato.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Estado *</label>
              <select
                {...register("estado_contrato", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
              {errors.estado_contrato && (
                <p className="mt-1 text-xs text-red-500">{errors.estado_contrato.message}</p>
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
              <label className={cx.label}>Fecha de fin</label>
              <input
                type="date"
                {...register("fecha_fin", {
                  validate: (value) => {
                    if (!value) return true;
                    const inicio = getValues("fecha_inicio");
                    if (!inicio) return true;
                    return (
                      value > inicio ||
                      "La fecha de fin debe ser posterior a la de inicio"
                    );
                  },
                })}
                className={cx.field}
              />
              {errors.fecha_fin && (
                <p className="mt-1 text-xs text-red-500">{errors.fecha_fin.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Cuota</label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register("cuota_contrato")}
                className={cx.field}
              />
            </div>

            <div>
              <label className={cx.label}>Moneda *</label>
              <select
                {...register("moneda", { required: "Requerido" })}
                className={cx.field}
              >
                <option value="PEN">Soles — S/.</option>
                <option value="USD">Dólares — USD</option>
              </select>
              {errors.moneda && (
                <p className="mt-1 text-xs text-red-500">{errors.moneda.message}</p>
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
