package com.cloudmap.cloudmap.service;

import com.cloudmap.cloudmap.model.Instance;
import com.cloudmap.cloudmap.repository.InstanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InstanceService {

    private final InstanceRepository instanceRepository;

    public InstanceService(InstanceRepository instanceRepository) {
        this.instanceRepository = instanceRepository;
    }

    public Instance registerInstance(Instance instance) {
        return instanceRepository.save(instance);
    }

    public List<Instance> getAllInstances() {
        return instanceRepository.findAll();
    }

    public void deleteInstance(Long id) {
        instanceRepository.deleteById(id);
    }
}