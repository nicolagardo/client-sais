import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmar-borrado',
  template: `
    <h2 mat-dialog-title>Confirmar Borrado</h2>
    <mat-dialog-content>
      <p>¿Estás seguro de que quieres borrar este elemento?</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>No</button>
      <button
        mat-button
        [mat-dialog-close]="true"
        cdkFocusInitial
        color="accent"
      >
        Sí
      </button>
    </mat-dialog-actions>
  `,
})
export class ConfirmarBorradoComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmarBorradoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
}
