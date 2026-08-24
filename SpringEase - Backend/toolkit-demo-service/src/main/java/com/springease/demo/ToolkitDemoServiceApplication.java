package com.springease.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@EnableDiscoveryClient
@ComponentScan(basePackages = {
    "com.springease.demo",
    "com.springease.response",
    "com.springease.auth",
    "com.springease.validation",
    "com.springease.pdf",
    "com.springease.excel"
})
public class ToolkitDemoServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(ToolkitDemoServiceApplication.class, args);
    }
}
