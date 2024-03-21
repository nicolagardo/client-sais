import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatDrawerMode } from '@angular/material/sidenav';
import { RouterLink } from '@angular/router';
import { ModalMovimientosComponent } from 'src/app/pages/admin/components/modal-movimientos/modal-movimientos.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  panelOpenState = false;
  constructor(private dialog: MatDialog) {}
  openModal(): void {
    const dialogRef = this.dialog.open(ModalMovimientosComponent, {
      width: '400px', // Define el ancho de tu modal
      // Agrega más opciones según tus necesidades
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('El modal ha sido cerrado');
      // Agrega aquí cualquier lógica que necesites después de que el modal se cierre
    });
  }
  // mode = new FormControl('over' as MatDrawerMode);
  ngOnInit(): void {}

  onExit(): void {}
}
