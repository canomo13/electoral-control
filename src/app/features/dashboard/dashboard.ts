import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EcIconComponent } from '../../shared/components/ec-icon/ec-icon';
import { DashboardDataService } from '../../core/services/dashboard-data.service';
import { KpiCard } from '../../core/models/kpi.model';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge';
import { DashboardHeaderComponent } from './components/dashboard-header/dashboard-header';
import { KpiGridComponent } from './components/kpi-grid/kpi-grid';
import { ParticipationChartComponent } from './components/participation-chart/participation-chart';
import { ProvisionalResultsComponent } from './components/provisional-results/provisional-results';
import { SchoolMapComponent } from './components/school-map/school-map';
import { CriticalIncidentsComponent } from './components/critical-incidents/critical-incidents';
import { SchoolsTableComponent } from './components/schools-table/schools-table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    EcIconComponent,
    KpiCardComponent,
    StatusBadgeComponent,
    DashboardHeaderComponent,
    KpiGridComponent,
    ParticipationChartComponent,
    ProvisionalResultsComponent,
    SchoolMapComponent,
    CriticalIncidentsComponent,
    SchoolsTableComponent,
  ],
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly dashboardData = inject(DashboardDataService);

  readonly isDemo = this.dashboardData.isDemoData();
  readonly activeProcess = this.dashboardData.getActiveProcess();
  readonly kpis: KpiCard[] = this.dashboardData.getKpiCards();
  readonly series = this.dashboardData.getParticipationSeries();
  readonly escrutinio = this.dashboardData.getEscrutinio();
  readonly incidents = this.dashboardData.getIncidents();
  readonly activity = this.dashboardData.getActivity();
  readonly schools = this.dashboardData.getSchoolStatuses();
  readonly updatedAt = '20:14 h';
}
