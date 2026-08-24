import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map, tap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { LoginRequest, LoginResponseData, RegisterRequest, User } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'springease_auth_token';
  private readonly USER_KEY = 'springease_user';

  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  public isAuthenticated(): boolean {
    return !!this.getToken() && !!this.currentUserValue;
  }

  /**
   * Login method prepared for POST /api/auth/login
   */
  login(request: LoginRequest): Observable<ApiResponse<LoginResponseData>> {
    if (!environment.useMockData) {
      return this.http.post<ApiResponse<LoginResponseData>>(`${environment.apiBaseUrl}/auth/login`, request).pipe(
        tap(response => {
          if (response.success && response.data) {
            this.setSession(response.data.token, response.data.user);
          }
        })
      );
    }

    // Mock Login Response
    return of(null).pipe(
      delay(600),
      map(() => {
        // Simple mock authentication check
        if (request.email === 'admin@springease.com' && request.password === 'Admin@123') {
          const user: User = {
            id: 1,
            name: 'Admin Developer',
            email: 'admin@springease.com',
            role: 'Lead Architect',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256'
          };
          const token = 'mock-jwt-token-springease-sec-2026-xyz987';

          this.setSession(token, user);

          const response: ApiResponse<LoginResponseData> = {
            success: true,
            message: 'Login successful! Welcome to SpringEase Toolkit.',
            data: { token, user },
            timestamp: new Date().toISOString(),
            status: 200
          };
          return response;
        } else if (request.email && request.password) {
          // Allow any valid credentials for testing, defaulting to a demo user
          const user: User = {
            id: Math.floor(Math.random() * 1000) + 10,
            name: request.email.split('@')[0].toUpperCase(),
            email: request.email,
            role: 'Developer User'
          };
          const token = `mock-jwt-token-${Date.now()}`;
          this.setSession(token, user);

          return {
            success: true,
            message: 'Login successful!',
            data: { token, user },
            timestamp: new Date().toISOString(),
            status: 200
          };
        } else {
          throw {
            status: 401,
            message: 'Invalid email or password'
          };
        }
      })
    );
  }

  /**
   * Register method prepared for POST /api/auth/register
   */
  register(request: RegisterRequest): Observable<ApiResponse<User>> {
    if (!environment.useMockData) {
      return this.http.post<ApiResponse<User>>(`${environment.apiBaseUrl}/auth/register`, request);
    }

    // Mock Register Response
    return of(null).pipe(
      delay(700),
      map(() => {
        const newUser: User = {
          id: Math.floor(Math.random() * 1000) + 100,
          name: request.name,
          email: request.email,
          role: 'Developer'
        };

        const response: ApiResponse<User> = {
          success: true,
          message: 'Registration successful! You can now login.',
          data: newUser,
          timestamp: new Date().toISOString(),
          status: 201
        };
        return response;
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
  }

  private setSession(token: string, user: User): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private getStoredUser(): User | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    if (userJson) {
      try {
        return JSON.parse(userJson);
      } catch {
        return null;
      }
    }
    return null;
  }
}
