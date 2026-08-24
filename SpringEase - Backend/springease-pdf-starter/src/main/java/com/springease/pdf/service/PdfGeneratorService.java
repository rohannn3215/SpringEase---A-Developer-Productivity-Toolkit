package com.springease.pdf.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.springease.pdf.model.PdfRequest;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class PdfGeneratorService {

    public byte[] generatePdf(PdfRequest request) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document(PageSize.A4, 36, 36, 36, 36);

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Title Header
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, Color.DARK_GRAY);
            Paragraph title = new Paragraph("SPRINGEASE DOCUMENT ENGINE", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            document.add(title);

            Font subTitleFont = FontFactory.getFont(FontFactory.HELVETICA, 12, Color.GRAY);
            String docType = request.getReportType() != null ? request.getReportType() : "Official Document";
            Paragraph subTitle = new Paragraph("Type: " + docType, subTitleFont);
            subTitle.setAlignment(Element.ALIGN_CENTER);
            subTitle.setSpacingAfter(20);
            document.add(subTitle);

            // Metadata Paragraph
            Font font = FontFactory.getFont(FontFactory.HELVETICA, 10, Color.BLACK);
            document.add(new Paragraph("Generated For : " + (request.getRecipientName() != null ? request.getRecipientName() : "N/A"), font));
            document.add(new Paragraph("Generated At  : " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")), font));
            document.add(new Paragraph("Date Interval : " + (request.getDateFrom() != null ? request.getDateFrom() : "N/A") + " to " + (request.getDateTo() != null ? request.getDateTo() : "N/A"), font));
            document.add(new Paragraph(" ", font));

            // Table rendering if rows present
            if (request.getHeaders() != null && !request.getHeaders().isEmpty() && request.getRows() != null) {
                PdfPTable table = new PdfPTable(request.getHeaders().size());
                table.setWidthPercentage(100);
                table.setSpacingBefore(10f);

                // Header Row
                Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, Color.WHITE);
                for (String headerText : request.getHeaders()) {
                    PdfPCell headerCell = new PdfPCell(new Phrase(headerText, headerFont));
                    headerCell.setBackgroundColor(new Color(13, 110, 253));
                    headerCell.setPadding(6);
                    table.addCell(headerCell);
                }

                // Data Rows
                Font cellFont = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.BLACK);
                for (java.util.List<String> rowData : request.getRows()) {
                    for (String cellValue : rowData) {
                        PdfPCell cell = new PdfPCell(new Phrase(cellValue != null ? cellValue : "", cellFont));
                        cell.setPadding(5);
                        table.addCell(cell);
                    }
                }

                document.add(table);
            }

            // Footer note
            document.add(new Paragraph(" ", font));
            Font footerFont = FontFactory.getFont(FontFactory.HELVETICA, 9, Font.ITALIC, Color.GRAY);
            document.add(new Paragraph("This is an official computer-generated document powered by SpringEase PDF Starter.", footerFont));

            document.close();
        } catch (DocumentException e) {
            throw new RuntimeException("Error generating PDF document: " + e.getMessage(), e);
        }

        return out.toByteArray();
    }
}
