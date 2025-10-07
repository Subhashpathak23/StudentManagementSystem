package com.examples.SpringbootApp.dto;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String fullname;
    private String email;
    private Integer yop;
    private String course;

    public Student(){}

    public Student(String fullname, String email, Integer yop, String course){
        this.fullname = fullname;
        this.email = email;
        this.yop = yop;
        this.course = course;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String fullname) {
        this.fullname = fullname;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setYop(Integer yop) {
        this.yop = yop;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return fullname;
    }

    public String getEmail() {
        return email;
    }

    public Integer getYop() {
        return yop;
    }

    public String getCourse() {
        return course;
    }

    @Override
    public String toString() {
        return "Student{" +
                "id=" + id +
                ", name='" + fullname + '\'' +
                ", email='" + email + '\'' +
                ", yop='" + yop + '\'' +
                ", course='" + course + '\'' +
                '}';
    }
}
