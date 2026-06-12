export type EstadoInstalacion = "planificado" | "en_progreso" | "terminado";

export interface Instalacion {
  id: string;
  cliente_id: string;
  nombre: string;
  fecha_inicio: string;
  fecha_fin_estimado: string | null;
  presupuesto: number | null;
  estado: EstadoInstalacion;
  progreso: number;
  created_at: string;
}

export type InstalacionInput = Omit<Instalacion, "id" | "created_at">;
