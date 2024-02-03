import {
  Component,
  DoCheck,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  OnDestroy,
} from '@angular/core';
import { DataSource } from '@angular/cdk/collections';
import { Observable, ReplaySubject } from 'rxjs';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ModalMovimientosComponent } from '../components/modal-movimientos/modal-movimientos.component';
import { FormBuilder } from '@angular/forms';
import {
  CategoriaMovimiento,
  Movimiento,
  TIPO,
} from 'src/app/interfaces/formMovimientos';
import { DataService } from 'src/app/services/data.service';
import { Category } from '../components/ajustes/ajustes.component';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { ConfirmarBorradoComponent } from 'src/app/shared/components/confirmar-borrado/confirmar-borrado.component';
import { HttpParams } from '@angular/common/http';
import { MatDatepicker } from '@angular/material/datepicker';
import { MatPaginator } from '@angular/material/paginator';

export interface ApiResponse {
  count: number;
  results: Movimiento[]; // Reemplaza "Movimiento" con el tipo correcto de tus resultados
}
export interface ApiResponseCategories {
  count: number;
  results: CategoriaMovimiento[]; // Reemplaza "Movimiento" con el tipo correcto de tus resultados
}

@Component({
  selector: 'app-ita-salud',
  templateUrl: './ita-salud.component.html',
  styleUrls: ['./ita-salud.component.scss'],
})
export class ItaSaludComponent implements OnInit {
  // date: any;

