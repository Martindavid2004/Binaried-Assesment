import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';
import { TaskStats } from '../../models/task.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private taskService = inject(TaskService);
  authService = inject(AuthService);

  stats = signal<TaskStats | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.taskService.getStatsSummary().subscribe({
      next: (data) => {
        this.stats.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Failed to load dashboard metrics.');
        this.isLoading.set(false);
      }
    });
  }

  getPriorityPercent(count: number): number {
    const total = this.stats()?.totalTasks || 0;
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }

  getStatusPercent(count: number): number {
    const total = this.stats()?.totalTasks || 0;
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }
}
