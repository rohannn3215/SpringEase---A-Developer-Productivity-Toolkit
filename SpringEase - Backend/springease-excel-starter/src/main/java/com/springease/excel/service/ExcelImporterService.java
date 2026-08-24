package com.springease.excel.service;

import com.springease.excel.model.ExcelImportResult;
import com.springease.excel.model.ExcelImportRow;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;

@Service
public class ExcelImporterService {

    public ExcelImportResult parseExcelFile(MultipartFile file) {
        ExcelImportResult result = new ExcelImportResult();
        result.setFileName(file.getOriginalFilename());
        result.setFileSize(file.getSize());

        List<ExcelImportRow> rowList = new ArrayList<>();

        try (InputStream is = file.getInputStream(); Workbook workbook = new XSSFWorkbook(is)) {
            Sheet sheet = workbook.getSheetAt(0);

            int rowCount = 0;
            int validCount = 0;
            int invalidCount = 0;

            for (Row row : sheet) {
                // Skip header row (row 0)
                if (row.getRowNum() == 0) continue;

                rowCount++;
                ExcelImportRow importRow = new ExcelImportRow();
                importRow.setRowNumber(row.getRowNum());

                String code = getCellValue(row.getCell(0));
                String name = getCellValue(row.getCell(1));
                String email = getCellValue(row.getCell(2));
                String phone = getCellValue(row.getCell(3));
                String dept = getCellValue(row.getCell(4));
                String salaryStr = getCellValue(row.getCell(5));

                importRow.setEmployeeCode(code);
                importRow.setName(name);
                importRow.setEmail(email);
                importRow.setPhone(phone);
                importRow.setDepartment(dept);

                try {
                    importRow.setSalary(Double.parseDouble(salaryStr));
                } catch (NumberFormatException e) {
                    importRow.setSalary(0.0);
                }

                // Row-level Validation logic
                List<String> errors = new ArrayList<>();
                if (email == null || !email.contains("@")) {
                    errors.add("Invalid email format");
                }
                if (phone == null || phone.trim().isEmpty()) {
                    errors.add("Phone number is required");
                }
                if (name == null || name.trim().length() < 2) {
                    errors.add("Name must be at least 2 characters");
                }

                if (errors.isEmpty()) {
                    importRow.setValid(true);
                    validCount++;
                } else {
                    importRow.setValid(false);
                    importRow.setErrors(errors);
                    invalidCount++;
                }

                rowList.add(importRow);
            }

            result.setTotalRows(rowCount);
            result.setValidRows(validCount);
            result.setInvalidRows(invalidCount);
            result.setImportedRows(validCount);
            result.setFailedRows(invalidCount);
            result.setRows(rowList);

        } catch (Exception e) {
            throw new RuntimeException("Failed to parse Excel spreadsheet: " + e.getMessage(), e);
        }

        return result;
    }

    private String getCellValue(Cell cell) {
        if (cell == null) return "";
        DataFormatter formatter = new DataFormatter();
        return formatter.formatCellValue(cell).trim();
    }
}
