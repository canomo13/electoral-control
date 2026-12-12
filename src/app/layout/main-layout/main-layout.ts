import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { MobileNavigation } from '../mobile-navigation/mobile-navigation';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Sidebar, Header, MobileNavigation],
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  protected readonly sidebarOpen = signal(false);
  protected readonly title = 'Electoral Control';

  protected toggleSidebar(): void {
    this.sidebarOpen.update((value) => !value);
  }
}
