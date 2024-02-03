export type TIPO = 'EGRESO' | 'INGRESO';

export interface Movimiento {
  id: number;
  tipo: TIPO | string | undefined | null;
  description: string;
  category: string | number;
  amount: number;
  date: Date | string;
}

export interface CategoriaMovimiento {
  id?: number;
  name: string;
}
