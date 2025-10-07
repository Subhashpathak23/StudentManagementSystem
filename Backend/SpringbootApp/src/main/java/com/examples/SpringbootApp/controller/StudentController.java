package com.examples.SpringbootApp.controller;

import com.examples.SpringbootApp.dto.Student;
import com.examples.SpringbootApp.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/students")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @GetMapping("/getStudents")
    public List<Student> getAllStudents(){
        return studentService.getAllStudents();
    }

    @PostMapping("/addStudent")
    public Student saveStudent(@RequestBody Student student){
        return studentService.saveStudent(student);
    }

    @PutMapping("update/{id}")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student student){
           return studentService.updateStudent(id,student);
    }

    @DeleteMapping("/removeStudent/{id}")
    public boolean removeStudent(@PathVariable Long id){
       return studentService.removeStudent(id);
    }



}
