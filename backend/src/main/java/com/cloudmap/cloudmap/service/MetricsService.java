package com.cloudmap.cloudmap.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.cloudwatch.CloudWatchClient;
import software.amazon.awssdk.services.cloudwatch.model.*;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MetricsService {
    private final CloudWatchClient cloudWatchClient;

    private static final String NAMESPACE = "AWS/EC2";
    private List<Datapoint> getMetric(String instanceId, String metricName, String statistic) {
        GetMetricStatisticsRequest request = GetMetricStatisticsRequest.builder()
                .namespace(NAMESPACE)
                .metricName(metricName)
                .dimensions(Dimension.builder()
                        .name("InstanceId")
                        .value(instanceId)
                        .build())
                .startTime(Instant.now().minus(1, ChronoUnit.HOURS)) // last 1 hour
                .endTime(Instant.now())
                .period(60) // 1-min granularity
                .statisticsWithStrings(statistic)
                .build();

        GetMetricStatisticsResponse response = cloudWatchClient.getMetricStatistics(request);
        return response.datapoints();
    }


    public List<Datapoint> getCpuUtilization(String instanceId) {
        return getMetric(instanceId, "CPUUtilization", "Average");
    }


    public List<Datapoint> getNetworkIn(String instanceId) {
        return getMetric(instanceId, "NetworkIn", "Sum");
    }


    public List<Datapoint> getNetworkOut(String instanceId) {
        return getMetric(instanceId, "NetworkOut", "Sum");
    }


    public List<Datapoint> getDiskReadBytes(String instanceId) {
        return getMetric(instanceId, "DiskReadBytes", "Sum");
    }


    public List<Datapoint> getDiskWriteBytes(String instanceId) {
        return getMetric(instanceId, "DiskWriteBytes", "Sum");
    }

    public List<Datapoint> getStatusCheckFailed(String instanceId) {
        return getMetric(instanceId, "StatusCheckFailed", "Maximum");
    }

}
