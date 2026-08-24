export type ReportType = 'Employee Report' | 'Invoice' | 'Certificate' | 'Receipt';

export interface PdfRequest {
  reportType: ReportType;
  dateFrom?: string;
  dateTo?: string;
  department?: string;
  recipientName?: string;
  notes?: string;
}

export interface PdfResponse {
  fileName: string;
  fileSize: string;
  downloadUrl: string;
  previewContent?: string;
  generatedAt: string;
}
