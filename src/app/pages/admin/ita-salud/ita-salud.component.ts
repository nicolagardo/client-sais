import {
  Component,
  DoCheck,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  OnDestroy,
  ViewEncapsulation,
  ChangeDetectorRef,
} from '@angular/core';
import { DataSource } from '@angular/cdk/collections';
import { Observable, ReplaySubject, Subscription } from 'rxjs';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ModalMovimientosComponent } from '../components/modal-movimientos/modal-movimientos.component';
import { FormBuilder, FormControl } from '@angular/forms';
import {
  ApiResponseMovimientoCatNom,
  CategoriaMovimiento,
  Movimiento,
  MovimientoCatNombreDTO,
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
  encapsulation: ViewEncapsulation.None,
})
export class ItaSaludComponent implements OnInit {
  displayedColumns: string[] = [
    'date',
    // 'tipo',
    'description',
    'category_name',
    'amount',
    'actions',
  ];
  filtroFecha = new FormControl('red');
  dataToDisplay: MovimientoCatNombreDTO[] = [];
  dataMovimientos: ApiResponseMovimientoCatNom = { count: 0, results: [] };
  movimientos$!: Observable<Movimiento[]>;
  selected!: MovimientoCatNombreDTO;
  noHayResultados: boolean = false;
  listaCategoriasMovimientos: CategoriaMovimiento[] = [];
  fechaActual: Date = new Date(Date.now());
  mesSeleccionado?: number = this.fechaActual.getMonth() + 1;
  anioSeleccionado?: number = this.fechaActual.getFullYear();
  diaInicioSeleccionado: number = 1;
  diaFinSeleccionado: number = 31;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  mostrarSpinner?: boolean;
  @ViewChild(MatTable) table!: MatTable<MovimientoCatNombreDTO>;
  suscription!: Subscription;
  progressBar?: boolean;

  constructor(
    private dialog: MatDialog,
    private itaSalSrv: ItaSaludService // private paginator: MatPaginator // private changeDetectorRefs: ChangeDetectorRef
  ) {}

  ngOnDestroy(): void {
    console.log('En el destroy');
  }
  ngAfterViewInit() {
    // this.table = new MatTable<MovimientoCatNombreDTO>();
  }
  ngOnInit(): void {
    console.log('init');

    this.mostrarSpinner = true;
    if (this.mesSeleccionado && this.anioSeleccionado) {
      this.getMovimientosFiltroPorMesDia(
        this.anioSeleccionado,
        this.mesSeleccionado,
        this.diaInicioSeleccionado,
        this.diaFinSeleccionado
      );
    }
    this.suscription = this.itaSalSrv
      .getNuevoMovimientoSubject$()
      .subscribe(() => {
        if (this.mesSeleccionado && this.anioSeleccionado) {
          this.getMovimientosFiltroPorMesDia(
            this.anioSeleccionado,
            this.mesSeleccionado,
            this.diaInicioSeleccionado,
            this.diaFinSeleccionado
          );
        }
      });
  }

  onDeleteMovimiento(id: number): void {
    this.itaSalSrv.deleteMovimiento(id).subscribe({
      next: () => {
        console.log('Movimiento eliminado con éxito');
        this.itaSalSrv.getNuevoMovimientoSubject$().subscribe(() => {
          this.progressBar = false;
        });
      },
      error(err) {
        console.log('Error en el delete', err);
      },
      complete: () => {
        this.progressBar = false;
      },
    });
  }
  // mapearCategorias() {
  //   // Supongamos que dataMovimientos.results es una lista de movimientos con un campo "category" que es el ID de la categoría.
  //   console.log('mapeando');
  //   console.log('lista categorias->', this.listaCategoriasMovimientos);

  //   this.movimientosTest.forEach((movimiento) => {
  //     const categoryMapping = this.listaCategoriasMovimientos.find(
  //       (mapping) => mapping.id === movimiento.category
  //     );
  //     if (categoryMapping) {
  //       movimiento.category = categoryMapping.name;
  //     }
  //   });
  // }
  actualizarTabla() {
    if (this.mesSeleccionado && this.anioSeleccionado) {
      this.getMovimientosFiltroPorMesDia(
        this.anioSeleccionado,
        this.mesSeleccionado,
        this.diaInicioSeleccionado,
        this.diaFinSeleccionado
      );
    }
    // this.dataSource.setData(this.dataToDisplay);
    // console.log('valor de data->', this.dataToDisplay);
  }

