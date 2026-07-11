import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError, map } from 'rxjs';
import { User } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private apiUrl = 'http://localhost:5000/api/auth';
  
  currentUser = signal<User | null>(null);
  isAuthenticated = signal<boolean>(false);

  constructor() {
    this.checkAuth();
  }

  private checkAuth() {
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = this.getToken();
      if (token) {
        this.isAuthenticated.set(true);
        this.loadCurrentUser().subscribe({
          error: () => this.logout()
        });
      }
    }
  }

  getToken(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem('zenith_token');
    }
    return null;
  }

  register(name: string, email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, { name, email, password }).pipe(
      tap(res => this.handleAuthSuccess(res))
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => this.handleAuthSuccess(res))
    );
  }

  loadCurrentUser(): Observable<User> {
    return this.http.get<{ success: boolean; user: User }>(`${this.apiUrl}/me`).pipe(
      tap(res => {
        if (res.success) {
          this.currentUser.set(res.user);
          this.isAuthenticated.set(true);
        }
      }),
      map(res => res.user),
      catchError(err => {
        this.logout();
        return throwError(() => err);
      })
    );
  }

  logout() {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('zenith_token');
    }
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  private handleAuthSuccess(res: any) {
    if (res.success && res.token) {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('zenith_token', res.token);
      }
      this.currentUser.set(res.user);
      this.isAuthenticated.set(true);
    }
  }
}
