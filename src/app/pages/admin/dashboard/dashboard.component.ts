import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { ApiResponse } from '../ita-salud/ita-salud.component';
import {
  CategoriaMovimiento,
  Movimiento,
} from 'src/app/interfaces/formMovimientos';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { DatePipe } from '@angular/common';
import { GraficoComponent } from '../components/grafico/grafico.component';
import { TIPO } from 'src/app/interfaces/formMovimientos';
export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}
export interface CalculosMovimiento {
  ingresos: number;
  egresos: number;
}
export interface DatosCategoria {
  name: string;
  value: number;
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
  datosCategorias?: DatosCategoria[];
  agrupados: any;
  listaMovimientos: Movimiento[] = [];
  categorias: CategoriaMovimiento[] = [];
  diferencia: number = 0;
  calculosMovimiento: CalculosMovimiento = { ingresos: 0, egresos: 0 };
  fechaActual: Date = new Date(Date.now());
  mesSeleccionado: number = this.fechaActual.getMonth() + 1;
  anioSeleccionado: number = this.fechaActual.getFullYear();
  datosMoviemiento: boolean = false;

  //mobile
  public colSize = 4;
  public isMobile: boolean = false;
  constructor(
    private readonly itaSalSvc: ItaSaludService,
    bpObserver: BreakpointObserver,
    private datePipe: DatePipe
  ) {
    bpObserver.observe([Breakpoints.Handset]).subscribe((r) => {
      this.isMobile = r.matches;
      if (this.isMobile) {
        this.colSize = 1;
      } else {
        this.colSize = 4;
      }
    });
  }
  ngOnInit(): void {
    this.onGetAllCategories();
    this.onGetMovimientosCalculos();
  }
  onGetAllCategories(): void {
    this.itaSalSvc
      .getAllCategories()
      .subscribe((data: CategoriaMovimiento[]) => {
        this.categorias = data;
        console.log('categorias 1->', this.categorias);
        this.cargarDatosCategorias();
      });
  }
  onGetMovimientosCalculos(): void {
    this.itaSalSvc
      .getMovimientosFilterDate(this.anioSeleccionado, this.mesSeleccionado)
      .subscribe((data: ApiResponse) => {
        this.listaMovimientos = data.results;

        // Llama a calcularDiferenciaIngresosEgresos después de obtener los datos
        this.diferencia = this.calcularDiferenciaIngresosEgresos();
        console.log('diferencia->', this.diferencia);
        this.sumarMovimientosPorTipo();
        const movimientosAgrupados = this.sumarMovimientosPorCategoria(
          this.listaMovimientos
        );
        this.agrupados = this.sumarMovimientosPorCategoria(
          this.listaMovimientos
        );
        this.datosMoviemiento = true;
        // this.cargarDatosCategorias();

        // console.log('AGRUPADOS->', this.agrupados);

        // Resultado: Un objeto con las categorías como claves y la suma de montos como valores
        console.log(movimientosAgrupados);
      });
  }

  sumarMovimientosPorTipo() {
    this.calculosMovimiento.ingresos = this.listaMovimientos
      .filter((movimiento) => movimiento.tipo === 'INGRESO')
      .reduce((total, movimiento) => total + movimiento.amount, 0);

    this.calculosMovimiento.egresos = this.listaMovimientos
      .filter((movimiento) => movimiento.tipo === 'EGRESO')
      .reduce((total, movimiento) => total + movimiento.amount, 0);
  }

  sumarMovimientosPorCategoriav2() {
    const totalesPorCategoria: { [categoria: string]: number } = {};

    this.listaMovimientos.forEach((movimiento) => {
      const categoria = movimiento.category;

      if (!totalesPorCategoria[categoria]) {
        totalesPorCategoria[categoria] = 0;
      }

      totalesPorCategoria[categoria] += movimiento.amount;
    });

    console.log('Totales por categoría:', totalesPorCategoria);
  }
  
  // Calcular la diferencia entre ingresos y egresos
  calcularDiferenciaIngresosEgresos(): number {
    let ingresos = 0;
    let egresos = 0;

    console.log(this.listaMovimientos);
    this.listaMovimientos.forEach((movimiento: Movimiento) => {
      if (movimiento.tipo === 'INGRESO') {
        ingresos += movimiento.amount;
      } else if (movimiento.tipo === 'EGRESO') {
        egresos += movimiento.amount;
      }
    });

    const diferencia = ingresos - egresos;
    return diferencia;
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
  // Un método para formatear las cantidades con el pipe DecimalPipe
  formatAmount(amount: number): string {
    // Aquí puedes personalizar el formato según tus necesidades
    // Por ejemplo, para mostrar dos decimales y usar el separador de miles:
    return amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  }

  // Función para agrupar y sumar los movimientos por categoría
  sumarMovimientosPorCategoria(movimientos: Movimiento[]): {
    [category: string]: number;
  } {
    return movimientos.reduce((agrupados: any, movimiento: Movimiento) => {
      const categoria = movimiento.category.toString(); // Asegúrate de que la categoría sea una cadena

      if (!agrupados[categoria]) {
        agrupados[categoria] = 0;
      }

      agrupados[categoria] += movimiento.amount;
      // console.log('Agrupados->', agrupados);

      return agrupados;
    }, {});
  }

  // Suponiendo que tienes la función sumarMovimientosPorCategoria en tu componente
  calcularSumasPorCategoria(): { [category: string]: number } {
    return this.sumarMovimientosPorCategoria(this.listaMovimientos);
  }

  getCurrentMonth(): string {
    const currentDate = new Date();
    const monthName = this.datePipe.transform(currentDate, 'MMMM', 'es-AR');
    return monthName || ''; // Si monthName es null, devuelve una cadena vacía en su lugar
  }

  cargarDatosCategorias(): void {
    console.log('categorias->', this.categorias);

    // Se calculan las sumas por categoría
    const sumasPorCategoria = this.calcularSumasPorCategoria();

    // Se inicializa el array de datos de categorías
    this.datosCategorias = [];

    // Se itera sobre las categorías y se agrega la suma correspondiente al array de datos de categorías
    Object.keys(sumasPorCategoria).forEach((categoria) => {
      const suma = sumasPorCategoria[categoria];
      const element: DatosCategoria = {
        name: categoria.toUpperCase(),
        value: suma,
      }; // Asegúrate de que 'categoria' ya sea el nombre de la categoría
      this.datosCategorias!.push(element);
    });

    // console.log('sumasPorCat->', sumasPorCategoria);
    // console.log('datosCat->', this.datosCategorias);
  }
}
