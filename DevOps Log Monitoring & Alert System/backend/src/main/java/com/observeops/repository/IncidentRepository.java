package com.observeops.repository;

import com.observeops.entity.Incident;
import com.observeops.entity.Incident.IncidentStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface IncidentRepository extends MongoRepository<Incident, String> {
    List<Incident> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Optional<Incident> findFirstByServiceAndStatusIn(String service, List<IncidentStatus> statuses);
    long countByStatus(IncidentStatus status);
}
