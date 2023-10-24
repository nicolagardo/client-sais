import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PreocupacionalesRoutingModule } from './preocupacionales-routing.module';
import { PreocupacionalesComponent } from './preocupacionales.component';
import { MatGridListModule } from '@angular/material/grid-list';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [PreocupacionalesComponent],
  imports: [
    CommonModule,
    PreocupacionalesRoutingModule,
    MaterialModule,
    MatGridListModule,
    ReactiveFormsModule,
    FormsModule,
  ],
})
export class PreocupacionalesModule {}
