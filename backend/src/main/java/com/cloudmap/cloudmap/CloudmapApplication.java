package com.cloudmap.cloudmap;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;


@EnableScheduling
@SpringBootApplication
public class CloudmapApplication {

	public static void main(String[] args) {
		SpringApplication.run(CloudmapApplication.class, args);
	}

}
