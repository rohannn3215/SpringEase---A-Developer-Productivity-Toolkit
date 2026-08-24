package com.springease.demo.config;

import com.springease.demo.entity.Employee;
import com.springease.demo.entity.User;
import com.springease.demo.repository.EmployeeRepository;
import com.springease.demo.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataLoader(EmployeeRepository employeeRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.employeeRepository = employeeRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Seed Demo Users
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin Developer");
            admin.setEmail("admin@springease.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
        }

        // Seed Demo Employees
        if (employeeRepository.count() == 0) {
            createEmp("EMP-1001", "Rahul Sharma", "rahul.sharma@springease.io", "9876543210", "IT", 85000);
            createEmp("EMP-1002", "Priya Patel", "priya.patel@springease.io", "9812345678", "HR", 68000);
            createEmp("EMP-1003", "Amit Vikram", "amit.vikram@springease.io", "9765432109", "Finance", 92000);
            createEmp("EMP-1004", "Sneha Reddy", "sneha.reddy@springease.io", "9654321098", "Marketing", 74000);
            createEmp("EMP-1005", "Karan Malhotra", "karan.m@springease.io", "9543210987", "Sales", 71000);
        }
    }

    private void createEmp(String code, String name, String email, String phone, String dept, double salary) {
        Employee emp = new Employee();
        emp.setEmployeeCode(code);
        emp.setName(name);
        emp.setEmail(email);
        emp.setPhone(phone);
        emp.setDepartment(dept);
        emp.setSalary(salary);
        employeeRepository.save(emp);
    }
}
