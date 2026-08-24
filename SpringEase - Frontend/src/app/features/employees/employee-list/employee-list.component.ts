import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Employee } from '../../../core/models/employee.model';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterModule, 
    PageHeaderComponent, 
    LoadingSpinnerComponent, 
    EmptyStateComponent, 
    ConfirmDialogComponent
  ],
  template: `
    <app-page-header 
      title="Employee Management" 
      subtitle="SpringEase Demonstration Application – Full CRUD operations" 
      breadcrumb="Employees">
      <button class="btn btn-primary rounded-pill px-4 shadow-sm fw-semibold" (click)="navigateToAdd()">
        <i class="bi bi-plus-lg me-2"></i> Add Employee
      </button>
    </app-page-header>

    <!-- Filters & Search Toolbar -->
    <div class="card border-0 shadow-sm rounded-4 bg-white p-3 mb-4">
      <div class="row g-3 align-items-center">
        <!-- Search Input -->
        <div class="col-12 col-md-6 col-lg-5">
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0 text-muted">
              <i class="bi bi-search"></i>
            </span>
            <input 
              type="text" 
              class="form-control bg-light border-start-0" 
              placeholder="Search by name, email, ID or phone..." 
              [(ngModel)]="searchQuery" 
              (ngModelChange)="onFilterChange()">
            <button *ngIf="searchQuery" class="btn btn-light border-start-0" (click)="searchQuery = ''; onFilterChange()">
              <i class="bi bi-x"></i>
            </button>
          </div>
        </div>

        <!-- Department Filter -->
        <div class="col-12 col-sm-6 col-md-4 col-lg-3">
          <select class="form-select bg-light" [(ngModel)]="selectedDepartment" (change)="onFilterChange()">
            <option value="ALL">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>
        </div>

        <!-- Total Count Badge -->
        <div class="col-12 col-sm-6 col-md-2 col-lg-4 text-sm-end text-muted fs-7">
          Showing <span class="fw-bold text-dark">{{ filteredEmployees.length }}</span> employees
        </div>
      </div>
    </div>

    <!-- Data Table Container -->
    <div class="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
      <app-loading-spinner *ngIf="loading" message="Fetching employee records..."></app-loading-spinner>

      <div *ngIf="!loading && pagedEmployees.length > 0" class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light fs-7 text-uppercase tracking-wider">
            <tr>
              <th scope="col" class="ps-4">ID</th>
              <th scope="col">Employee Name</th>
              <th scope="col">Email</th>
              <th scope="col">Phone</th>
              <th scope="col">Department</th>
              <th scope="col" class="text-end">Salary</th>
              <th scope="col" class="text-center pe-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of pagedEmployees" class="align-middle">
              <td class="ps-4 fw-mono text-primary fw-bold fs-7">{{ emp.employeeId }}</td>
              <td>
                <div class="d-flex align-items-center">
                  <div class="rounded-circle bg-primary-subtle text-primary fw-bold d-flex align-items-center justify-content-center me-2" style="width: 35px; height: 35px;">
                    {{ emp.name.charAt(0) }}
                  </div>
                  <span class="fw-semibold text-dark fs-7">{{ emp.name }}</span>
                </div>
              </td>
              <td class="text-muted fs-7">{{ emp.email }}</td>
              <td class="text-muted fs-7 font-monospace">{{ emp.phone }}</td>
              <td>
                <span class="badge" [ngClass]="getDepartmentBadge(emp.department)">{{ emp.department }}</span>
              </td>
              <td class="text-end fw-bold text-dark fs-7">₹{{ emp.salary | number }}</td>
              <td class="text-center pe-4">
                <div class="btn-group btn-group-sm shadow-xs rounded-pill" role="group">
                  <button type="button" class="btn btn-outline-secondary px-2" (click)="viewEmployee(emp.id!)" title="View Details">
                    <i class="bi bi-eye-fill"></i>
                  </button>
                  <button type="button" class="btn btn-outline-primary px-2" (click)="editEmployee(emp.id!)" title="Edit Employee">
                    <i class="bi bi-pencil-fill"></i>
                  </button>
                  <button type="button" class="btn btn-outline-danger px-2" (click)="confirmDelete(emp)" title="Delete Employee">
                    <i class="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div *ngIf="!loading && pagedEmployees.length > 0" class="card-footer bg-white border-top-0 d-flex flex-column flex-sm-row align-items-center justify-content-between py-3 px-4">
        <small class="text-muted mb-2 mb-sm-0">
          Page {{ currentPage }} of {{ totalPages }} (Total {{ filteredEmployees.length }} items)
        </small>
        <nav aria-label="Page navigation">
          <ul class="pagination pagination-sm mb-0">
            <li class="page-item" [class.disabled]="currentPage === 1">
              <button class="page-item-link btn btn-sm btn-light border me-1 rounded-2" (click)="setPage(currentPage - 1)">Previous</button>
            </li>
            <li *ngFor="let page of pages" class="page-item">
              <button class="page-item-link btn btn-sm me-1 rounded-2" [ngClass]="page === currentPage ? 'btn-primary' : 'btn-light border'" (click)="setPage(page)">
                {{ page }}
              </button>
            </li>
            <li class="page-item" [class.disabled]="currentPage === totalPages">
              <button class="page-item-link btn btn-sm btn-light border rounded-2" (click)="setPage(currentPage + 1)">Next</button>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Empty State -->
      <app-empty-state 
        *ngIf="!loading && pagedEmployees.length === 0"
        title="No employees found"
        message="No employee matching your search query or department filter was found."
        actionLabel="Reset Search"
        actionIcon="bi-arrow-counterclockwise"
        (actionClicked)="resetFilters()">
      </app-empty-state>
    </div>

    <!-- Confirm Delete Modal -->
    <app-confirm-dialog
      [isOpen]="showDeleteModal"
      title="Delete Employee"
      [message]="'Are you sure you want to delete ' + (selectedEmployeeToDelete?.name || 'this employee') + '? This action cannot be undone.'"
      confirmText="Delete Employee"
      cancelText="Cancel"
      [loading]="deleteLoading"
      (confirmed)="onDeleteConfirmed()"
      (cancelled)="showDeleteModal = false">
    </app-confirm-dialog>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; }
    .tracking-wider { letter-spacing: 0.5px; }
  `]
})
export class EmployeeListComponent implements OnInit {
  private employeeService = inject(EmployeeService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  pagedEmployees: Employee[] = [];

  searchQuery = '';
  selectedDepartment = 'ALL';
  loading = false;

  // Pagination
  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  pages: number[] = [];

  // Delete Dialog state
  showDeleteModal = false;
  selectedEmployeeToDelete: Employee | null = null;
  deleteLoading = false;

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getEmployees().subscribe({
      next: (res) => {
        this.employees = res.data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.notificationService.error('Error', 'Failed to load employees');
      }
    });
  }

