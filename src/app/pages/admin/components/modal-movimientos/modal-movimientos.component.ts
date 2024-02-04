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

  selected? = this.data.movimiento;
  selectedRow$ = this.dataSvc.selectedRow$;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private readonly fb: FormBuilder,
    private readonly dataSvc: DataService,
    private readonly itaSaludSvc: ItaSaludService,
    private decimalPipe: DecimalPipe
  ) {}
  // formatAmount(event: any): void {
  //   let inputValue = event.target.value;
  //   // inputValue = inputValue.replace(/[^0-9,]+/g, ''); // Mantén solo dígitos y el punto decimal

  //   // Usa un formato que permite varios dígitos enteros y dos decimales
  //   const formattedValue = this.decimalPipe.transform(inputValue, '1.0-0');
  //   this.movimientoForm['amount'].setValue(formattedValue, { emitEvent: false });
  // }
  // onAmountInput(event: any) {
  //   const inputValue = event.target.value.replace(/\D/g, ''); // Eliminar no dígitos
  //   const formattedValue = this.decimalPipe.transform(inputValue, '1.2-2'); // Formatear con puntos
  //   this.movimientoForm.get('amount')!.setValue(formattedValue);
  // }

  onAmountInput(event: any) {
    const inputValue = event.target.value.replace(/[^\d,]/g, ''); // Eliminar no dígitos, excepto la coma
    const formattedValue = this.formatAmount(inputValue);
    this.movimientoForm.get('amount')!.setValue(formattedValue);
  }

  formatAmount(value: string): string {
    const parts = value.split(',');
    const integerPart = parts[0].replace(/\D/g, ''); // Eliminar no dígitos
    const decimalPart = parts[1] ? `,${parts[1]}` : '';

    const formattedValue = this.decimalPipe.transform(integerPart, '1.0-0');
    console.log('formatedVlue->', formattedValue);

    return `${formattedValue}${decimalPart}`;
  }

  movimientoForm: FormGroup<any> =
    this.fb.group({
      id: this.data ? this.data.movimiento.id : 0,
      tipo: this.data ? this.data.movimiento.tipo : [''],
      description: this.data ? this.data.movimiento.description : [''],
      category: this.data ? this.data.movimiento.category : [''],
      amount: this.data ? this.data.movimiento.amount : ['0'], // this.amountControl, //this.data ? this.data.movimiento.amount : [''],
      date: this.data ? this.data.movimiento.date : [Date.now()],
    }) ?? this.fb.group({});

  onChangeMov(row: Movimiento): void {
    this.dataSvc.setRow(row);
  }
  onSave(movimiento: FormGroup): void {
    console.log('movimiento value->', movimiento.value);

    const amountValue = movimiento.value['amount'];

    // Eliminar los puntos del valor del monto
    const formattedAmount = amountValue.replace(/\./g, '');

    // Asignar el nuevo valor formateado al campo 'amount'
    movimiento.get('amount')!.setValue(formattedAmount);

    console.log('control', movimiento.controls['amount']);

    this.itaSaludSvc.saveMovimiento(movimiento.value).subscribe({
      next: (response: ApiResponse) => {
        console.log('Respuesta del servidor:', response);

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
    });
  }
}
