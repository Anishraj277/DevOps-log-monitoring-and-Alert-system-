package com.observeops.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;
import java.time.LocalDateTime;

@Document(collection = "log_entries")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LogEntry {

    @Id
    private String id;

    private String service;

    private LogLevel level;

    private String message;

    private String host;

    private String traceId;

    private LocalDateTime createdAt;

    public enum LogLevel {
        INFO, WARN, ERROR, DEBUG
    }
}
