package com.cloudmap.cloudmap.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.ec2.Ec2Client;
import software.amazon.awssdk.services.ec2.model.*;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EC2Service {

    private final Ec2Client ec2Client;

    // Get instance status
    public DescribeInstancesResponse getInstances() {
        DescribeInstancesRequest request = DescribeInstancesRequest.builder().build();
        return ec2Client.describeInstances(request);
    }

    // Start an instance
    public void startInstance(String instanceId) {
        StartInstancesRequest request = StartInstancesRequest.builder()
                .instanceIds(instanceId)
                .build();
        ec2Client.startInstances(request);
    }

    // Stop an instance
    public void stopInstance(String instanceId) {
        StopInstancesRequest request = StopInstancesRequest.builder()
                .instanceIds(instanceId)
                .build();
        ec2Client.stopInstances(request);
    }

    // Reboot an instance
    public void rebootInstance(String instanceId) {
        RebootInstancesRequest request = RebootInstancesRequest.builder()
                .instanceIds(instanceId)
                .build();
        ec2Client.rebootInstances(request);
        System.out.println("rebooted");
    }

    // Get instance health/status checks
    public DescribeInstanceStatusResponse getInstanceStatus(String instanceId) {
        DescribeInstanceStatusRequest request = DescribeInstanceStatusRequest.builder()
                .instanceIds(instanceId)
                .includeAllInstances(true)
                .build();
        return ec2Client.describeInstanceStatus(request);
    }
}
