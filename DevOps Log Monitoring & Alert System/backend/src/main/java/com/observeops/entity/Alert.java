package com.observeops.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import java.time.LocalDateTime;

@Document(collection = "alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Alert {

    @Id
    private String id;

    private String type;

    private Severity severity;

    private String message;

    private String service;

    private AlertStatus status;

    private LocalDateTime createdAt;

    public enum Severity { INFO, WARNING, CRITICAL }
    public enum AlertStatus { ACTIVE, RESOLVED, ACKNOWLEDGED }
}
