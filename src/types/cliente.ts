export interface Cliente {
  id: string;
  nombre_comercial: string;
  ruc: string | null;
  telefono: string;
  email: string | null;
  direccion: string | null;
  servicio: string | null;
  estado: string;
  numero_contacto: string | null;
  nombre_contacto: string | null;
  created_at: string;
}

export type ClienteInput = Omit<Cliente, "id" | "created_at">;
