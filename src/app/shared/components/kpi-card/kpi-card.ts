import { Component, Input } from '@angular/core';
import { EcIconComponent } from '../../../shared/components/ec-icon/ec-icon';
import { KpiCard } from '../../../core/models/kpi.model';

const ICON_WRAP: Record<string, string> = {
  normal: 'text-bg-primary',
  success: 'text-bg-success',
  info: 'text-bg-info',
  warning: 'text-bg-warning',
  danger: 'text-bg-danger',
};

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [EcIconComponent],
  styleUrl: './kpi-card.scss',
  templateUrl: './kpi-card.html',
})
export class KpiCardComponent {
  @Input({ required: true }) card!: KpiCard;

  protected readonly iconSize = 20;

  protected getIconWrap(): string {
    return ICON_WRAP[this.card.status ?? 'normal'] ?? 'text-bg-primary';
  }
}
