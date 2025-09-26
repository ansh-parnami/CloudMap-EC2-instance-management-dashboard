package com.cloudmap.cloudmap.repository;

import com.cloudmap.cloudmap.model.Instance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface InstanceRepository extends JpaRepository<Instance,Long> {
    Optional<Instance> findByInstanceId(String instanceId);
}
