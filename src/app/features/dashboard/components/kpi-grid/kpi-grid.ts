import { Component, Input } from '@angular/core';
import { KpiCard } from '../../../../core/models/kpi.model';
import { KpiCardComponent } from '../../../../shared/components/kpi-card/kpi-card';

@Component({
  selector: 'app-kpi-grid',
  standalone: true,
  imports: [KpiCardComponent],
  styleUrl: './kpi-grid.scss',
  templateUrl: './kpi-grid.html',
})
export class KpiGridComponent {
  @Input({ required: true }) cards: KpiCard[] = [];
}
