package com.cloudmap.cloudmap.model;



import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class MetricPointDTO {
    private Double average;
    private Double maximum;
    private Double minimum;
    private Double sum;
    private String timestamp;
    private String unit;
}
