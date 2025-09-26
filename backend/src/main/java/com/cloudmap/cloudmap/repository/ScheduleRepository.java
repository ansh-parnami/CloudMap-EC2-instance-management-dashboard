package com.cloudmap.cloudmap.repository;

import com.cloudmap.cloudmap.model.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByExecutedFalseAndScheduledTimeBefore(LocalDateTime now);
}
