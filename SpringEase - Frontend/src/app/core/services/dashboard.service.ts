import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { ActivityLog, DashboardStats } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(private http: HttpClient) {}

  /**
   * GET /api/dashboard/stats
   */
  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    if (!environment.useMockData) {
      return this.http.get<ApiResponse<DashboardStats>>(`${environment.apiBaseUrl}/dashboard/stats`);
    }

    return of(null).pipe(
      delay(300),
      map(() => ({
        success: true,
        message: 'Dashboard stats retrieved',
        data: {
          totalEmployees: 24,
          importedRecords: 142,
          generatedReports: 38,
          successfulApiRequests: 1250
        },
        timestamp: new Date().toISOString(),
        status: 200
      }))
    );
  }

  /**
   * GET /api/dashboard/activities
   */
  getRecentActivities(): Observable<ApiResponse<ActivityLog[]>> {
    if (!environment.useMockData) {
      return this.http.get<ApiResponse<ActivityLog[]>>(`${environment.apiBaseUrl}/dashboard/activities`);
    }

    return of(null).pipe(
      delay(400),
      map(() => ({
        success: true,
        message: 'Recent activity log fetched',
        data: [
          {
            id: 'act-101',
            action: 'User Registered (Admin Developer)',
            type: 'auth',
            timestamp: '5 mins ago',
            status: 'success',
            user: 'admin@springease.com'
          },
          {
            id: 'act-102',
            action: 'Employee Imported (8 records from employees_q3.xlsx)',
            type: 'import',
            timestamp: '25 mins ago',
            status: 'success',
            user: 'admin@springease.com'
          },
          {
            id: 'act-103',
            action: 'PDF Generated (Employee Summary Certificate)',
            type: 'pdf',
            timestamp: '1 hour ago',
            status: 'info',
            user: 'admin@springease.com'
          },
          {
            id: 'act-104',
            action: 'Validation Completed (DTO Constraint starter check)',
            type: 'validation',
            timestamp: '3 hours ago',
            status: 'success',
            user: 'admin@springease.com'
          },
          {
            id: 'act-105',
            action: 'Employee Added (Ananya Gupta - IT Dept)',
            type: 'employee',
            timestamp: '5 hours ago',
            status: 'success',
            user: 'admin@springease.com'
          }
        ],
        timestamp: new Date().toISOString(),
        status: 200
      }))
    );
  }
}
