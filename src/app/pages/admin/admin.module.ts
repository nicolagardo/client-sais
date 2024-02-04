import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { ModalMovimientosComponent } from './components/modal-movimientos/modal-movimientos.component';
import { MaterialModule } from 'src/app/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { AjustesComponent } from './components/ajustes/ajustes.component';
import { PacientesComponent } from './shared/pacientes/pacientes.component';
import { ProfesionalesComponent } from './shared/profesionales/profesionales.component';
import { EmpresasComponent } from './shared/empresas/empresas.component';
import { MAT_DATE_LOCALE } from '@angular/material/core';
@NgModule({
  declarations: [
    AdminComponent,
    ModalMovimientosComponent,
    AjustesComponent,
    PacientesComponent,
    ProfesionalesComponent,
    EmpresasComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [
    DecimalPipe,
    // { provide: MAT_DATE_LOCALE, useValue: 'es-AR' },
    { provide: LOCALE_ID, useValue: 'es-AR' },
  ],

  exports: [AdminComponent],
})
export class AdminModule {}
