import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { MaterialModule } from 'src/app/material.module';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { GraficoComponent } from '../components/grafico/grafico.component';

@NgModule({
  declarations: [DashboardComponent, GraficoComponent],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    MaterialModule,
    NgxChartsModule,
  ],
  providers: [
    DatePipe,
    // { provide: MAT_DATE_LOCALE, useValue: 'es-AR' },
    // { provide: LOCALE_ID, useValue: 'es-AR' },
  ],
  exports: [],
})
export class DashboardModule {}
