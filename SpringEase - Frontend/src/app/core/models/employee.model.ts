export interface Employee {
  id?: number;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
  createdAt?: string;
}

export interface EmployeeFilter {
  searchQuery?: string;
  department?: string;
  page?: number;
  pageSize?: number;
}
