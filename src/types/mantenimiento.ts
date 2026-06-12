export interface Mantenimiento {
  id: string;
  cliente_id: string;
  estado: "programado" | "en_progreso" | "terminado" | string;
  tipo: "preventivo" | "correctivo" | string;
  fecha_programacion: string;
  hora_inicio: string | null;
  hora_fin: string | null;
  descripcion: string | null;
  observaciones: string | null;
  created_at: string;
}

export interface MantenimientoTrabajador {
  mantenimiento_id: string;
  trabajador_id: string;
}

export type MantenimientoInput = Omit<Mantenimiento, "id" | "created_at"> & {
  trabajador_ids: string[]; // Virtual field for the form
};