  dataMovimientos: ApiResponse = { count: 0, results: [] };
  movimientosTest: Movimiento[] = [];
  movimientos$!: Observable<Movimiento[]>;
  selected!: Movimiento;
  noHayResultados: boolean = false;
  listaCategoriasMovimientos: CategoriaMovimiento[] = [];
  filtroFecha: any;
  fechaActual: Date = new Date(Date.now());
  mesSeleccionado?: number = this.fechaActual.getMonth() + 1;
  anioSeleccionado?: number = this.fechaActual.getFullYear();
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private dialog: MatDialog,
    private itaSalSrv: ItaSaludService // private paginator: MatPaginator
  ) {}

  ngOnDestroy(): void {
    console.log('En el destroy');
  }

  ngOnInit(): void {
    this.getCategorias();
    if (this.mesSeleccionado && this.anioSeleccionado) {
      this.getMovimientosFiltroPorMes(
        this.anioSeleccionado,
        this.mesSeleccionado
      );
    }
    this.itaSalSrv.getNuevoMovimientoSubject().subscribe(() => {
      this.actualizarTabla();
    });
  }

  onDeleteMovimiento(id: number): void {
    this.itaSalSrv.deleteMovimiento(id).subscribe({
      next: () => {
        console.log('Movimiento eliminado con éxito');
        this.getMovimientos();
      },
      error(err) {
        console.log('Error en el delete', err);
      },
    });
  }
  mapearCategorias() {
    // Supongamos que dataMovimientos.results es una lista de movimientos con un campo "category" que es el ID de la categoría.
    this.movimientosTest.forEach((movimiento) => {
      const categoryMapping = this.listaCategoriasMovimientos.find(
        (mapping) => mapping.id === movimiento.category
      );
      if (categoryMapping) {
        movimiento.category = categoryMapping.name;
      }
    });
  }
  actualizarTabla() {
    this.dataSource.setData(this.dataToDisplay);
    console.log('valor de data->', this.dataToDisplay);

    this.getMovimientos();
  }
  getMovimientos(): any {
    this.itaSalSrv.getMovimientos().subscribe((data: ApiResponse) => {
      if (data.count === 0) {
        this.noHayResultados = true;
      } else {
        this.dataMovimientos = data;
        this.movimientosTest = this.dataMovimientos.results;
        this.getCategorias();
        this.mapearCategorias();
      }
    });
  }

  getMovimientosFiltroPorMes(anio: number, mes: number): void {
    this.itaSalSrv.getMovimientosFilterDate(anio, mes).subscribe({
      next: (data: ApiResponse) => {
        if (data.count === 0) {
          this.noHayResultados = true;
        } else {
          this.movimientosTest = data.results;
          this.getCategorias();
          this.mapearCategorias();
          this.dataToDisplay = [...this.movimientosTest];
        }
      },
      error(err) {
        console.error('Error al filtrar por mes:', err);
      },
    });
  }
  getCategorias() {
    this.itaSalSrv
      .getAllCategories()
      .subscribe((data: CategoriaMovimiento[]) => {
        this.listaCategoriasMovimientos = data;
      });
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('en el changes');

    if (changes['selected'].currentValue != changes['selected'].previousValue) {
      this.addData();
      console.log('En el onChanges en el if');
    }
  }
  openDeleteConfirmationDialog(elementId: number): void {
    const dialogRef = this.dialog.open(ConfirmarBorradoComponent, {
      width: '300px',
      data: { elementId },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // Usuario confirmó el borrado
        this.onDeleteMovimiento(elementId);
      }
    });
  }
  displayedColumns: string[] = [
    'date',
    'tipo',
    'description',
    'category',
    'amount',
    'actions',
  ];
  dataToDisplay = [...this.movimientosTest];

  dataSource = new MovimientosDataSource(this.movimientosTest, this.paginator);

  onOpenModal(movimiento = {}): void {
    const dialogRef = this.dialog.open(ModalMovimientosComponent, {
      data: { title: 'Formulario', movimiento },
    });
    console.log('dialogRef->', dialogRef.componentInstance.data.movimiento);

    dialogRef.afterClosed().subscribe((result) => {
      if (this.anioSeleccionado && this.mesSeleccionado) {
        this.getMovimientosFiltroPorMes(
          this.anioSeleccionado,
          this.mesSeleccionado
        );
      }
    });
  }

  addData() {
    this.dataToDisplay = [...this.dataToDisplay, this.selected];
    this.dataSource.setData(this.dataToDisplay);
    console.log('addData->', this.dataToDisplay);
  }

  removeData() {
    this.dataToDisplay = this.dataToDisplay.slice(0, -1);
    this.dataSource.setData(this.dataToDisplay);
  }
  onDeleteCategory(category: Category) {
    // Lógica para borrar la categoría correspondiente
  }

  getRowStyle(tipo: string): { [key: string]: string } {
    if (tipo === 'INGRESO') {
      return { 'background-color': 'lightgreen' };
    } else if (tipo === 'EGRESO') {
      return { 'background-color': 'lightcoral' };
    } else {
      return { 'background-color': 'lightcoral' };
      // Estilo predeterminado
    }
  }
  getColorClass(tipo: string): string {
    if (tipo === 'INGRESO') {
      return 'green-text'; // Clase CSS para texto en ingreso
    } else if (tipo === 'EGRESO') {
      return 'red-text'; // Clase CSS para texto en egreso
    } else {
      return 'grey-text'; // Clase CSS para texto predeterminado
    }
  }
  seleccionarFila(fila: any): void {
    this.selected = fila;
  }
  aplicarFiltroFecha(): void {
    // Lógica para aplicar el filtro según el valor de 'filtroFecha'
    switch (this.filtroFecha) {
      case 'hoy':
        // Lógica para filtrar por fecha de hoy
        break;
      case 'ultimaSemana':
        // Lógica para filtrar por la última semana
        break;
      case 'ultimoMes':
        // this.fechaActual = new Date(Date.now());
        // console.log('fechaSeleccionada->', this.fechaActual);
        this.mesSeleccionado = this.fechaActual.getMonth() + 1; // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        if (this.anioSeleccionado && this.mesSeleccionado) {
          this.getMovimientosFiltroPorMes(
            this.anioSeleccionado,
            this.mesSeleccionado
          );
        }
        break;
      case 'mesAnterior':
        this.mesSeleccionado = this.fechaActual.getMonth(); // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        if (this.anioSeleccionado && this.mesSeleccionado) {
          this.getMovimientosFiltroPorMes(
            this.anioSeleccionado,
            this.mesSeleccionado
          );
        }
        break;
      // Agrega casos adicionales según tus necesidades
      default:
        // Lógica predeterminada o manejo de errores
        break;
    }
  }

  aplicarFiltroMesAnio(): void {
    // Verifica si se seleccionó un mes y un año
    if (this.mesSeleccionado !== null && this.anioSeleccionado !== null) {
      // Filtra tus datos según el mes y el año seleccionados
      // this.getMovimientosFiltroPorMesAnio(); // Ajusta según tu lógica específica
    }
  }

  //Configura la paginación en tu método que obtiene los datos
  // configurarPaginacion(datos: any[]): void {
  //   this.dataSource.data = datos;
  //   this.dataSource.paginator = this.paginator;
  // }
}

class MovimientosDataSource extends DataSource<Movimiento> {
  private _dataStream = new ReplaySubject<Movimiento[]>();
  // private paginator: MatPaginator;

  constructor(
    private initialData: Movimiento[],
    public paginator: MatPaginator
  ) {
    super();
  }

  connect(): Observable<Movimiento[]> {
    this.paginator.length = this.initialData.length;
    return this._dataStream;
  }

  disconnect() {}

  setData(data: Movimiento[]) {
    this._dataStream.next(data);
    console.log('data en paginator', data);

    if (this.paginator) {
      this.paginator.length = data.length;
    }
  }
}
