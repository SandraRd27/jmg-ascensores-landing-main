import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { supabase } from "@/lib/supabase";
import type { Cliente, ClienteInput } from "@/types/cliente";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { cx } from "./adminStyles";

const ESTADOS = ["lead", "activo", "inactivo"];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cliente: Cliente | null;
  onSaved: () => void;
}

export function ClienteDialog({ open, onOpenChange, cliente, onSaved }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ClienteInput>({
    defaultValues: {
      nombre_comercial: "",
      ruc: "",
      telefono: "",
      email: "",
      direccion: "",
      servicio: "",
      estado: "lead",
      numero_contacto: "",
      nombre_contacto: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        cliente
          ? {
              nombre_comercial: cliente.nombre_comercial,
              ruc: cliente.ruc ?? "",
              telefono: cliente.telefono,
              email: cliente.email ?? "",
              direccion: cliente.direccion ?? "",
              servicio: cliente.servicio ?? "",
              estado: cliente.estado,
              numero_contacto: cliente.numero_contacto ?? "",
              nombre_contacto: cliente.nombre_contacto ?? "",
            }
          : {
              nombre_comercial: "",
              ruc: "",
              telefono: "",
              email: "",
              direccion: "",
              servicio: "",
              estado: "lead",
              numero_contacto: "",
              nombre_contacto: "",
            },
      );
    }
  }, [open, cliente, reset]);

  const onSubmit = async (data: ClienteInput) => {
    const payload = {
      ...data,
      ruc: data.ruc || null,
      email: data.email || null,
      direccion: data.direccion || null,
      servicio: data.servicio || null,
      numero_contacto: data.numero_contacto || null,
      nombre_contacto: data.nombre_contacto || null,
    };

    if (cliente) {
      await supabase.from("clientes").update(payload).eq("id", cliente.id);
    } else {
      await supabase.from("clientes").insert(payload);
    }

    onSaved();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={cx.dialogTitle}>
            {cliente ? "Editar cliente" : "Nuevo cliente"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={cx.label}>Nombre comercial *</label>
              <input
                {...register("nombre_comercial", { required: "Requerido" })}
                className={cx.field}
              />
              {errors.nombre_comercial && (
                <p className="mt-1 text-xs text-red-500">{errors.nombre_comercial.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>RUC</label>
              <input {...register("ruc")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Teléfono *</label>
              <input {...register("telefono", { required: "Requerido" })} className={cx.field} />
              {errors.telefono && (
                <p className="mt-1 text-xs text-red-500">{errors.telefono.message}</p>
              )}
            </div>

            <div>
              <label className={cx.label}>Email</label>
              <input type="email" {...register("email")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Estado</label>
              <select {...register("estado")} className={cx.field}>
                {ESTADOS.map((e) => (
                  <option key={e} value={e}>
                    {e.charAt(0).toUpperCase() + e.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Dirección</label>
              <input {...register("direccion")} className={cx.field} />
            </div>

            <div className="col-span-2">
              <label className={cx.label}>Servicio de interés</label>
              <input {...register("servicio")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Nombre del contacto</label>
              <input {...register("nombre_contacto")} className={cx.field} />
            </div>

            <div>
              <label className={cx.label}>Número del contacto</label>
              <input {...register("numero_contacto")} className={cx.field} />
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
