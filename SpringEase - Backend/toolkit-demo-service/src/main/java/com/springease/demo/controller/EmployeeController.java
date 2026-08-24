package com.springease.demo.controller;

import com.springease.demo.entity.Employee;
import com.springease.demo.repository.EmployeeRepository;
import com.springease.response.ApiResponse;
import com.springease.response.exception.ResourceNotFoundException;
import com.springease.validation.annotation.Phone;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/demo/employees")
public class EmployeeController {

    private final EmployeeRepository employeeRepository;

    public EmployeeController(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public static class EmployeeRequest {
        @NotBlank public String employeeCode;
        @NotBlank public String name;
        @NotBlank @Email public String email;
        @Phone public String phone;
        @NotBlank public String department;
        @Min(1) public double salary;
    }

    @GetMapping
    public ApiResponse<List<Employee>> getAllEmployees() {
        return ApiResponse.success("Employees retrieved successfully", employeeRepository.findAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Employee> getEmployeeById(@PathVariable("id") Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee with ID " + id + " not found"));
        return ApiResponse.success("Employee retrieved successfully", employee);
    }

    @PostMapping
    public ApiResponse<Employee> createEmployee(@Valid @RequestBody EmployeeRequest request) {
        Employee employee = new Employee();
        employee.setEmployeeCode(request.employeeCode);
        employee.setName(request.name);
        employee.setEmail(request.email);
        employee.setPhone(request.phone);
        employee.setDepartment(request.department);
        employee.setSalary(request.salary);

        Employee saved = employeeRepository.save(employee);
        return ApiResponse.success("Employee created successfully", saved, 201);
    }

    @PutMapping("/{id}")
    public ApiResponse<Employee> updateEmployee(@PathVariable("id") Long id, @Valid @RequestBody EmployeeRequest request) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee with ID " + id + " not found"));

        employee.setEmployeeCode(request.employeeCode);
        employee.setName(request.name);
        employee.setEmail(request.email);
        employee.setPhone(request.phone);
        employee.setDepartment(request.department);
        employee.setSalary(request.salary);

        Employee updated = employeeRepository.save(employee);
        return ApiResponse.success("Employee updated successfully", updated);
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteEmployee(@PathVariable("id") Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee with ID " + id + " not found"));

        employeeRepository.delete(employee);
        return ApiResponse.success("Employee deleted successfully", null);
    }
}
