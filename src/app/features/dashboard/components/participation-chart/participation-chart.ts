import { Component, inject } from '@angular/core';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';

@Component({
  selector: 'app-participation-chart',
  standalone: true,
  imports: [],
  styleUrl: './participation-chart.scss',
  templateUrl: './participation-chart.html',
})
export class ParticipationChartComponent {
  readonly dashboardData = inject(DashboardDataService);
  readonly series = this.dashboardData.getParticipationSeries();

  private readonly width = 600;
  private readonly height = 210;
  private readonly x0 = 65;
  private readonly x1 = 560;
  private readonly y0 = 155; // 0%
  private readonly y1 = 20; // 75%

  protected x(index: number): number {
    return this.x0 + ((this.x1 - this.x0) * index) / (this.series.labels.length - 1);
  }

  protected y(value: number): number {
    return this.y0 - (value / 75) * (this.y0 - this.y1);
  }

  protected points(values: number[]): string {
    return values
      .map((v, i) => `${this.x(i)},${this.y(v)}`)
      .join(' ');
  }

  protected readonly demoNote = this.dashboardData.getDemoLabel();
}
