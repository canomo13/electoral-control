import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-provisional-results',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  styleUrl: './provisional-results.scss',
  templateUrl: './provisional-results.html',
})
export class ProvisionalResultsComponent {
  readonly dashboardData = inject(DashboardDataService);
  readonly escrutinio = this.dashboardData.getEscrutinio();

  protected readonly demoNote = this.dashboardData.getDemoLabel();
}
