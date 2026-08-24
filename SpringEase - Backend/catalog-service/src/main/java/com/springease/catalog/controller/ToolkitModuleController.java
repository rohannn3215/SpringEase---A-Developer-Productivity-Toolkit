package com.springease.catalog.controller;

import com.springease.catalog.dto.ToolkitModuleResponse;
import com.springease.catalog.service.ToolkitModuleService;
import com.springease.response.ApiResponse;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/modules")
public class ToolkitModuleController {

    private final ToolkitModuleService service;

    public ToolkitModuleController(ToolkitModuleService service) {
        this.service = service;
    }

    @GetMapping
    public ApiResponse<List<ToolkitModuleResponse>> getAllModules() {
        List<ToolkitModuleResponse> modules = service.getAllModules();
        return ApiResponse.success("Modules retrieved successfully", modules);
    }

    @GetMapping("/categories")
    public ApiResponse<List<String>> getCategories() {
        List<String> categories = service.getCategories();
        return ApiResponse.success("Categories retrieved successfully", categories);
    }

    @GetMapping("/search")
    public ApiResponse<List<ToolkitModuleResponse>> searchModules(@RequestParam("q") String query) {
        List<ToolkitModuleResponse> modules = service.searchModules(query);
        return ApiResponse.success("Search results for '" + query + "'", modules);
    }

    @GetMapping("/category/{category}")
    public ApiResponse<List<ToolkitModuleResponse>> getModulesByCategory(@PathVariable("category") String category) {
        List<ToolkitModuleResponse> modules = service.getModulesByCategory(category);
        return ApiResponse.success("Modules in category '" + category + "'", modules);
    }

    @GetMapping("/{artifactId}")
    public ApiResponse<ToolkitModuleResponse> getModuleByArtifactId(@PathVariable("artifactId") String artifactId) {
        ToolkitModuleResponse module = service.getModuleByArtifactId(artifactId);
        return ApiResponse.success("Module retrieved successfully", module);
    }

    @GetMapping("/{artifactId}/dependency")
    public ApiResponse<String> getDependencySnippet(@PathVariable("artifactId") String artifactId) {
        String snippet = service.getDependencySnippet(artifactId);
        return ApiResponse.success("Maven dependency snippet", snippet);
    }
}
