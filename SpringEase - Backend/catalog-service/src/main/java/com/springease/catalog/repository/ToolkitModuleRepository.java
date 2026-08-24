package com.springease.catalog.repository;

import com.springease.catalog.entity.ToolkitModule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ToolkitModuleRepository extends JpaRepository<ToolkitModule, Long> {

    Optional<ToolkitModule> findByArtifactId(String artifactId);

    List<ToolkitModule> findByCategoryIgnoreCase(String category);

    List<ToolkitModule> findByDisplayNameContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrArtifactIdContainingIgnoreCase(
            String name, String desc, String artifactId
    );

    @Query("SELECT DISTINCT m.category FROM ToolkitModule m")
    List<String> findDistinctCategories();
}
