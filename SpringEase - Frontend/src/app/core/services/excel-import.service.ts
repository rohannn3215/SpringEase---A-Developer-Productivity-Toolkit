import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { ExcelImportResult, ExcelImportRow } from '../models/excel.model';

@Injectable({
  providedIn: 'root'
})
export class ExcelImportService {
  constructor(private http: HttpClient) {}

  /**
   * Parse / Validate selected file locally before calling backend
   */
  parseFile(file: File): Observable<ExcelImportResult> {
    return of(null).pipe(
      delay(600),
      map(() => {
        // Generate realistic mock data extracted from the Excel file
        const mockRows: ExcelImportRow[] = [
          { rowNumber: 1, employeeId: 'EMP-2001', name: 'Manish Verma', email: 'manish.v@springease.io', phone: '9887766554', department: 'IT', salary: 88000, isValid: true, errors: [] },
          { rowNumber: 2, employeeId: 'EMP-2002', name: 'Divya Sharma', email: 'divya.s@springease.io', phone: '9776655443', department: 'HR', salary: 65000, isValid: true, errors: [] },
          { rowNumber: 3, employeeId: 'EMP-2003', name: 'Rohan Deshmukh', email: 'rohan.d@springease.io', phone: '9665544332', department: 'Finance', salary: 91000, isValid: true, errors: [] },
          { rowNumber: 4, employeeId: 'EMP-2004', name: 'Kavita Sundaram', email: 'invalid-email-address', phone: '9554433221', department: 'Marketing', salary: 72000, isValid: false, errors: ['Invalid email format'] },
          { rowNumber: 5, employeeId: 'EMP-2005', name: 'Arjun Kapoor', email: 'arjun.k@springease.io', phone: '9443322110', department: 'Sales', salary: 69000, isValid: true, errors: [] },
          { rowNumber: 6, employeeId: 'EMP-2006', name: 'Pooja Hegde', email: 'pooja.h@springease.io', phone: '9332211009', department: 'IT', salary: 98000, isValid: true, errors: [] },
          { rowNumber: 7, employeeId: 'EMP-2007', name: 'Siddharth Mehra', email: 'sid.m@springease.io', phone: '9221100998', department: 'Finance', salary: 84000, isValid: true, errors: [] },
          { rowNumber: 8, employeeId: 'EMP-2008', name: 'Tanya Singh', email: 'tanya.s@springease.io', phone: '', department: 'HR', salary: 61000, isValid: false, errors: ['Phone number is required'] },
          { rowNumber: 9, employeeId: 'EMP-2009', name: 'Varun Dhawan', email: 'varun.d@springease.io', phone: '9001122334', department: 'Sales', salary: 76000, isValid: true, errors: [] },
          { rowNumber: 10, employeeId: 'EMP-2010', name: 'Nisha Chopra', email: 'nisha.c@springease.io', phone: '9112233445', department: 'Marketing', salary: 70000, isValid: true, errors: [] }
        ];

        const validCount = mockRows.filter(r => r.isValid).length;
        const invalidCount = mockRows.filter(r => !r.isValid).length;

        return {
          fileName: file.name,
          fileSize: file.size,
          totalRows: mockRows.length,
          validRows: validCount,
          invalidRows: invalidCount,
          importedRows: 0,
          failedRows: 0,
          rows: mockRows
        };
      })
    );
  }

  /**
   * POST /api/excel/import using multipart/form-data
   */
  importExcel(file: File): Observable<ApiResponse<ExcelImportResult>> {
    if (!environment.useMockData) {
      const formData = new FormData();
      formData.append('file', file);
      return this.http.post<ApiResponse<ExcelImportResult>>(`${environment.apiBaseUrl}/excel/import`, formData);
    }

    return of(null).pipe(
      delay(900),
      map(() => {
        const mockRows: ExcelImportRow[] = [
          { rowNumber: 1, employeeId: 'EMP-2001', name: 'Manish Verma', email: 'manish.v@springease.io', phone: '9887766554', department: 'IT', salary: 88000, isValid: true, errors: [] },
          { rowNumber: 2, employeeId: 'EMP-2002', name: 'Divya Sharma', email: 'divya.s@springease.io', phone: '9776655443', department: 'HR', salary: 65000, isValid: true, errors: [] },
          { rowNumber: 3, employeeId: 'EMP-2003', name: 'Rohan Deshmukh', email: 'rohan.d@springease.io', phone: '9665544332', department: 'Finance', salary: 91000, isValid: true, errors: [] },
          { rowNumber: 4, employeeId: 'EMP-2004', name: 'Kavita Sundaram', email: 'invalid-email-address', phone: '9554433221', department: 'Marketing', salary: 72000, isValid: false, errors: ['Invalid email format'] },
          { rowNumber: 5, employeeId: 'EMP-2005', name: 'Arjun Kapoor', email: 'arjun.k@springease.io', phone: '9443322110', department: 'Sales', salary: 69000, isValid: true, errors: [] },
          { rowNumber: 6, employeeId: 'EMP-2006', name: 'Pooja Hegde', email: 'pooja.h@springease.io', phone: '9332211009', department: 'IT', salary: 98000, isValid: true, errors: [] },
          { rowNumber: 7, employeeId: 'EMP-2007', name: 'Siddharth Mehra', email: 'sid.m@springease.io', phone: '9221100998', department: 'Finance', salary: 84000, isValid: true, errors: [] },
          { rowNumber: 8, employeeId: 'EMP-2008', name: 'Tanya Singh', email: 'tanya.s@springease.io', phone: '', department: 'HR', salary: 61000, isValid: false, errors: ['Phone number is required'] },
          { rowNumber: 9, employeeId: 'EMP-2009', name: 'Varun Dhawan', email: 'varun.d@springease.io', phone: '9001122334', department: 'Sales', salary: 76000, isValid: true, errors: [] },
          { rowNumber: 10, employeeId: 'EMP-2010', name: 'Nisha Chopra', email: 'nisha.c@springease.io', phone: '9112233445', department: 'Marketing', salary: 70000, isValid: true, errors: [] }
        ];

        const validCount = mockRows.filter(r => r.isValid).length;
        const invalidCount = mockRows.filter(r => !r.isValid).length;

        const result: ExcelImportResult = {
          fileName: file.name,
          fileSize: file.size,
          totalRows: 10,
          validRows: validCount,
          invalidRows: invalidCount,
          importedRows: validCount,
          failedRows: invalidCount,
          rows: mockRows
        };

        return {
          success: true,
          message: `Successfully processed Excel file! ${validCount} records imported, ${invalidCount} skipped.`,
          data: result,
          timestamp: new Date().toISOString(),
          status: 200
        };
      })
    );
  }
}
