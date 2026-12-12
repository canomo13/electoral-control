import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  styleUrl: './dashboard-header.scss',
  templateUrl: './dashboard-header.html',
})
export class DashboardHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) subtitle!: string;
  @Input({ required: true }) isDemo!: boolean;
  @Input({ required: true }) election!: string;
  @Input({ required: true }) municipality!: string;

}
