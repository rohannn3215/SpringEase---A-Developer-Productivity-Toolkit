import { Employee } from './employee.model';

export interface ExcelRowValidationError {
  rowNumber: number;
  field: string;
  message: string;
}

export interface ExcelImportRow {
  rowNumber: number;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
  isValid: boolean;
  errors: string[];
}

export interface ExcelImportResult {
  fileName: string;
  fileSize: number;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  importedRows: number;
  failedRows: number;
  rows: ExcelImportRow[];
}
