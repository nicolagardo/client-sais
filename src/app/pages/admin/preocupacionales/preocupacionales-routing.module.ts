import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PreocupacionalesComponent } from './preocupacionales.component';
import { PacientesComponent } from '../shared/pacientes/pacientes.component';
import { ProfesionalesComponent } from '../shared/profesionales/profesionales.component';
import { EmpresasComponent } from '../shared/empresas/empresas.component';

const routes: Routes = [
  { path: '', component: PreocupacionalesComponent },
  { path: 'pacientes', component: PacientesComponent },
  { path: 'profesionales', component: ProfesionalesComponent },
  { path: 'empresas', component: EmpresasComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PreocupacionalesRoutingModule {}
