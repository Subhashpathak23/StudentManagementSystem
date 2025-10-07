import axios from 'axios';
import React from 'react'

const Form = ({formData, setFormData, students, setStudents, editIdx, setEditIdx, setIsEditing}) => {
    const handleChange = (e)=>{
      const {name,value} = e.target;
      setFormData((prev)=>({
        ...prev,
        [name] : value
      }))
    }

    const handleSubmit = (e)=>{
        e.preventDefault();
        console.log(formData)
        const updateStudent = [...students]
        
        if(editIdx!==null){
          // updateStudent[editIdx] = formData
          // setEditIdx(null)
          // setIsEditing(null)

          axios.put(`http://localhost:8080/students/update/${formData.id}`, formData)
          .then(res=>{
            const updateStudent = [...students]
            updateStudent[idx] = res.data
            setStudents(updateStudent)
            setEditIdx(null)
          })
          .catch(err=>console.error(err)
          )
        }
        else{
          //  updateStudent.push(formData)
          axios.post('http://localhost:8080/students/addStudent', formData)
          .then(res=> {
            setStudents([...students], res.data)
          })
          .catch(err=> console.error(err)
          )
        }
        localStorage.setItem("students" ,JSON.stringify(updateStudent))
        setStudents(updateStudent)
        
        setFormData({
            fullname:"",
            email:"",
            yop:"",
            course:""
        })
    }


  return (
    <div className='shadow-black shadow-md w-[50%] m-auto mt-4 p-2'>
        <div className='flex justify-between'>
            <p className='font-semibold'>Form</p>
            <button className='bg-red-400 px-3'>close</button>
        </div>
        <form onSubmit={handleSubmit}>
            <div className='flex flex-col gap-2 px-2 py-2'>
                <div>
                 <div className='flex flex-col'>
                   <label htmlFor="name">Fullname</label>
                   <input onChange={handleChange}
                   value={formData.fullname}
                    className='outline-indigo-300 border-2'
                    type="text" name='fullname'/>
                 </div>

                 <div className='flex flex-col'>
                   <label htmlFor="email">Email</label>
                   <input onChange={handleChange}
                   value={formData.email}
                   className='outline-indigo-300 border-2'
                   type="text" name='email'/>
                 </div>

                 <div className='flex flex-col'>
                   <label htmlFor="yop">Year of Passing</label>
                   <input onChange={handleChange}
                   value={formData.yop}
                   className='outline-indigo-300 border-2'
                   type="year" name='yop'/>
                 </div>

                 <div className='flex flex-col'>
                   <label htmlFor="course">Course</label>
                   <input onChange={handleChange}
                   value={formData.course}
                   className='outline-indigo-300 border-2'
                   type="text" name='course'/>
                 </div>
                </div>

                <div className='flex justify-between'>
                  <div>
                    <button className='bg-blue-400 px-3'>Submit</button>
                  </div>
                  <div>
                    <button className='bg-gray-300 px-3'>Reset</button>
                  </div>
                </div>
            </div>
        </form>
    </div>
  )
}

export default Form
