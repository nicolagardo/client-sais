import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { MaterialModule } from 'src/app/material.module';
import { MAT_DATE_LOCALE } from '@angular/material/core';

@NgModule({
  declarations: [DashboardComponent],
  imports: [CommonModule, DashboardRoutingModule, MaterialModule],
  providers: [
    DatePipe,
    // { provide: MAT_DATE_LOCALE, useValue: 'es-AR' },
    // { provide: LOCALE_ID, useValue: 'es-AR' },
  ],
})
export class DashboardModule {}
