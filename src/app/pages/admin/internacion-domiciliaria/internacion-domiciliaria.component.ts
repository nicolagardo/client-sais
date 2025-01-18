import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-internacion-domiciliaria',
  templateUrl: './internacion-domiciliaria.component.html',
  styleUrls: ['./internacion-domiciliaria.component.scss']
})
export class InternacionDomiciliariaComponent implements OnInit {

  constructor() { }

  noHayResultados: boolean = false;
  mostrarSpinner?: boolean;
  displayedColumns: string[] = [
    'date',
    // 'tipo',
    'description',
    'category_name',
    'amount',
    'actions',
  ];
  dataToDisplay: any;
  selected!:any;
  progressBar!: boolean;
  // filtroFecha = new FormControl('red');
  filtroFecha!: any;

  ngOnInit(): void {
  }

  onOpenModal(movimiento = {}): void {
  }

  openDeleteConfirmationDialog(elementId: number): void {
  }

  seleccionarFila(fila: any): void {
    this.selected = fila;
  }
  agregarFila(): void {}

}
