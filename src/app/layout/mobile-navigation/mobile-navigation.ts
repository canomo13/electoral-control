import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { EcIconComponent } from '../../shared/components/ec-icon/ec-icon';

export type MobileNavItem = {
  label: string;
  icon: string;
  route: string;
};

@Component({
  selector: 'app-mobile-navigation',
  standalone: true,
  imports: [NgIf, EcIconComponent, RouterLink, RouterLinkActive],
  styleUrl: './mobile-navigation.scss',
  templateUrl: './mobile-navigation.html',
})
export class MobileNavigation {
  private readonly router = inject(Router);


  readonly items: MobileNavItem[] = [
    { label: 'Dashboard', icon: 'layout-dashboard', route: '/dashboard' },
    { label: 'Incidencias', icon: 'alert-triangle', route: '#' },
  ];

  protected isActive(route: string): boolean {
    return this.router.isActive(route, {
      paths: 'exact',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }
}
