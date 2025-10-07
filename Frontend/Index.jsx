import React, { useEffect, useState } from 'react'
import axios from "axios";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'
import Dashboard from './Dashboard';
import Form from './Form';

const Index = () => {
      const [students, setStudents] = useState(
        JSON.parse(localStorage.getItem("students")) || []
      )   
  
       useEffect(() => {
       axios.get("http://localhost:8080/students/getStudents")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
       }, [students]);

      const [isEditing, setIsEditing] = useState(null)
      const [editIdx, setEditIdx] = useState(null)

     const [isOpenForm, setIsOpenForm] = useState(false)
     const [formData, setFormData] = useState({
      fullname:"",
      email:"",
      yop:"",
      course:""
     })

   
  return (
    <div>
      <Navbar openForm={isOpenForm} setIsOpenForm = {setIsOpenForm} />
      <Routes>
        <Route path='/dashboard'element={
          <Dashboard students={students} setStudents={setStudents}
          formData={formData} setFormData={setFormData}
          editIdx={editIdx} setEditIdx={setEditIdx}
          isEditing={isEditing} setIsEditing={setIsEditing}
          />}/>
        
        <Route path='/addForm' element={
          <Form students={students} setStudents={setStudents}
          formData={formData} setFormData={setFormData}
          editIdx={editIdx} setEditIdx={setEditIdx}
          isEditing={isEditing} setIsEditing={setIsEditing}
          />}/>

      </Routes>
    </div>
  )
}

export default Index