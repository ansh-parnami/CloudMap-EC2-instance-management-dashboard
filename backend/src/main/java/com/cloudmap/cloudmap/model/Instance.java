package com.cloudmap.cloudmap.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "instances")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Instance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String instanceId;   // AWS EC2 instance ID

    @Column(nullable = false)
    private String name;         // Friendly name (e.g., "Zwiggy Backend")

    @Column(nullable = false)
    private String region;       // e.g., ap-south-1

    private String type;         // t2.micro, t2.medium, etc.

    private String tags;         // optional comma-separated tags

    private LocalDateTime createdAt = LocalDateTime.now();
}
