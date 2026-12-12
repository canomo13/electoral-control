import { Component, inject, output } from '@angular/core';
import { Router } from '@angular/router';
import { EcIconComponent } from '../../shared/components/ec-icon/ec-icon';

export interface Breadcrumb {
  label: string;
  url: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [EcIconComponent],
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  readonly menuToggle = output<void>();

  private readonly router = inject(Router);

      
  readonly online = true;

  readonly userName = 'Carlos Mendoza';
  readonly userRole = 'Coordinador General';
  readonly userInitials = 'CM';

  readonly election = 'Elecciones Generales 29-N 2026';
  readonly municipality = 'Puerto Real';
  readonly notifications = 4;

  protected get breadcrumbs(): Breadcrumb[] {
    const url = this.router.url;
    const segments = url.split('/').filter(Boolean);
    const labels: Record<string, string> = {
      dashboard: 'Dashboard',
    };
    const crumbs: Breadcrumb[] = [];
    let path = '';
    for (const segment of segments) {
      path += `/${segment}`;
      crumbs.push({ label: labels[segment] || segment, url: path });
    }
    return crumbs;
  }

  protected onMenuToggle(): void {
    this.menuToggle.emit();
  }
}
