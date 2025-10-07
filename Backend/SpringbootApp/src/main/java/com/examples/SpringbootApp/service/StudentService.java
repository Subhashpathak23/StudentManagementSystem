package com.examples.SpringbootApp.service;

import com.examples.SpringbootApp.dto.Student;
import com.examples.SpringbootApp.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public List<Student> getAllStudents(){
        return studentRepository.findAll();
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    public boolean removeStudent(Long id) {
        studentRepository.deleteById(id);
        return true;
    }

    public Student updateStudent(Long id, Student student) {
        Student existing  = studentRepository.findById(id).orElseThrow();
        existing.setName(student.getName());
        existing.setEmail(student.getEmail());
        existing.setCourse(student.getCourse());
        existing.setYop(student.getYop());
        studentRepository.save(existing);
        return student;
    }
}
