import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-status-badge',
  standalone: true,
  styleUrl: './status-badge.scss',
  templateUrl: './status-badge.html',
})
export class StatusBadgeComponent {
  @Input({ required: true }) variant: string = 'slate';
  @Input({ required: true }) label!: string;
}
