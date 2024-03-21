import { Component, Input, OnInit } from '@angular/core';
import { single } from '../../../../shared/data/data-grafico';
import { Color, NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';
import { ItaSaludService } from 'src/app/services/ita-salud.service';
import { DatosCategoria } from '../../dashboard/dashboard.component';

@Component({
  selector: 'app-grafico',
  templateUrl: './grafico.component.html',
  styleUrls: ['./grafico.component.scss'],
})
export class GraficoComponent implements OnInit {
  @Input() single: DatosCategoria[] = [];

  // single: any[] | undefined;
  view: [number, number] = [700, 400]; // Corregido
  // options
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  showLegend = true;
  legendTitle: string = 'Leyenda';
  showXAxisLabel = true;
  xAxisLabel = 'Categorias';
  showYAxisLabel = true;
  yAxisLabel = 'Valor $';

  colorScheme: Color = {
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA'],
    group: ScaleType.Time,
    name: '',
    selectable: false,
  };

  constructor() {
    Object.assign(this, { single });
  }

  onSelect(event: any) {
    console.log(event);
  }

  ngOnInit(): void {}
}
