export interface ActivityLog {
  id: string;
  action: string;
  type: 'auth' | 'import' | 'pdf' | 'validation' | 'employee';
  timestamp: string;
  status: 'success' | 'warning' | 'error' | 'info';
  user: string;
}

export interface DashboardStats {
  totalEmployees: number;
  importedRecords: number;
  generatedReports: number;
  successfulApiRequests: number;
}
