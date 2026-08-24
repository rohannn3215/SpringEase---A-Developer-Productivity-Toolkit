package com.springease.excel.model;

import java.util.ArrayList;
import java.util.List;

public class ExcelImportResult {
    private String fileName;
    private long fileSize;
    private int totalRows;
    private int validRows;
    private int invalidRows;
    private int importedRows;
    private int failedRows;
    private List<ExcelImportRow> rows = new ArrayList<>();

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public long getFileSize() {
        return fileSize;
    }

    public void setFileSize(long fileSize) {
        this.fileSize = fileSize;
    }

    public int getTotalRows() {
        return totalRows;
    }

    public void setTotalRows(int totalRows) {
        this.totalRows = totalRows;
    }

    public int getValidRows() {
        return validRows;
    }

    public void setValidRows(int validRows) {
        this.validRows = validRows;
    }

    public int getInvalidRows() {
        return invalidRows;
    }

    public void setInvalidRows(int invalidRows) {
        this.invalidRows = invalidRows;
    }

    public int getImportedRows() {
        return importedRows;
    }

    public void setImportedRows(int importedRows) {
        this.importedRows = importedRows;
    }

    public int getFailedRows() {
        return failedRows;
    }

    public void setFailedRows(int failedRows) {
        this.failedRows = failedRows;
    }

    public List<ExcelImportRow> getRows() {
        return rows;
    }

    public void setRows(List<ExcelImportRow> rows) {
        this.rows = rows;
    }
}
