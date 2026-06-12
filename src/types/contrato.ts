export type TipoContrato = "preventivo" | "correctivo" | "instalacion" | "modernizacion";
export type Moneda = "PEN" | "USD";
export type EstadoContrato = "activo" | "inactivo";

export interface Contrato {
  id: string;
  cliente_id: string;
  numero_contrato: string;
  tipo_contrato: TipoContrato;
  fecha_inicio: string;
  fecha_fin: string | null;
  cuota_contrato: number | null;
  moneda: Moneda;
  estado_contrato: EstadoContrato;
  created_at: string;
}

export type ContratoInput = Omit<Contrato, "id" | "created_at">;
