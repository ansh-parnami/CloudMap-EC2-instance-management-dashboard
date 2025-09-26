package com.cloudmap.cloudmap.controller;

import com.cloudmap.cloudmap.model.Instance;
import com.cloudmap.cloudmap.service.InstanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/instances")
public class InstanceController {

    private final InstanceService instanceService;

    public InstanceController(InstanceService instanceService) {
        this.instanceService = instanceService;
    }


    @PostMapping
    public ResponseEntity<Instance> registerInstance(@RequestBody Instance instance) {
        return ResponseEntity.ok(instanceService.registerInstance(instance));
    }


    @GetMapping
    public ResponseEntity<List<Instance>> getInstances() {
        return ResponseEntity.ok(instanceService.getAllInstances());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInstance(@PathVariable Long id) {
        instanceService.deleteInstance(id);
        return ResponseEntity.noContent().build();
    }
}