  getMovimientosFiltroPorMesDia(
    anio: number,
    mes: number,
    diaInicio: number,
    diaFin: number
  ): void {
    this.itaSalSrv
      .getMovimientosFiltroMesDia(anio, mes, diaInicio, diaFin)
      .subscribe({
        next: (data: ApiResponseMovimientoCatNom) => {
          console.log('DATA->', data);
          this.mostrarSpinner = false;
          if (data.count === 0) {
            this.noHayResultados = true;
          } else {
            // this.movimientosTest = data.results;
            this.dataToDisplay = data.results;
            this.dataSource.setData(this.dataToDisplay);
            // this.changeDetectorRefs.detectChanges();
          }
        },
        complete: () => {
          // this.getCategorias();
          // this.mapearCategorias();
        },
        error(err) {
          console.error('Error al filtrar por mes:', err);
        },
      });
  }
  // getCategorias() {
  //   this.itaSalSrv
  //     .getAllCategories()
  //     .subscribe((data: CategoriaMovimiento[]) => {
  //       this.listaCategoriasMovimientos = data;
  //       console.log('getCategorias->', this.listaCategoriasMovimientos);
  //       // this.mapearCategorias();
  //     });
  // }

  openDeleteConfirmationDialog(elementId: number): void {
    const dialogRef = this.dialog.open(ConfirmarBorradoComponent, {
      width: '300px',
      data: { elementId },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.itaSalSrv.getNuevoMovimientoSubject$().subscribe((a) => {
        // this.actualizarTabla();
      });
      this.addData();

      if (result) {
        this.progressBar = true;
        // Usuario confirmó el borrado
        this.onDeleteMovimiento(elementId);
      }
    });
  }

  // dataToDisplay = [...this.movimientosTest];

  dataSource = new MovimientosDataSource(
    this.dataToDisplay,
    this.paginator,
    this.itaSalSrv
    // this.table
  );

  // onOpenModal(movimiento = {}): void {
  //   console.log('open modal mov->', movimiento);
  //   let title = !Object.keys(movimiento).length
  //     ? 'Nuevo Movimiento'
  //     : 'Actualizar Movimiento';
  //   const dialogRef = this.dialog.open(ModalMovimientosComponent, {
  //     data: { title, movimiento },
  //   });
  //   console.log('dialogRef->', dialogRef.componentInstance.data.movimiento);

  //   dialogRef.afterClosed().subscribe((result) => {
  //     console.log('modal cerrado->', result);
  //     if (result) {
  //       this.itaSalSrv.getNuevoMovimientoSubject().subscribe((s) => {
  //         console.log('suscrito! ', s);

  //         this.dataSource.setData(this.dataToDisplay);
  //         this.dataSource.connect();
  //       });
  //       this.dataSource.setData(this.dataToDisplay);
  //       this.dataSource.connect();
  //     }
  //   });
  // }

  onOpenModal(movimiento = {}): void {
    console.log('open modal mov->', movimiento);
    let title = !Object.keys(movimiento).length
      ? 'Nuevo Movimiento'
      : 'Actualizar Movimiento';
    const dialogRef = this.dialog.open(ModalMovimientosComponent, {
      data: { title, movimiento },
    });
    console.log('dialogRef->', dialogRef.componentInstance.data.movimiento);

    dialogRef.afterClosed().subscribe((result) => {
      console.log('modal cerrado->', result);
      if (result) {
        this.progressBar = true;
        // Actualizar la tabla solo si se agregó un nuevo movimiento
        // if (result) {
        // Actualizar la tabla
        // this.dataSource.setData(this.dataToDisplay);
        this.actualizarTabla();
        // this.dataSource.updateData(this.dataToDisplay);
        this.dataSource.connect().subscribe();
        this.dataSource.setData(this.dataToDisplay);

        // }
      }
    });

    // Suscribirse al observable fuera de afterClosed()
    this.itaSalSrv.getNuevoMovimientoSubject$().subscribe((s) => {
      console.log('suscrito! ', s);
      this.progressBar = false;

      // Si es necesario, realizar alguna acción adicional aquí
    });
  }

  addData() {
    // this.dataToDisplay = [...this.dataToDisplay, this.selected];
    // this.dataSource.setData(this.dataToDisplay);
    // console.log('addData->', this.dataToDisplay);
    this.noHayResultados = false;
  }

