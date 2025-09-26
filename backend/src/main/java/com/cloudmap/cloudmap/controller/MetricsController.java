package com.cloudmap.cloudmap.controller;

import com.cloudmap.cloudmap.model.MetricPointDTO;
import com.cloudmap.cloudmap.service.MetricsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import software.amazon.awssdk.services.cloudwatch.model.Datapoint;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/metrics")
@RequiredArgsConstructor
public class MetricsController {

    private final MetricsService metricsService;

    private List<MetricPointDTO> mapDatapoints(List<Datapoint> datapoints) {
        return datapoints.stream().map(dp -> new MetricPointDTO(
                dp.average(),
                dp.maximum(),
                dp.minimum(),
                dp.sum(),
                dp.timestamp() != null ? dp.timestamp().toString() : null,
                dp.unitAsString()
        )).collect(Collectors.toList());
    }

    @GetMapping("/instance/{instanceId}")
    public Map<String, Object> getInstanceMetrics(@PathVariable String instanceId) {
        Map<String, Object> response = new HashMap<>();

        List<Datapoint> cpu = metricsService.getCpuUtilization(instanceId);
        List<Datapoint> netIn = metricsService.getNetworkIn(instanceId);
        List<Datapoint> netOut = metricsService.getNetworkOut(instanceId);
        List<Datapoint> diskRead = metricsService.getDiskReadBytes(instanceId);
        List<Datapoint> diskWrite = metricsService.getDiskWriteBytes(instanceId);
        List<Datapoint> status = metricsService.getStatusCheckFailed(instanceId);


        double avgCpu = cpu.stream().mapToDouble(Datapoint::average).average().orElse(0);
        double maxCpu = cpu.stream().mapToDouble(Datapoint::average).max().orElse(0);

        double totalNetIn = netIn.stream().mapToDouble(Datapoint::sum).sum();
        double totalNetOut = netOut.stream().mapToDouble(Datapoint::sum).sum();

        double totalDiskRead = diskRead.stream().mapToDouble(Datapoint::sum).sum();
        double totalDiskWrite = diskWrite.stream().mapToDouble(Datapoint::sum).sum();

        long failedChecks = status.stream().filter(dp -> dp.maximum() > 0).count();


        response.put("instanceId", instanceId);
        response.put("avgCpu", avgCpu);
        response.put("maxCpu", maxCpu);
        response.put("totalNetworkInMB", totalNetIn / (1024 * 1024));
        response.put("totalNetworkOutMB", totalNetOut / (1024 * 1024));
        response.put("diskReadMB", totalDiskRead / (1024 * 1024));
        response.put("diskWriteMB", totalDiskWrite / (1024 * 1024));
        response.put("failedChecks", failedChecks);

        response.put("cpuData", mapDatapoints(cpu));
        response.put("netInData", mapDatapoints(netIn));
        response.put("netOutData", mapDatapoints(netOut));
        response.put("diskReadData", mapDatapoints(diskRead));
        response.put("diskWriteData", mapDatapoints(diskWrite));

        return response;
    }

    @GetMapping("/{instanceId}/cpu")
    public List<MetricPointDTO> getCpuUtilization(@PathVariable String instanceId) {
        return mapDatapoints(metricsService.getCpuUtilization(instanceId));
    }

    @GetMapping("/{instanceId}/network-in")
    public List<MetricPointDTO> getNetworkIn(@PathVariable String instanceId) {
        return mapDatapoints(metricsService.getNetworkIn(instanceId));
    }

    @GetMapping("/{instanceId}/network-out")
    public List<MetricPointDTO> getNetworkOut(@PathVariable String instanceId) {
        return mapDatapoints(metricsService.getNetworkOut(instanceId));
    }
}