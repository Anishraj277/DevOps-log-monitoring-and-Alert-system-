package com.observeops.monitoring;

import com.observeops.entity.Alert;
import com.observeops.entity.Alert.AlertStatus;
import com.observeops.entity.Alert.Severity;
import com.observeops.entity.Incident;
import com.observeops.entity.Incident.IncidentStatus;
import com.observeops.entity.Incident.Priority;
import com.observeops.entity.LogEntry;
import com.observeops.entity.LogEntry.LogLevel;
import com.observeops.repository.AlertRepository;
import com.observeops.repository.IncidentRepository;
import com.observeops.repository.LogEntryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.lang.management.ManagementFactory;
import java.lang.management.OperatingSystemMXBean;
import java.io.File;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

@Slf4j
@Service
@RequiredArgsConstructor
public class TelemetryScheduler {

    private final SimpMessagingTemplate messagingTemplate;
    private final LogEntryRepository logEntryRepository;
    private final AlertRepository alertRepository;
    private final IncidentRepository incidentRepository;

    private static final List<String> SERVICES = List.of(
            "api-gateway", "auth-service", "payment-service",
            "user-service", "notification-service", "analytics-service"
    );
    private static final Map<LogLevel, List<String>> MESSAGES = new HashMap<>();
    private final Random random = new Random();

    static {
        MESSAGES.put(LogLevel.INFO, List.of(
                "Request processed successfully", "User authenticated",
                "Cache hit for key", "Database query completed in 12ms",
                "Health check passed", "Config reloaded"
        ));
        MESSAGES.put(LogLevel.WARN, List.of(
                "Response time exceeded 500ms", "Memory usage above 70%",
                "Retry attempt 2/3", "Deprecated API endpoint called",
                "Cache miss, falling back to DB"
        ));
        MESSAGES.put(LogLevel.ERROR, List.of(
                "Connection timeout to database", "Unhandled exception in request handler",
                "Payment gateway returned 503", "JWT verification failed",
                "Rate limit exceeded"
        ));
        MESSAGES.put(LogLevel.DEBUG, List.of(
                "Entering function processPayment", "Cache key generated: usr_12345",
                "SQL query: SELECT * FROM users WHERE id=?", "Token refreshed for user"
        ));
    }

    // Broadcast real system metrics every 2 seconds
    @Scheduled(fixedRate = 2000)
    public void broadcastSystemMetrics() {
        Map<String, Object> metrics = collectSystemMetrics();
        messagingTemplate.convertAndSend("/topic/metrics/system", (Object) metrics);
    }

    // Simulate docker container metrics every 4 seconds
    @Scheduled(fixedRate = 4000)
    public void broadcastDockerMetrics() {
        List<Map<String, Object>> containers = List.of(
            Map.of("id", "c1", "name", "api-gateway", "state", "running", "cpu", random.nextInt(10), "memory", 128 + random.nextInt(50), "restarts", 0),
            Map.of("id", "c2", "name", "auth-service", "state", "running", "cpu", random.nextInt(5), "memory", 64 + random.nextInt(20), "restarts", 1),
            Map.of("id", "c3", "name", "payment-db", "state", "running", "cpu", random.nextInt(15), "memory", 512 + random.nextInt(100), "restarts", 0),
            Map.of("id", "c4", "name", "redis-cache", "state", "running", "cpu", random.nextInt(3), "memory", 32 + random.nextInt(10), "restarts", 0)
        );
        messagingTemplate.convertAndSend("/topic/metrics/docker", containers);
    }

    // Simulate security attacks every 10 seconds (rare)
    @Scheduled(fixedRate = 10000)
    public void broadcastSecurityAttacks() {
        if (random.nextDouble() > 0.7) { // 30% chance every 10s
            List<String> attackTypes = List.of("DDoS", "SQL Injection", "Brute Force", "XSS");
            Map<String, Object> attack = Map.of(
                "type", attackTypes.get(random.nextInt(attackTypes.size())),
                "service", SERVICES.get(random.nextInt(SERVICES.size())),
                "source", "192.168.1." + random.nextInt(255),
                "severity", "CRITICAL",
                "timestamp", System.currentTimeMillis()
            );
            messagingTemplate.convertAndSend("/topic/security/attack", (Object) attack);
        }
    }

    // Simulate a log entry every 3 seconds and store it
    @Scheduled(fixedRate = 3000)
    public void simulateAndSaveLog() {
        try {
            LogLevel level = randomLevel();
            String service = SERVICES.get(random.nextInt(SERVICES.size()));
            String message = MESSAGES.get(level).get(random.nextInt(MESSAGES.get(level).size()));

            LogEntry entry = LogEntry.builder()
                    .service(service)
                    .level(level)
                    .message(message)
                    .host(service + "-pod-" + (random.nextInt(5) + 1))
                    .traceId(Long.toHexString(Double.doubleToLongBits(random.nextDouble())))
                    .createdAt(LocalDateTime.now())
                    .build();

            entry = logEntryRepository.save(entry);
            messagingTemplate.convertAndSend("/topic/logs/new", entry);

            // Run alert engine on every error
            if (level == LogLevel.ERROR) {
                checkAndTriggerAlerts(service, entry);
            }
        } catch (Exception e) {
            log.error("Log simulation error: {}", e.getMessage());
        }
    }

