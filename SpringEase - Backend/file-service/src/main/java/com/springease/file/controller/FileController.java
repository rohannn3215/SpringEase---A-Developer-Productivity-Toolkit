package com.springease.file.controller;

import com.springease.excel.model.ExcelImportResult;
import com.springease.excel.service.ExcelImporterService;
import com.springease.pdf.model.PdfRequest;
import com.springease.pdf.service.PdfGeneratorService;
import com.springease.response.ApiResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;

@RestController
public class FileController {

    private final ExcelImporterService excelImporterService;
    private final PdfGeneratorService pdfGeneratorService;

    public FileController(ExcelImporterService excelImporterService, PdfGeneratorService pdfGeneratorService) {
        this.excelImporterService = excelImporterService;
        this.pdfGeneratorService = pdfGeneratorService;
    }

    @PostMapping("/api/excel/import")
    public ApiResponse<ExcelImportResult> importExcel(@RequestParam("file") MultipartFile file) {
        ExcelImportResult result = excelImporterService.parseExcelFile(file);
        return ApiResponse.success("Successfully processed Excel file! " + result.getValidRows() + " valid, " + result.getInvalidRows() + " skipped.", result);
    }

    @PostMapping("/api/pdf/generate")
    public ResponseEntity<byte[]> generatePdf(@RequestBody PdfRequest request) {
        if (request.getHeaders() == null || request.getHeaders().isEmpty()) {
            request.setHeaders(Arrays.asList("Field / Param", "Value", "Status"));
            request.setRows(Arrays.asList(
                    Arrays.asList("Report Type", request.getReportType() != null ? request.getReportType() : "Report", "CONFIRMED"),
                    Arrays.asList("Recipient", request.getRecipientName() != null ? request.getRecipientName() : "System Admin", "VERIFIED"),
                    Arrays.asList("Engine", "SpringEase PDF Starter v1.0", "ACTIVE")
            ));
        }

        byte[] pdfBytes = pdfGeneratorService.generatePdf(request);

        String fileName = (request.getReportType() != null ? request.getReportType().toLowerCase().replace(" ", "-") : "report") + ".pdf";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + fileName)
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }

    @GetMapping("/api/pdf/report")
    public ResponseEntity<byte[]> getSampleReport() {
        PdfRequest request = new PdfRequest();
        request.setReportType("Standard Report");
        request.setTitle("SpringEase System Summary");
        request.setRecipientName("Developer User");
        request.setHeaders(Arrays.asList("Module", "Category", "Status"));
        request.setRows(Arrays.asList(
                Arrays.asList("springease-auth-starter", "Security", "Active"),
                Arrays.asList("springease-validation-starter", "Validation", "Active"),
                Arrays.asList("springease-response-starter", "API", "Active"),
                Arrays.asList("springease-pdf-starter", "PDF", "Active"),
                Arrays.asList("springease-excel-starter", "Excel", "Active")
        ));

        byte[] pdfBytes = pdfGeneratorService.generatePdf(request);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=springease-summary.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
