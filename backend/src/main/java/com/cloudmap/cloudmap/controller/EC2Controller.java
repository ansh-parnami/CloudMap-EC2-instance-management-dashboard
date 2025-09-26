package com.cloudmap.cloudmap.controller;


import com.cloudmap.cloudmap.model.Schedule;
import com.cloudmap.cloudmap.repository.ScheduleRepository;
import com.cloudmap.cloudmap.service.EC2Service;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import software.amazon.awssdk.services.ec2.model.DescribeInstanceStatusResponse;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/ec2")
@RequiredArgsConstructor
public class EC2Controller {

    private final ScheduleRepository scheduleRepository;

    private final EC2Service ec2Service;

    @GetMapping(value = "/list", produces = "application/json")
    public List<Map<String, String>> listInstances() {
        return ec2Service.getInstances().reservations().stream()
                .flatMap(r -> r.instances().stream())
                .map(i -> Map.of(
                        "instanceId", i.instanceId(),
                        "state", i.state().nameAsString(),
                        "type", i.instanceTypeAsString()
                ))
                .toList();
    }


    @PostMapping(value = "/start/{instanceId}", produces = "application/json")
    public Map<String, String> startInstance(@PathVariable String instanceId) {
        ec2Service.startInstance(instanceId);
        return Map.of(
                "instanceId", instanceId,
                "message", "Instance is starting"
        );
    }


    @PostMapping(value = "/stop/{instanceId}", produces = "application/json")
    public Map<String, String> stopInstance(@PathVariable String instanceId) {
        ec2Service.stopInstance(instanceId);
        return Map.of(
                "instanceId", instanceId,
                "message", "Instance is stopping"
        );
    }


    @PostMapping(value = "/reboot/{instanceId}", produces = "application/json")
    public Map<String, String> rebootInstance(@PathVariable String instanceId) {
        ec2Service.rebootInstance(instanceId);
        return Map.of(
                "instanceId", instanceId,
                "message", "Instance is rebooting"
        );
    }


    @GetMapping(value = "/status/{instanceId}", produces = "application/json")
    public Map<String, String> getStatus(@PathVariable String instanceId) {
        var response = ec2Service.getInstanceStatus(instanceId);

        return response.instanceStatuses().stream()
                .findFirst()
                .map(s -> Map.of(
                        "instanceId", s.instanceId(),
                        "status", s.instanceState().nameAsString(),
                        "systemStatus", s.systemStatus().statusAsString()
                ))
                .orElse(Map.of(
                        "instanceId", instanceId,
                        "status", "unknown",
                        "systemStatus", "unknown"
                ));
    }

    @PostMapping("/schedule")
    public Schedule createSchedule(@RequestBody Schedule schedule) {
        schedule.setExecuted(false);
        return scheduleRepository.save(schedule);
    }

    @GetMapping("/schedule")
    public List<Schedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }

    @DeleteMapping("/schedule/{id}")
    public String deleteSchedule(@PathVariable Long id) {
        scheduleRepository.deleteById(id);
        return "Schedule deleted";
    }

}