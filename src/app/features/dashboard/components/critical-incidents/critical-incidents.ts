import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EcIconComponent } from '../../../../shared/components/ec-icon/ec-icon';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-critical-incidents',
  standalone: true,
  imports: [RouterLink, EcIconComponent, StatusBadgeComponent],
  styleUrl: './critical-incidents.scss',
  templateUrl: './critical-incidents.html',
})
export class CriticalIncidentsComponent {
  readonly dashboardData = inject(DashboardDataService);
  readonly incidents = this.dashboardData.getIncidents();

  protected badgeFor = (priority: string) =>
    this.dashboardData.badgeForPriority(priority as any);
  protected labelForStatus = (status: string) =>
    this.dashboardData.labelForStatus(status as any);
}
