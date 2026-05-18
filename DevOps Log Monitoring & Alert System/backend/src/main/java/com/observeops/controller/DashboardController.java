package com.observeops.controller;

import com.observeops.entity.Alert;
import com.observeops.entity.Alert.AlertStatus;
import com.observeops.entity.Incident;
import com.observeops.entity.LogEntry;
import com.observeops.repository.AlertRepository;
import com.observeops.repository.IncidentRepository;
import com.observeops.repository.LogEntryRepository;
import com.observeops.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class DashboardController {

    private final LogEntryRepository logRepo;
    private final AlertRepository alertRepo;
    private final IncidentRepository incidentRepo;
    private final UserRepository userRepo;
    private final MongoTemplate mongoTemplate;

    @GetMapping("/logs/services")
    public ResponseEntity<Map<String, List<String>>> getServices() {
        List<String> services = List.of(
                "api-gateway", "auth-service", "payment-service",
                "user-service", "notification-service", "analytics-service"
        );
        return ResponseEntity.ok(Map.of("services", services));
    }

    @GetMapping("/logs")
    public ResponseEntity<?> getLogs(
            @RequestParam(required = false) Integer page,
            @RequestParam(defaultValue = "50") int limit,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String level,
            @RequestParam(required = false) String service) {

        if (page == null) {
            return ResponseEntity.ok(logRepo.findAllByOrderByCreatedAtDesc(PageRequest.of(0, limit)));
        }

        Query query = new Query();

        if (service != null && !service.isBlank()) {
            query.addCriteria(Criteria.where("service").is(service));
        }

        if (level != null && !level.isBlank()) {
            try {
                query.addCriteria(Criteria.where("level").is(LogEntry.LogLevel.valueOf(level.toUpperCase())));
            } catch (IllegalArgumentException e) {
                // ignore invalid level
            }
        }

        if (search != null && !search.isBlank()) {
            query.addCriteria(Criteria.where("message").regex(search, "i"));
        }

        long total = mongoTemplate.count(query, LogEntry.class);
        int totalPages = (int) Math.ceil((double) total / limit);

        query.with(Sort.by(Sort.Direction.DESC, "createdAt"));
        query.with(PageRequest.of(page - 1, limit));

        List<LogEntry> logs = mongoTemplate.find(query, LogEntry.class);

        return ResponseEntity.ok(Map.of(
                "logs", logs,
                "totalPages", totalPages
        ));
    }

    @GetMapping("/alerts")
    public ResponseEntity<List<Alert>> getAlerts(
            @RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(alertRepo.findAllByOrderByCreatedAtDesc(PageRequest.of(0, limit)));
    }

    @PatchMapping("/alerts/{id}/acknowledge")
    public ResponseEntity<?> acknowledgeAlert(@PathVariable String id) {
        return alertRepo.findById(id).map(alert -> {
            alert.setStatus(AlertStatus.ACKNOWLEDGED);
            return ResponseEntity.ok(alertRepo.save(alert));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/alerts/{id}/resolve")
    public ResponseEntity<?> resolveAlert(@PathVariable String id) {
        return alertRepo.findById(id).map(alert -> {
            alert.setStatus(AlertStatus.RESOLVED);
            return ResponseEntity.ok(alertRepo.save(alert));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/incidents")
    public ResponseEntity<List<Incident>> getIncidents(
            @RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(incidentRepo.findAllByOrderByCreatedAtDesc(PageRequest.of(0, limit)));
    }

    @PatchMapping("/incidents/{id}/status")
    public ResponseEntity<?> updateIncidentStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        return incidentRepo.findById(id).map(incident -> {
            incident.setStatus(Incident.IncidentStatus.valueOf(body.get("status")));
            return ResponseEntity.ok(incidentRepo.save(incident));
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        long totalLogs = logRepo.count();
        long activeAlerts = alertRepo.countByStatus(AlertStatus.ACTIVE);
        long openIncidents = incidentRepo.countByStatus(Incident.IncidentStatus.OPEN);
        long totalUsers = userRepo.count();

        return ResponseEntity.ok(Map.of(
                "totalLogs", totalLogs,
                "activeAlerts", activeAlerts,
                "openIncidents", openIncidents,
                "totalUsers", totalUsers
        ));
    }
}
