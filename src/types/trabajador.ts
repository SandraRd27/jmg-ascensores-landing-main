export interface EspecialidadTecnica {
  id: string;
  nombre: string;
  created_at: string;
}

export interface Trabajador {
  id: string;
  nombres: string;
  apellido_paterno: string;
  apellido_materno: string;
  dni: string;
  numero_telefono: string;
  correo: string | null;
  especialidad_tecnica_id: string;
  created_at: string;
}

export type TrabajadorInput = Omit<Trabajador, "id" | "created_at">;
