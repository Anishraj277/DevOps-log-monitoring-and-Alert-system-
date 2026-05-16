package com.observeops.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import java.time.LocalDateTime;

@Document(collection = "incidents")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Incident {

    @Id
    private String id;

    private String title;

    private String description;

    private IncidentStatus status;

    private Priority priority;

    private String service;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    public enum IncidentStatus { OPEN, INVESTIGATING, RESOLVED }
    public enum Priority { LOW, MEDIUM, HIGH, CRITICAL }
}
