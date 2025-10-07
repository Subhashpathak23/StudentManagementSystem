import React, { useEffect, useState } from 'react'
import axios from "axios";
import Form from './Form'

const Dashboard = ({formData, setFormData, students, setStudents, editIdx,setEditIdx,isEditing,setIsEditing}) => {
  

 
  const handleEdit = (idx)=>{
     setIsEditing(true)
     const updateStudent = [...students]
     setFormData(updateStudent[idx])
     setEditIdx([idx])
  }

  const handleDelete = (id,idx)=>{
    axios.delete(`http://localhost:8080/students/removeStudent/${id}`, formData)
    .then(()=>{
      const updateStudent = [...students]
      updateStudent.splice(idx,1)
      setStudents(updateStudent)
    })
    .catch(err=>console.error(err)
    )
  }

  return (
    <div className='w-[98%] border-2 m-auto px-1 py-2'>
        
        {isEditing &&
         <div>
          <Form students={students} setStudents={setStudents}
          formData={formData} setFormData={setFormData}
          editIdx={editIdx} 
          setEditIdx={setEditIdx}
          setIsEditing={setIsEditing}
          />     
         </div>
        }

        <div className='flex justify-between'>
          <div>Students Data</div>
          <div>Total: {students.length}</div>
        </div>

        <table className='w-full'>
          <thead>
            <tr className='text-center'>
              <th>S.N.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Year of Passing</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student,idx)=>{
              return(
              <tr className='text-center'
               key={idx}>
                <td className='w-1/12'>{student.id}</td>
                <td className='w-3/12'>{student.fullname}</td>
                <td className='w-3/12'>{student.email}</td>
                <td className='w-2/12'>{student.yop}</td>
                <td className='w-1/12'>{student.course}</td>
                <td className='w-2/12'>
                  <div className='flex gap-2 justify-center'>
                    <div>
                      <button onClick={()=>handleEdit(idx)}
                       className='bg-blue-400 px-3'>Edit</button>
                    </div>
                    <div>
                      <button onClick={()=>handleDelete(student.id,idx)}
                       className='bg-red-400 px-3'>Delete</button>
                    </div>
                  </div>
                </td>
              </tr>
            )})}
          </tbody>
        </table>
    </div>
  )
}

export default Dashboard