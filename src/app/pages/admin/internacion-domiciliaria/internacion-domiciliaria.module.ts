import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InternacionDomiciliariaRoutingModule } from './internacion-domiciliaria-routing.module';
import { InternacionDomiciliariaComponent } from './internacion-domiciliaria.component';
import { MaterialModule } from 'src/app/material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    InternacionDomiciliariaComponent
  ],
  imports: [
    CommonModule,
    InternacionDomiciliariaRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,



  ]
})
export class InternacionDomiciliariaModule { }
