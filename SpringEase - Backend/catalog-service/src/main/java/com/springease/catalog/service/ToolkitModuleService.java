package com.springease.catalog.service;

import com.springease.catalog.dto.ToolkitModuleResponse;
import com.springease.catalog.entity.ToolkitModule;
import com.springease.catalog.repository.ToolkitModuleRepository;
import com.springease.response.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ToolkitModuleService {

    private final ToolkitModuleRepository repository;

    public ToolkitModuleService(ToolkitModuleRepository repository) {
        this.repository = repository;
    }

    public List<ToolkitModuleResponse> getAllModules() {
        return repository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ToolkitModuleResponse getModuleByArtifactId(String artifactId) {
        ToolkitModule module = repository.findByArtifactId(artifactId)
                .orElseThrow(() -> new ResourceNotFoundException("SpringEase Module with artifactId '" + artifactId + "' not found"));
        return mapToResponse(module);
    }

    public List<ToolkitModuleResponse> searchModules(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllModules();
        }
        return repository.findByDisplayNameContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrArtifactIdContainingIgnoreCase(query, query, query)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ToolkitModuleResponse> getModulesByCategory(String category) {
        return repository.findByCategoryIgnoreCase(category)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<String> getCategories() {
        return repository.findDistinctCategories();
    }

    public String getDependencySnippet(String artifactId) {
        ToolkitModule module = repository.findByArtifactId(artifactId)
                .orElseThrow(() -> new ResourceNotFoundException("Module not found: " + artifactId));
        return module.getMavenDependency();
    }

    private ToolkitModuleResponse mapToResponse(ToolkitModule entity) {
        ToolkitModuleResponse dto = new ToolkitModuleResponse();
        dto.setArtifactId(entity.getArtifactId());
        dto.setDisplayName(entity.getDisplayName());
        dto.setDescription(entity.getDescription());
        dto.setLongDescription(entity.getLongDescription());
        dto.setVersion(entity.getVersion());
        dto.setCategory(entity.getCategory());
        dto.setGroupId(entity.getGroupId());
        dto.setMavenDependency(entity.getMavenDependency());
        dto.setRepositoryUrl(entity.getRepositoryUrl());
        dto.setDocumentationUrl(entity.getDocumentationUrl());
        return dto;
    }
}
