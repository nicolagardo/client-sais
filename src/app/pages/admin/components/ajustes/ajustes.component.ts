import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Observable, catchError, throwError } from 'rxjs';
import { CategoriaMovimiento } from 'src/app/interfaces/formMovimientos';
import { ItaSaludService } from 'src/app/services/ita-salud.service';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.component.html',
  styleUrls: ['./ajustes.component.scss'],
})
export class AjustesComponent implements OnInit {
  @ViewChild('categoryForm') categoryForm!: NgForm; // Declarar la referencia local
  categorias!: CategoriaMovimiento[];
  displayedColumns: string[] = ['name', 'acciones']; // Las columnas que deseas mostrar
  dataSource = new MatTableDataSource<CategoriaMovimiento>(this.categorias); // Cambia "Category" por el tipo de tus objetos
  editingCategory?: CategoriaMovimiento; // Variable para almacenar la categoría seleccionada para editar
  isEditing: boolean = false;
  editingIndex?: number;

  constructor(
    private dialog: MatDialog,
    private itaSaludSvc: ItaSaludService
  ) {}
  addCategory(newCategory: CategoriaMovimiento) {
    this.itaSaludSvc.enviarCategoria(newCategory);
    // Agregar la nueva categoría al array de datos
    this.dataSource.data.push(newCategory);
    // Actualizar la fuente de datos para reflejar los cambios en la tabla
    this.dataSource.data = this.categorias;

    // this.dataSource = new MatTableDataSource(this.categorias);
    // Reiniciar el formulario después de agregar la categoría
    this.categoryForm.resetForm();
  }

  editCategoria(row: CategoriaMovimiento) {
    // Pone la categoría seleccionada en el formulario para edición
    this.categoryForm.form.setValue({
      name: row.name,
      id: row.id,
      // Otros campos según tu modelo
    });
    console.log('row->', row);

    this.isEditing = true;
    this.editingCategory = row; // Agrega una propiedad para rastrear la categoría en edición
    this.editingIndex = this.categorias.indexOf(row);
  }

  saveChanges(categoria: CategoriaMovimiento) {
    // if (this.categoryForm.valid && this.isEditing && this.editingCategory) {
    if (categoria.id) {
      console.log('en el id');

      // Actualiza la categoría existente
      this.itaSaludSvc.updateCategory(categoria).subscribe(
        () => {
          console.log('editing->', this.editingCategory);

          console.log('categoria: ', categoria);

          // console.log('Categoría actualizada exitosamente');
          // Realiza cualquier acción adicional necesaria después de la actualización exitosa.
          // this.editCategoria(categoria);

          // Actualiza la categoría en la lista local
          // this.categorias[this.editingIndex!] = {
          //   ...this.editingCategory,
          //   ...this.categoryForm.value,
          // };
          this.categoryForm.resetForm();
          this.isEditing = false;

          // Reinicia el formulario y los indicadores de edición
          this.resetForm();
          this.onGetAllCategories();
        },
        (error) => {
          console.error('Error al actualizar la categoría:', error);
          // Realiza cualquier acción adicional en caso de error.
        }
      );
    } else {
      this.addCategory(categoria);
    }
  }

  deleteCategory(id: number): void {
    this.itaSaludSvc.deleteCategory(id).subscribe({
      next: () => {
        console.log('Categoría eliminada exitosamente');
        // Realiza cualquier acción adicional necesaria después de la eliminación exitosa.
        // Elimina la categoría de la lista local
        this.categorias = this.categorias.filter((cat) => cat.id !== id);

        // Actualiza la fuente de datos para reflejar los cambios en la tabla
        this.dataSource.data = this.categorias;
      },
      error: (error) => {
        console.error('Error al eliminar la categoría:', error);
        // Realiza cualquier acción adicional en caso de error.
      },
    });
  }

  cancelEdit(): void {
    // Cancela la edición y limpia la variable de edición
    this.editingCategory = undefined;
    // this.isEditing = false;
  }

  ngOnInit(): void {
    this.onGetAllCategories();
    // this.itaSaludSvc.enviarCategoria();
    // console.log('enviado');
  }
  onGetAllCategories() {
    this.itaSaludSvc
      .getAllCategories()
      .subscribe((data: CategoriaMovimiento[]) => {
        this.categorias = data;
        this.dataSource.data = this.categorias; // Actualiza dataSource con los datos obtenidos

        console.log('data cat->', this.categorias);
      });
  }
  resetForm() {
    this.categoryForm.reset();
    this.isEditing = false;
  }
}

export interface Category {
  name: string;
  description: string;
}
