import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { EcIconComponent } from '../../shared/components/ec-icon/ec-icon';

export type SidebarItem = {
  label: string;
  icon: string;
  route?: string;
  disabled?: boolean;
  badge?: number;
};

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgIf, EcIconComponent, RouterLink, RouterLinkActive],
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  @Input() opened = false;
  @Output() close = new EventEmitter<void>();

  private readonly router = inject(Router);

  readonly groups: Array<{ title: string; items: SidebarItem[] }> = [
    {
      title: 'General',
      items: [{ label: 'Dashboard', icon: 'layout-dashboard', route: '/dashboard' }],
    },
    {
      title: 'Gestión electoral',
      items: [
        { label: 'Procesos electorales', icon: 'calendar-days', route: '/procesos-electorales' },
        { label: 'Territorio', icon: 'map', route: '/territorio' },
        { label: 'Colegios y mesas', icon: 'building-2', route: '/colegios-mesas' },
        { label: 'Constitución', icon: 'clipboard-check', route: '/constitucion' },
        { label: 'Participación', icon: 'chart-no-axes-column-increasing', route: '/participacion' },
        { label: 'Escrutinio y resultados', icon: 'vote', route: '/escrutinio' },
        { label: 'Equipos electorales', icon: 'users', route: '/equipos' },
        { label: 'Incidencias', icon: 'alert-triangle', route: '/incidencias', badge: 6 },
        { label: 'Estadísticas', icon: 'chart-pie', route: '/estadisticas' },
        { label: 'Actas y documentos', icon: 'file-text', route: '/documentacion' },
        { label: 'Informes', icon: 'bar-chart-2', route: '/informes' },
      ],
    },
    {
      title: 'Administración',
      items: [{ label: 'Administración', icon: 'settings', route: '/administracion' }],
    },
  ];

  protected isRouterLinkActive(route: string | undefined): boolean {
    if (!route) return false;
    return this.router.isActive(route, {
      paths: 'exact',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }

  protected onLogout(): void {
    this.close.emit();
  }
}
