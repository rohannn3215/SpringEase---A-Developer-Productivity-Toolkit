import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ToastContainerComponent } from '../../shared/components/toast-container/toast-container.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    NavbarComponent, 
    SidebarComponent, 
    ToastContainerComponent
  ],
  template: `
    <div class="app-layout d-flex flex-column min-vh-100 bg-body-tertiary">
      <!-- Navbar -->
      <app-navbar (toggleSidebar)="toggleMobileSidebar()"></app-navbar>

      <div class="d-flex flex-grow-1 position-relative">
        <!-- Sidebar -->
        <app-sidebar [isOpen]="isSidebarOpen" (closeSidebar)="isSidebarOpen = false"></app-sidebar>

        <!-- Overlay backdrop for mobile -->
        <div 
          *ngIf="isSidebarOpen" 
          class="sidebar-backdrop d-lg-none" 
          (click)="isSidebarOpen = false">
        </div>

        <!-- Main Content Viewport -->
        <main class="flex-grow-1 p-3 p-md-4 overflow-x-hidden">
          <div class="container-fluid max-mw-1400">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>

      <!-- Toast Container Notifications -->
      <app-toast-container></app-toast-container>
    </div>
  `,
  styles: [`
    .sidebar-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background-color: rgba(15, 23, 42, 0.5);
      backdrop-filter: blur(2px);
      z-index: 1080;
    }
    .max-mw-1400 {
      max-width: 1400px;
    }
  `]
})
export class MainLayoutComponent {
  isSidebarOpen = false;

  toggleMobileSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
