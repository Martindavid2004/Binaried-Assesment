import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  pageTitle = 'Dashboard';
  todayDate = '';

  constructor() {
    this.updateTodayDate();
    this.updateTitle(this.router.url);

    // Watch routing to update header title dynamically
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateTitle(event.urlAfterRedirects);
    });
  }

  logout() {
    this.authService.logout();
  }

  private updateTodayDate() {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    this.todayDate = new Date().toLocaleDateString('en-US', options);
  }

  private updateTitle(url: string) {
    if (url.includes('board')) {
      this.pageTitle = 'Task Board';
    } else {
      this.pageTitle = 'Analytics Dashboard';
    }
  }
}
