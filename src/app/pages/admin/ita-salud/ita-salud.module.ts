import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ItaSaludRoutingModule } from './ita-salud-routing.module';
import { ItaSaludComponent } from './ita-salud.component';
import { MaterialModule } from 'src/app/material.module';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [ItaSaludComponent],
  imports: [
    CommonModule,
    ItaSaludRoutingModule,
    MaterialModule,
    MatTooltipModule,
    FormsModule,
  ],
})
export class ItaSaludModule {}
