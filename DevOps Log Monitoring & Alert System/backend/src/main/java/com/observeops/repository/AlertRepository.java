package com.observeops.repository;

import com.observeops.entity.Alert;
import com.observeops.entity.Alert.AlertStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface AlertRepository extends MongoRepository<Alert, String> {
    List<Alert> findAllByOrderByCreatedAtDesc(Pageable pageable);
    List<Alert> findByStatus(AlertStatus status);
    Optional<Alert> findFirstByTypeAndStatus(String type, AlertStatus status);
    long countByStatus(AlertStatus status);
}