  onFilterChange(): void {
    this.currentPage = 1;
    this.applyFilter();
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedDepartment = 'ALL';
    this.currentPage = 1;
    this.applyFilter();
  }

  applyFilter(): void {
    let list = [...this.employees];

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(e => 
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.employeeId.toLowerCase().includes(q) ||
        e.phone.includes(q)
      );
    }

    if (this.selectedDepartment !== 'ALL') {
      list = list.filter(e => e.department === this.selectedDepartment);
    }

    this.filteredEmployees = list;
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.pageSize) || 1;
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);

    this.setPage(this.currentPage);
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    const startIndex = (page - 1) * this.pageSize;
    this.pagedEmployees = this.filteredEmployees.slice(startIndex, startIndex + this.pageSize);
  }

  navigateToAdd(): void {
    this.router.navigate(['/employees/add']);
  }

  viewEmployee(id: number): void {
    this.router.navigate(['/employees', id]);
  }

  editEmployee(id: number): void {
    this.router.navigate(['/employees', id, 'edit']);
  }

  confirmDelete(emp: Employee): void {
    this.selectedEmployeeToDelete = emp;
    this.showDeleteModal = true;
  }

  onDeleteConfirmed(): void {
    if (!this.selectedEmployeeToDelete?.id) return;

    this.deleteLoading = true;
    this.employeeService.deleteEmployee(this.selectedEmployeeToDelete.id).subscribe({
      next: () => {
        this.deleteLoading = false;
        this.showDeleteModal = false;
        this.notificationService.success(
          'Deleted!', 
          `Employee ${this.selectedEmployeeToDelete?.name} removed successfully.`
        );
        this.selectedEmployeeToDelete = null;
        this.loadEmployees();
      },
      error: () => {
        this.deleteLoading = false;
        this.notificationService.error('Error', 'Could not delete employee');
      }
    });
  }

  getDepartmentBadge(dept: string): string {
    switch (dept) {
      case 'IT': return 'bg-primary-subtle text-primary border border-primary-subtle';
      case 'HR': return 'bg-success-subtle text-success border border-success-subtle';
      case 'Finance': return 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
      case 'Marketing': return 'bg-danger-subtle text-danger border border-danger-subtle';
      case 'Sales': return 'bg-info-subtle text-info border border-info-subtle';
      default: return 'bg-secondary-subtle text-secondary';
    }
  }
}
