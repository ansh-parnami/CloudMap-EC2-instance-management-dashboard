package com.cloudmap.cloudmap.service;

import com.cloudmap.cloudmap.model.Schedule;
import com.cloudmap.cloudmap.repository.ScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    @Autowired
    private final ScheduleRepository scheduleRepository;
    @Autowired
    private final EC2Service ec2Service;

    @Scheduled(fixedRate = 60000)
    public void runSchedules() {
        var pendingSchedules = scheduleRepository.findByExecutedFalseAndScheduledTimeBefore(LocalDateTime.now());
        for (Schedule schedule : pendingSchedules) {
            switch (schedule.getAction().toLowerCase()) {
                case "start" -> ec2Service.startInstance(schedule.getInstanceId());
                case "stop" -> ec2Service.stopInstance(schedule.getInstanceId());
                case "reboot" -> ec2Service.rebootInstance(schedule.getInstanceId());
            }
            schedule.setExecuted(true);
            scheduleRepository.save(schedule);
        }
    }
}
