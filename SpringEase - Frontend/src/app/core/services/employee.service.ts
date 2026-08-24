import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Employee, EmployeeFilter } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private initialEmployees: Employee[] = [
    {
      id: 1,
      employeeId: 'EMP-1001',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@springease.io',
      phone: '9876543210',
      department: 'IT',
      salary: 85000,
      createdAt: '2026-01-15'
    },
    {
      id: 2,
      employeeId: 'EMP-1002',
      name: 'Priya Patel',
      email: 'priya.patel@springease.io',
      phone: '9812345678',
      department: 'HR',
      salary: 68000,
      createdAt: '2026-02-01'
    },
    {
      id: 3,
      employeeId: 'EMP-1003',
      name: 'Amit Vikram',
      email: 'amit.vikram@springease.io',
      phone: '9765432109',
      department: 'Finance',
      salary: 92000,
      createdAt: '2026-02-10'
    },
    {
      id: 4,
      employeeId: 'EMP-1004',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@springease.io',
      phone: '9654321098',
      department: 'Marketing',
      salary: 74000,
      createdAt: '2026-03-05'
    },
    {
      id: 5,
      employeeId: 'EMP-1005',
      name: 'Karan Malhotra',
      email: 'karan.m@springease.io',
      phone: '9543210987',
      department: 'Sales',
      salary: 71000,
      createdAt: '2026-03-20'
    },
    {
      id: 6,
      employeeId: 'EMP-1006',
      name: 'Ananya Gupta',
      email: 'ananya.g@springease.io',
      phone: '9432109876',
      department: 'IT',
      salary: 95000,
      createdAt: '2026-04-12'
    },
    {
      id: 7,
      employeeId: 'EMP-1007',
      name: 'Vikramaditya Roy',
      email: 'vikram.roy@springease.io',
      phone: '9321098765',
      department: 'Finance',
      salary: 88000,
      createdAt: '2026-05-18'
    },
    {
      id: 8,
      employeeId: 'EMP-1008',
      name: 'Neha Joshi',
      email: 'neha.joshi@springease.io',
      phone: '9210987654',
      department: 'Marketing',
      salary: 66000,
      createdAt: '2026-06-02'
    }
  ];

  private employeesSubject = new BehaviorSubject<Employee[]>(this.initialEmployees);

  constructor(private http: HttpClient) {}

  /**
   * GET /api/employees
   */
  getEmployees(filter?: EmployeeFilter): Observable<ApiResponse<Employee[]>> {
    if (!environment.useMockData) {
      let params = new HttpParams();
      if (filter?.searchQuery) params = params.set('search', filter.searchQuery);
      if (filter?.department) params = params.set('department', filter.department);
      return this.http.get<ApiResponse<Employee[]>>(`${environment.apiBaseUrl}/employees`, { params });
    }

    return of(null).pipe(
      delay(400),
      map(() => {
        let list = [...this.employeesSubject.value];

        if (filter?.searchQuery) {
          const query = filter.searchQuery.toLowerCase().trim();
          list = list.filter(e => 
            e.name.toLowerCase().includes(query) ||
            e.email.toLowerCase().includes(query) ||
            e.employeeId.toLowerCase().includes(query) ||
            e.phone.includes(query)
          );
        }

        if (filter?.department && filter.department !== 'ALL') {
          list = list.filter(e => e.department === filter.department);
        }

        return {
          success: true,
          message: 'Employees fetched successfully',
          data: list,
          timestamp: new Date().toISOString(),
          status: 200
        };
      })
    );
  }

  /**
   * GET /api/employees/{id}
   */
  getEmployeeById(id: number): Observable<ApiResponse<Employee>> {
    if (!environment.useMockData) {
      return this.http.get<ApiResponse<Employee>>(`${environment.apiBaseUrl}/employees/${id}`);
    }

    return of(null).pipe(
      delay(300),
      map(() => {
        const emp = this.employeesSubject.value.find(e => e.id === id);
        if (!emp) {
          throw { status: 404, message: `Employee with ID ${id} not found` };
        }

        return {
          success: true,
          message: 'Employee retrieved successfully',
          data: emp,
          timestamp: new Date().toISOString(),
          status: 200
        };
      })
    );
  }

  /**
   * POST /api/employees
   */
  createEmployee(employee: Omit<Employee, 'id'>): Observable<ApiResponse<Employee>> {
    if (!environment.useMockData) {
      return this.http.post<ApiResponse<Employee>>(`${environment.apiBaseUrl}/employees`, employee);
    }

    return of(null).pipe(
      delay(500),
      map(() => {
        const current = this.employeesSubject.value;
        const newId = current.length > 0 ? Math.max(...current.map(e => e.id || 0)) + 1 : 1;
        const newEmployee: Employee = {
          ...employee,
          id: newId,
          createdAt: new Date().toISOString().split('T')[0]
        };

        this.employeesSubject.next([newEmployee, ...current]);

        return {
          success: true,
          message: 'Employee created successfully!',
          data: newEmployee,
          timestamp: new Date().toISOString(),
          status: 201
        };
      })
    );
  }

  /**
   * PUT /api/employees/{id}
   */
  updateEmployee(id: number, employee: Partial<Employee>): Observable<ApiResponse<Employee>> {
    if (!environment.useMockData) {
      return this.http.put<ApiResponse<Employee>>(`${environment.apiBaseUrl}/employees/${id}`, employee);
    }

    return of(null).pipe(
      delay(500),
      map(() => {
        const current = this.employeesSubject.value;
        const index = current.findIndex(e => e.id === id);
        if (index === -1) {
          throw { status: 404, message: `Employee with ID ${id} not found` };
        }

        const updated: Employee = {
          ...current[index],
          ...employee
        };

        current[index] = updated;
        this.employeesSubject.next([...current]);

        return {
          success: true,
          message: 'Employee updated successfully!',
          data: updated,
          timestamp: new Date().toISOString(),
          status: 200
        };
      })
    );
  }

  /**
   * DELETE /api/employees/{id}
   */
  deleteEmployee(id: number): Observable<ApiResponse<void>> {
    if (!environment.useMockData) {
      return this.http.delete<ApiResponse<void>>(`${environment.apiBaseUrl}/employees/${id}`);
    }

    return of(null).pipe(
      delay(400),
      map(() => {
        const current = this.employeesSubject.value;
        const filtered = current.filter(e => e.id !== id);
        this.employeesSubject.next(filtered);

        return {
          success: true,
          message: 'Employee deleted successfully',
          data: undefined as any,
          timestamp: new Date().toISOString(),
          status: 200
        };
      })
    );
  }
}
