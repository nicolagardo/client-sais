import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  CategoriaMovimiento,
  Movimiento,
} from 'src/app/interfaces/formMovimientos';
import { DataService } from 'src/app/services/data.service';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { ApiResponse } from '../../ita-salud/ita-salud.component';

const mov: any = [];
@Component({
  selector: 'app-modal-movimientos',
  templateUrl: './modal-movimientos.component.html',
  styleUrls: ['./modal-movimientos.component.scss'],
})
export class ModalMovimientosComponent implements OnInit {
  categorias: CategoriaMovimiento[] = [];

  // private fila$ = new BehaviorSubject<any>({});

  // get selectedFila$() {
  //   return this.fila$.asObservable();
  // }
  // setFila(data: any) {
  //   this.fila$.next(data);
  // }
  selected? = this.data.movimiento;
  selectedRow$ = this.dataSvc.selectedRow$;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private readonly fb: FormBuilder,
    private readonly dataSvc: DataService,
    private readonly itaSaludSvc: ItaSaludService
  ) {}

  movimientoForm: FormGroup = this.fb.group({
    tipo: this.data ? this.data.movimiento.tipo : [''],
    description: this.data ? this.data.movimiento.description : [''],
    category: this.data ? this.data.movimiento.category : [''],
    amount: this.data ? this.data.movimiento.amount : [''],
    date: this.data ? this.data.movimiento.date : [Date.now()],
  });

  onChangeMov(row: Movimiento): void {
    this.dataSvc.setRow(row);
  }
  // aaa = new Movimiento
  onSave(movimiento: FormGroup): void {
    console.log('movimiento en funcion->', movimiento);
    console.log('movimientoForm->', this.movimientoForm.value);
    this.itaSaludSvc.setMovimiento(movimiento.value).subscribe({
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
