export type TIPO = 'EGRESO' | 'INGRESO';

export interface Movimiento {
  id: number;
  tipo: TIPO | string | undefined | null;
  description: string;
  category: string | number;
  amount: number;
  date: Date | string;
}

export interface MovimientoCatNombreDTO {
  id: number;
  tipo: TIPO | string | undefined | null;
  description: string;
  category?: string | number;
  category_name: string;
  amount: number;
  date: Date | string;
}

export interface CategoriaMovimiento {
  id: number;
  name: string;
}

export interface ApiResponseMovimientoCatNom {
  count: number;
  results: MovimientoCatNombreDTO[]; // Reemplaza "Movimiento" con el tipo correcto de tus resultados
}
