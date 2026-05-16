package com.observeops.repository;

import com.observeops.entity.LogEntry;
import com.observeops.entity.LogEntry.LogLevel;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.time.LocalDateTime;
import java.util.List;

public interface LogEntryRepository extends MongoRepository<LogEntry, String> {
    List<LogEntry> findAllByOrderByCreatedAtDesc(Pageable pageable);
    List<LogEntry> findByServiceOrderByCreatedAtDesc(String service, Pageable pageable);
    List<LogEntry> findByLevelOrderByCreatedAtDesc(LogLevel level, Pageable pageable);

    @Query(value = "{ 'level': ?0, 'createdAt': { $gt: ?1 } }", count = true)
    long countByLevelSince(LogLevel level, LocalDateTime since);
}
