export interface TipoAscensor {
  id: string;
  nombre: string;
  descripcion: string | null;
  created_at: string;
}

export interface Ascensor {
  id: string;
  cliente_id: string;
  tipo_ascensor_id: string;
  codigo: string;
  marca: string;
  modelo: string;
  capacidad_kg: number | null;
  capacidad_personas: number | null;
  pisos: number | null;
  ubicacion: string | null;
  fecha_ingreso: string | null;
  estado: "activo" | "inactivo";
  created_at: string;
}

export type AscensorInput = Omit<Ascensor, "id" | "created_at">;
