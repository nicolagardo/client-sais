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
import { MatTable } from '@angular/material/table';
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

const hoy = Date.now();

export interface ApiResponse {
  count: number;
  results: Movimiento[]; // Reemplaza "Movimiento" con el tipo correcto de tus resultados
}
// const categoriaSeleccionada = this.movimientoForm.get('category').value;
// const categoriaId = this.categorias.find((categoria) => categoria.name === categoriaSeleccionada)?.id;

// const ELEMENT_DATA_MOVEMENTS: Movimiento[] = [
//   {
//     tipo: 'EGRESO',
//     description: 'fotocopias',
//     category: 'farmacia',
//     amount: 100,
//     date: new Date('2023/12/01'),
//   },
//   {
//     tipo: 'INGRESO',
//     description: 'fotocopias',
//     category: 'farmacia',
//     amount: 100,
//     date: new Date('2023/12/01'),
//   },
//   {
//     tipo: 'EGRESO',
//     description: 'fotocopias',
//     category: 'farmacia',
//     amount: 100,
//     date: new Date('2023/12/01'),
//   },
//   {
//     tipo: 'EGRESO',
//     description: 'fotocopias',
//     category: 'farmacia',
//     amount: 100,
//     date: new Date('2023/12/12'),
//   },
//   {
//     tipo: 'EGRESO',
//     description: 'fotocopias',
//     category: 'farmacia',
//     amount: 100,
//     date: Date.now(),
//   },
// ];

@Component({
  selector: 'app-ita-salud',
  templateUrl: './ita-salud.component.html',
  styleUrls: ['./ita-salud.component.scss'],
})
export class ItaSaludComponent implements OnInit {
  dataMovimientos: ApiResponse = { count: 0, results: [] };
  movimientosTest: Movimiento[] = [];
  selected!: Movimiento;
  noHayResultados: boolean = false;
  listaCategoriasMovimientos: CategoriaMovimiento[] = [];
  constructor(
    private dialog: MatDialog,
    private fb: FormBuilder,
    private readonly dataSvc: DataService,
    private itaSalSrv: ItaSaludService
  ) {}

  ngOnDestroy(): void {
    console.log('En el destroy');
  }

  ngOnInit(): void {
    this.itaSalSrv
      .getAllCategories()
      .subscribe((data: CategoriaMovimiento[]) => {
        this.listaCategoriasMovimientos = data;
        console.log('Categorias->', this.listaCategoriasMovimientos);

        this.itaSalSrv.getMovimientos().subscribe((data: ApiResponse) => {
          if (data.count === 0) {
            this.noHayResultados = true;
            console.log('en el if');
          } else {
            this.dataMovimientos = data;
            this.movimientosTest = this.dataMovimientos.results;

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
        });
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('en el changes');

    if (changes['selected'].currentValue != changes['selected'].previousValue) {
      this.addData();
      console.log('En el onChanges en el if');
    }
  }

  displayedColumns: string[] = [
    'tipo',
    'description',
    'category',
    'amount',
    'date',
    'actions',
  ];
  // dataToDisplay = [...ELEMENT_DATA_MOVEMENTS];
  dataToDisplay = [...this.movimientosTest];
  // @ViewChild(MatTable) table!: MatTable<Movimiento>;

  dataSource = new ExampleDataSource(this.movimientosTest);

  onOpenModal(movimiento = {}): void {
    // console.log('movimiento ->', movimiento);

    const dialogRef = this.dialog.open(ModalMovimientosComponent, {
      data: { title: 'Formulario', movimiento },
      // restoreFocus: false,
    });
    console.log('dialogRef->', dialogRef.componentInstance.data.movimiento);
    // dialogRef.afterClosed().subscribe((result) => {
    //   if (result) {
    //     this.dataSource.setData(this.dataToDisplay);
    //     this.dataSource.connect();
    //   }
    // });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`); // Pizza!
    });

    // dialogRef.close('Pizza!');
  }

  addData() {
    this.dataToDisplay = [...this.dataToDisplay, this.selected];
    this.dataSource.setData(this.dataToDisplay);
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
}

class ExampleDataSource extends DataSource<Movimiento> {
  private _dataStream = new ReplaySubject<Movimiento[]>();

  constructor(initialData: Movimiento[]) {
    super();
    this.setData(initialData);
  }

  connect(): Observable<Movimiento[]> {
    return this._dataStream;
  }

  disconnect() {}

  setData(data: Movimiento[]) {
    this._dataStream.next(data);
    // console.log('data->', data);
  }
}
