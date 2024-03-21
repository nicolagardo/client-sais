import { Component, Inject, LOCALE_ID, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  CategoriaMovimiento,
  Movimiento,
} from 'src/app/interfaces/formMovimientos';
import { DataService } from 'src/app/services/data.service';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { ApiResponse } from '../../ita-salud/ita-salud.component';
import { DecimalPipe } from '@angular/common';

const mov: any = [];
@Component({
  selector: 'app-modal-movimientos',
  templateUrl: './modal-movimientos.component.html',
  styleUrls: ['./modal-movimientos.component.scss'],
  // providers: [DecimalPipe, { provide: LOCALE_ID, useValue: 'es-AR' }], // Asegúrate de incluir DecimalPipe en la lista de providers
})
export class ModalMovimientosComponent implements OnInit {
  categorias: CategoriaMovimiento[] = [];
  amountControl = new FormControl('', [Validators.required]);

  selected? = this.data[0] ? this.data[0] : 0;
  selectedRow$ = this.dataSvc.selectedRow$;
  catSelected?: string;
  dataCargando: boolean = true; // Inicialmente, asume que la data está cargando
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private readonly fb: FormBuilder,
    private readonly dataSvc: DataService,
    private readonly itaSaludSvc: ItaSaludService,
    private decimalPipe: DecimalPipe
  ) {
    // if (this.data && this.data.movimiento) {
    //   this.selected = this.data.movimiento;
    //   console.log('if contructor');
    // } else {
    //   console.log('else construct');
    // }
  }
  onAmountInput(event: any) {
    console.log('event: ', event);
    if (event) {
      const inputValue = event.target.value.replace(/[^\d,]/g, ''); // Eliminar no dígitos, excepto la coma
      const formattedValue = this.formatAmount(inputValue);
      this.movimientoForm.get('amount')!.setValue(formattedValue);
    }
  }

  formatAmount(value: string): string {
    const parts = value.split(',');
    const integerPart = parts[0].replace(/\D/g, ''); // Eliminar no dígitos
    const decimalPart = parts[1] ? `,${parts[1]}` : '';

    const formattedValue = this.decimalPipe.transform(integerPart, '1.0-0');
    console.log('formatedVlue->', formattedValue);

    return `${formattedValue}${decimalPart}`;
  }

  movimientoForm: FormGroup<any> = this.fb.group({
    id: this.data && this.data.movimiento[0] ? this.data.movimiento[0].id : 0,
    tipo: this.data.movimiento[0] ? this.data.movimiento[0].tipo : [''],
    description: this.data.movimiento[0]
      ? this.data.movimiento[0].description
      : [''],
    category: this.data.movimiento[1] ? this.data.movimiento[0].category : [''],
    amount: this.data.movimiento[0] ? this.data.movimiento[0].amount : [''], // this.amountControl, //this.data ? this.data.movimiento.amount : [''],
    date: this.data.movimiento[0] ? this.data.movimiento[0].date : [Date.now()],
  }); // ?? this.fb.group({});

  mapearCatgeoriaInput(idCat: number) {
    this.catSelected = this.categorias.find((c) => {
      c.id === idCat;
    })?.name;
    console.log('categoria mapeada: ', this.catSelected);
    return this.catSelected;
  }
  onChangeMov(row: Movimiento): void {
    this.dataSvc.setRow(row);
    console.log('CHANGES');
  }
  onSave(movimiento: FormGroup): void {
    console.log('movimiento value->', movimiento.value);

    const amountValue = movimiento.value['amount'];
    console.log('amountValue: ', amountValue);
    // Verificar si el valor de amount contiene puntos
    const hasDots = /\./.test(amountValue);
    if (hasDots) {
      const formattedAmount = amountValue.replace(/\./g, '');
      movimiento.get('amount')!.setValue(formattedAmount);
      // Hacer algo con formattedAmount
    } else {
      movimiento.get('amount')!.setValue(amountValue);
    }
    // Eliminar los puntos del valor del monto
    // const formattedAmount = amountValue.replace(/\./g, '');

    // Asignar el nuevo valor formateado al campo 'amount'

    console.log('control', movimiento.controls['amount']);

    this.itaSaludSvc.saveMovimiento(movimiento.value).subscribe({
      next: (response: ApiResponse) => {
        console.log('Respuesta del servidor:', response);
        this.itaSaludSvc.getNuevoMovimientoSubject$().subscribe(() => {
          // this.actualizarTabla();
          console.log('aca actualizar');
        });

        // Realiza acciones adicionales en función de la respuesta.
      },
      error: (error: any) => {
        console.error('Error en la solicitud:', error);
        // Maneja errores de manera adecuada.
      },
    });
  }

  ngOnInit(): void {
    this.itaSaludSvc.getAllCategories().subscribe((categorias) => {
      this.categorias = categorias;
      console.log('categorias: ', categorias);
      this.dataCargando = false;
    });
    console.log('movimientoForm', this.movimientoForm.value);
  }
}
