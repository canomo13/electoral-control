import { Component, Input } from '@angular/core';
import { NgSwitch, NgSwitchCase } from '@angular/common';
import {
  LucideAlertOctagon,
  LucideAlertTriangle,
  LucideBarChart2,
  LucideBell,
  LucideBuilding2,
  LucideCalendarDays,
    LucideChartNoAxesColumnIncreasing,
  LucideChartPie,
  LucideCheckCircle2,
  LucideClock,
  LucideClipboardCheck,
  LucideFileText,
  LucideGrid,
  LucideInfo,
  LucideLoader2,
  LucideLogOut,
  LucideMap,
  LucideMenu,
  LucideSearch,
  LucideSettings,
  LucideShieldCheck,
  LucideUsers,
  LucideVote,
  LucideWifi,
} from '@lucide/angular';



@Component({
  selector: 'ec-icon',
  standalone: true,
  imports: [
    NgSwitch,
    NgSwitchCase,
    LucideAlertOctagon,
    LucideAlertTriangle,
    LucideBarChart2,
    LucideBell,
    LucideBuilding2,
    LucideCalendarDays,
    LucideChartNoAxesColumnIncreasing,
    LucideChartPie,
    LucideCheckCircle2,
    LucideClock,
    LucideClipboardCheck,
    LucideFileText,
    LucideGrid,
    LucideInfo,
    LucideLoader2,
    LucideLogOut,
    LucideMap,
    LucideMenu,
    LucideSearch,
    LucideSettings,
    LucideShieldCheck,
    LucideUsers,
    LucideVote,
    LucideWifi,
  ],
  template: `
    <ng-container [ngSwitch]="name">
      <svg *ngSwitchCase="'alert-octagon'" lucideAlertOctagon [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'alert-triangle'" lucideAlertTriangle [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'bar-chart-2'" lucideBarChart2 [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'bell'" lucideBell [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'building-2'" lucideBuilding2 [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'calendar-days'" lucideCalendarDays [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'chart-no-axes-column-increasing'" lucideChartNoAxesColumnIncreasing [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'chart-pie'" lucideChartPie [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'check-circle-2'" lucideCheckCircle2 [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'clock'" lucideClock [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'clipboard-check'" lucideClipboardCheck [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'file-text'" lucideFileText [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'grid'" lucideGrid [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'info'" lucideInfo [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'loader'" lucideLoader2 [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'log-out'" lucideLogOut [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'map'" lucideMap [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'menu'" lucideMenu [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'search'" lucideSearch [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'settings'" lucideSettings [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'shield-check'" lucideShieldCheck [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'users'" lucideUsers [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'vote'" lucideVote [size]="size" [color]="color"></svg>
      <svg *ngSwitchCase="'wifi'" lucideWifi [size]="size" [color]="color"></svg>
    </ng-container>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      svg {
        display: block;
      }
    `,
  ],
})
export class EcIconComponent {
  @Input({ required: true }) name!: string;
  @Input() size: number | string = 20;
  @Input() color?: string;
}
