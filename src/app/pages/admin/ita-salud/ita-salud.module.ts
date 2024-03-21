import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';

import { ItaSaludRoutingModule } from './ita-salud-routing.module';
import { ItaSaludComponent } from './ita-salud.component';
import { MaterialModule } from 'src/app/material.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [ItaSaludComponent],
  imports: [
    CommonModule,
    ItaSaludRoutingModule,
    MaterialModule,
    MatTooltipModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [
    // DecimalPipe,
    // { provide: MAT_DATE_LOCALE, useValue: 'es-AR' },
    { provide: LOCALE_ID, useValue: 'es-AR' },
  ],
})
export class ItaSaludModule {}
