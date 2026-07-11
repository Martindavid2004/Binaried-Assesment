import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Task, TaskStats } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/tasks';

  getTasks(filters?: { status?: string; priority?: string; search?: string }): Observable<Task[]> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.status) params = params.set('status', filters.status);
      if (filters.priority) params = params.set('priority', filters.priority);
      if (filters.search) params = params.set('search', filters.search);
    }

    return this.http.get<{ success: boolean; tasks: Task[] }>(this.apiUrl, { params }).pipe(
      map(res => res.tasks)
    );
  }

  getTask(id: string): Observable<Task> {
    return this.http.get<{ success: boolean; task: Task }>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.task)
    );
  }

  createTask(taskData: Partial<Task>): Observable<Task> {
    return this.http.post<{ success: boolean; task: Task }>(this.apiUrl, taskData).pipe(
      map(res => res.task)
    );
  }

  updateTask(id: string, taskData: Partial<Task>): Observable<Task> {
    return this.http.put<{ success: boolean; task: Task }>(`${this.apiUrl}/${id}`, taskData).pipe(
      map(res => res.task)
    );
  }

  deleteTask(id: string): Observable<boolean> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.success)
    );
  }

  getStatsSummary(): Observable<TaskStats> {
    return this.http.get<{ success: boolean; stats: TaskStats }>(`${this.apiUrl}/stats/summary`).pipe(
      map(res => res.stats)
    );
  }
}
