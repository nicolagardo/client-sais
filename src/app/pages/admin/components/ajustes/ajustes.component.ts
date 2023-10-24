import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.component.html',
  styleUrls: ['./ajustes.component.scss'],
})
export class AjustesComponent implements OnInit {
  @ViewChild('categoryForm') categoryForm: NgForm | undefined; // Declarar la referencia local

  displayedColumns: string[] = ['nombre', 'descripcion', 'acciones']; // Las columnas que deseas mostrar
  dataSource = new MatTableDataSource<Category>(CATEGORIES_DATA); // Cambia "Category" por el tipo de tus objetos

  constructor(private dialog: MatDialog) {}
  addCategory(newCategory: Category) {
    // Agregar la nueva categoría al array de datos
    this.dataSource.data.push(newCategory);
    // Actualizar la fuente de datos para reflejar los cambios en la tabla
    this.dataSource = new MatTableDataSource(this.dataSource.data);
    // Reiniciar el formulario después de agregar la categoría
    // this.categoryForm.resetForm();
  }
  editCategory(category: Category) {
    // Implementa la lógica para editar la categoría aquí
  }

  deleteCategory(category: Category) {
    // Implementa la lógica para mostrar un diálogo de confirmación y eliminar la categoría aquí
  }
  ngOnInit(): void {}
}

export interface Category {
  nombre: string;
  descripcion: string;
  // acciones: string;
}

const CATEGORIES_DATA: Category[] = [
  { nombre: 'Alquiler', descripcion: 'Descripción de Alquiler' },
  { nombre: 'Farmacia', descripcion: 'Descripción de Farmacia' },
  { nombre: 'Fotocopias', descripcion: 'Descripción de Fotocopias' },
  // Agrega más categorías si es necesario
];