    private void checkAndTriggerAlerts(String service, LogEntry entry) {
        LocalDateTime oneMinuteAgo = LocalDateTime.now().minusMinutes(1);
        long errorCount = logEntryRepository.countByLevelSince(LogLevel.ERROR, oneMinuteAgo);

        if (errorCount >= 3) {
            alertRepository.findFirstByTypeAndStatus("HIGH_ERROR_RATE", AlertStatus.ACTIVE)
                    .ifPresentOrElse(
                            existing -> {}, // already active, skip
                            () -> {
                                Alert alert = Alert.builder()
                                        .type("HIGH_ERROR_RATE")
                                        .severity(Severity.CRITICAL)
                                        .message("High error rate: " + errorCount + " errors in the last minute")
                                        .service(service)
                                        .status(AlertStatus.ACTIVE)
                                        .createdAt(LocalDateTime.now())
                                        .build();
                                alert = alertRepository.save(alert);
                                messagingTemplate.convertAndSend("/topic/alerts/new", alert);
                                log.warn("Alert triggered: {}", alert.getMessage());
                            }
                    );
        }

        // Auto-create incident
        incidentRepository.findFirstByServiceAndStatusIn(
                service, List.of(IncidentStatus.OPEN, IncidentStatus.INVESTIGATING)
        ).ifPresentOrElse(
                existing -> {},
                () -> {
                    Incident incident = Incident.builder()
                            .title(service + " Outage Detected")
                            .description("Automatic incident created due to ERROR: " + entry.getMessage())
                            .status(IncidentStatus.OPEN)
                            .priority(Priority.HIGH)
                            .service(service)
                            .createdAt(LocalDateTime.now())
                            .updatedAt(LocalDateTime.now())
                            .build();
                    incident = incidentRepository.save(incident);
                    messagingTemplate.convertAndSend("/topic/incidents/new", incident);
                }
        );
    }

    private Map<String, Object> collectSystemMetrics() {
        OperatingSystemMXBean osBean = ManagementFactory.getOperatingSystemMXBean();
        Map<String, Object> metrics = new HashMap<>();

        double cpuLoad = -1;
        double ramUsed = -1;
        double ramTotal = -1;
        double diskUsed = -1;
        double diskTotal = -1;

        if (osBean instanceof com.sun.management.OperatingSystemMXBean) {
            com.sun.management.OperatingSystemMXBean sunBean = (com.sun.management.OperatingSystemMXBean) osBean;
            cpuLoad = sunBean.getCpuLoad() * 100;
            ramUsed = (sunBean.getTotalMemorySize() - sunBean.getFreeMemorySize()) / (1024.0 * 1024);
            ramTotal = sunBean.getTotalMemorySize() / (1024.0 * 1024);
        }

        File disk = new File("/");
        diskTotal = disk.getTotalSpace() / (1024.0 * 1024 * 1024);
        diskUsed = (disk.getTotalSpace() - disk.getFreeSpace()) / (1024.0 * 1024 * 1024);

        metrics.put("cpu", cpuLoad >= 0 ? Math.round(cpuLoad * 10.0) / 10.0 : 30 + random.nextInt(30));
        metrics.put("ram", ramTotal > 0 ? Math.round((ramUsed / ramTotal) * 100.0 * 10.0) / 10.0 : 40 + random.nextInt(30));
        metrics.put("disk", diskTotal > 0 ? Math.round((diskUsed / diskTotal) * 100.0 * 10.0) / 10.0 : 65);
        metrics.put("network", 50 + random.nextInt(100));
        metrics.put("latency", 10 + random.nextInt(30));
        metrics.put("timestamp", System.currentTimeMillis());

        // Trigger high CPU alert if needed
        double cpu = (double) metrics.get("cpu");
        if (cpu > 80) triggerSystemAlert("HIGH_CPU", Severity.CRITICAL, "CPU usage critical: " + cpu + "%");
        double ram = (double) metrics.get("ram");
        if (ram > 85) triggerSystemAlert("HIGH_RAM", Severity.WARNING, "RAM usage high: " + ram + "%");

        return metrics;
    }

    private void triggerSystemAlert(String type, Severity severity, String message) {
        alertRepository.findFirstByTypeAndStatus(type, AlertStatus.ACTIVE).ifPresentOrElse(
                existing -> {},
                () -> {
                    Alert alert = Alert.builder()
                            .type(type)
                            .severity(severity)
                            .message(message)
                            .service("system")
                            .status(AlertStatus.ACTIVE)
                            .createdAt(LocalDateTime.now())
                            .build();
                    alert = alertRepository.save(alert);
                    messagingTemplate.convertAndSend("/topic/alerts/new", alert);
                }
        );
    }

    private LogLevel randomLevel() {
        double r = random.nextDouble();
        if (r < 0.55) return LogLevel.INFO;
        if (r < 0.75) return LogLevel.WARN;
        if (r < 0.90) return LogLevel.ERROR;
        return LogLevel.DEBUG;
    }
}
