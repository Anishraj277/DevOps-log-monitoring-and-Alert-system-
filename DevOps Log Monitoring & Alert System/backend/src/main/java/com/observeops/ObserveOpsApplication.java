package com.observeops;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ObserveOpsApplication {
    public static void main(String[] args) {
        SpringApplication.run(ObserveOpsApplication.class, args);
    }
}
