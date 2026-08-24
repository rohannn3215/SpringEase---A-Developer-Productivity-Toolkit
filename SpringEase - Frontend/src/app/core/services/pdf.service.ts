import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { PdfRequest, PdfResponse } from '../models/pdf.model';

@Injectable({
  providedIn: 'root'
})
export class PdfService {
  constructor(private http: HttpClient) {}

  /**
   * POST /api/pdf/generate
   */
  generateReport(request: PdfRequest): Observable<ApiResponse<PdfResponse>> {
    if (!environment.useMockData) {
      return this.http.post<ApiResponse<PdfResponse>>(`${environment.apiBaseUrl}/pdf/generate`, request);
    }

    return of(null).pipe(
      delay(800),
      map(() => {
        const sanitizedType = request.reportType.toLowerCase().replace(/\s+/g, '-');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const fileName = `SpringEase-${sanitizedType}-${timestamp}.pdf`;

        const response: ApiResponse<PdfResponse> = {
          success: true,
          message: `${request.reportType} PDF generated successfully!`,
          data: {
            fileName,
            fileSize: '428 KB',
            downloadUrl: '#',
            generatedAt: new Date().toLocaleString(),
            previewContent: `[SPRINGEASE GENERATED DOCUMENT]\n\nDocument Type: ${request.reportType}\nGenerated For: ${request.recipientName || 'System Admin'}\nDepartment: ${request.department || 'All Departments'}\nDate Range: ${request.dateFrom || 'N/A'} to ${request.dateTo || 'N/A'}\n\nSpringEase Toolkit Version 1.0.0\nStatus: Official Standard Document`
          },
          timestamp: new Date().toISOString(),
          status: 200
        };
        return response;
      })
    );
  }

  /**
   * GET /api/pdf/report
   */
  getReport(reportId: string): Observable<Blob> {
    if (!environment.useMockData) {
      return this.http.get(`${environment.apiBaseUrl}/pdf/report/${reportId}`, { responseType: 'blob' });
    }

    // Return dummy blob for mock download
    const dummyPdfContent = `%PDF-1.4 %SpringEase Starter PDF Generator\n1 0 obj << /Title (${reportId}) >> endobj\ntrailer << /Root 1 0 R >> %%EOF`;
    const blob = new Blob([dummyPdfContent], { type: 'application/pdf' });
    return of(blob).pipe(delay(300));
  }
}
