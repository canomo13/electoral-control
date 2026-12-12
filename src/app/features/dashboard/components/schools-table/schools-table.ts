import { Component, inject, input } from '@angular/core';
import { EcIconComponent } from '../../../../shared/components/ec-icon/ec-icon';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { SchoolStatus } from '../../../../core/models/school-status.model';

@Component({
  selector: 'app-schools-table',
  standalone: true,
  imports: [EcIconComponent],
  styleUrl: './schools-table.scss',
  templateUrl: './schools-table.html',
})
export class SchoolsTableComponent {
  readonly dashboardData = inject(DashboardDataService);
  readonly schools = input<SchoolStatus[]>([]);


  protected labelForSchoolStatus = (status: string) =>
    this.dashboardData.labelForSchoolStatus(status as any);
}
