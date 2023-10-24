import { Component, OnInit } from '@angular/core';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { ApiResponse } from '../ita-salud/ita-salud.component';
import {
  CategoriaMovimiento,
  Movimiento,
} from 'src/app/interfaces/formMovimientos';
export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}
export interface MovimientosFiltered {
  tipo: string;
  total: number;
}
/**
 * @title Dynamic grid-list
 */
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  // standalone: true,
})
export class DashboardComponent implements OnInit {
  constructor(private readonly itaSalSvc: ItaSaludService) {}
  tiles: Tile[] = [
    {
      text: 'Cantidad del mes: 50',
      cols: 1,
      rows: 2,
      color: 'white',
    },
    // {
    //   text: 'Preocupacionales pendientes: 20',
    //   cols: 1,
    //   rows: 1,
    //   color: 'lightgreen',
    // },
    // {
    //   text: 'Exámenes no recurentes del mes: 20',
    //   cols: 1,
    //   rows: 1,
    //   color: 'lightpink',
    // },
    // { text: 'Total de exámenes: 50', cols: 1, rows: 1, color: '#DDBDF1' },
  ];
  listaMovimientos: Movimiento[] = [];
  originalListaMovimientos: Movimiento[] = [];
  listaMovimientosFiltradaByTipo: MovimientosFiltered[] = [];

  categorias: CategoriaMovimiento[] = [];
  ngOnInit(): void {
    this.itaSalSvc.getMovimientos().subscribe((data: ApiResponse) => {
      this.listaMovimientos = data.results;
      this.originalListaMovimientos = this.listaMovimientos;
      const movimientosAgrupados = this.listaMovimientos.reduce(
        (result: any, movimiento: any) => {
          if (!result[movimiento.tipo]) {
            result[movimiento.tipo] = {
              tipo: movimiento.tipo,
              total: 0,
            };
          }
          result[movimiento.tipo].total += movimiento.amount;
          return result;
        },
        {}
      );

      this.listaMovimientosFiltradaByTipo = Object.values(movimientosAgrupados);
      console.log('Lista filtrada por tipo->', movimientosAgrupados);
    });
    this.itaSalSvc
      .getAllCategories()
      .subscribe((data: CategoriaMovimiento[]) => {
        this.categorias = data;
      });
  }

  filterMovimientos(categoriaId: number): Movimiento[] {
    return this.originalListaMovimientos.filter(
      (movimiento) => movimiento.id === categoriaId
    );
  }
  getStyle(tipo: string) {
    if (tipo === 'INGRESO') {
      return { color: 'green' };
    } else if (tipo === 'EGRESO') {
      return { color: 'red' };
    } else {
      return {}; // Estilo predeterminado
    }
  }
}