  removeData() {
    // this.dataToDisplay = this.dataToDisplay.slice(0, -1);
    // this.dataSource.setData(this.dataToDisplay);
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
  aplicarFiltroFecha(filtro: string | null): void {
    this.filtroFecha.setValue(filtro);
    // Lógica para aplicar el filtro según el valor de 'filtroFecha'
    switch (this.filtroFecha.value) {
      case 'hoy':
        this.mesSeleccionado = this.fechaActual.getMonth() + 1; // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        this.diaInicioSeleccionado = this.fechaActual.getDay();
        this.diaFinSeleccionado = this.fechaActual.getDay();
        this.getMovimientosFiltroPorMesDia(
          this.anioSeleccionado,
          this.mesSeleccionado,
          this.diaInicioSeleccionado,
          this.diaFinSeleccionado
        );
        break;
      case 'ultimaSemana':
        this.mesSeleccionado = this.fechaActual.getMonth() + 1; // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        break;
      case 'mesActual':
        // this.fechaActual = new Date(Date.now());
        // console.log('fechaSeleccionada->', this.fechaActual);
        this.mesSeleccionado = this.fechaActual.getMonth() + 1; // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        if (this.anioSeleccionado && this.mesSeleccionado) {
          this.getMovimientosFiltroPorMesDia(
            this.anioSeleccionado,
            this.mesSeleccionado,
            this.diaInicioSeleccionado,
            this.diaFinSeleccionado
          );
        }
        break;
      case 'mesAnterior':
        this.mesSeleccionado = this.fechaActual.getMonth(); // Suma 1 porque los meses van de 0 a 11
        this.anioSeleccionado = this.fechaActual.getFullYear();
        if (this.anioSeleccionado && this.mesSeleccionado) {
          // this.getMovimientosFiltroPorMes(
          //   this.anioSeleccionado,
          //   this.mesSeleccionado
          // );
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

  getStyle(element: any): any {
    return {
      'font-weight': element[0].tipo === 'INGRESO' ? '500' : 'normal',
    };
  }
  agregarFila(): void {
    // Llama al método agregarFila() en tu dataSource cuando se presione el botón
    // this.dataSource.addData();
    this.dataSource.setData(this.dataToDisplay);
  }
}

class MovimientosDataSource extends DataSource<MovimientoCatNombreDTO> {
  private _dataStream = new ReplaySubject<MovimientoCatNombreDTO[]>();
  // private paginator: MatPaginator;
  // private ISSvc: ItaSaludService;

  constructor(
    // private initialData: MovimientoCatNombreDTO[],
    public dataTable: MovimientoCatNombreDTO[],
    public paginator: MatPaginator,
    private ISSvc: ItaSaludService // private tablee: MatTable<MovimientoCatNombreDTO>
  ) {
    super();
    this.setData(dataTable);
  }
  // table = this.tablee!;
  // addData() {
  //   const randomElementIndex = Math.floor(
  //     Math.random() * this.dataTable.length
  //   );
  //   this.dataTable.push(this.dataTable[randomElementIndex]);
  //   console.log(this.table);

  //   this.table.renderRows();
  // }

  // removeData() {
  //   this.dataTable.pop();
  //   this.table.renderRows();
  // }
  connect(): Observable<MovimientoCatNombreDTO[]> {
    // Simplemente devuelve el observable que emite los datos
    console.log('connect');
    this.ISSvc.getNuevoMovimientoSubject$().subscribe();
    return this._dataStream.asObservable();
  }

  disconnect(): void {
    // Limpia el subject cuando te desconectas
    this._dataStream.complete();
  }
  setData(data: MovimientoCatNombreDTO[]) {
    this._dataStream.next(data);

    // console.log('setData', data);

    if (this.paginator) {
      this.paginator.length = 5;
    }
  }
  // Método para actualizar los datos en el DataSource
  updateData(newData: MovimientoCatNombreDTO[]): void {
    this._dataStream.next(newData);
  }
  private recargarDatos() {
    // Aquí puedes volver a cargar los datos del servidor
    // y actualizar la tabla llamando a setData() nuevamente
    // this.ISSvc.obtenerMovimientos().subscribe((data: MovimientoCatNombreDTO[]) => {
    //   this.setData(data);
    // });
  }
}
