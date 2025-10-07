import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({isOpenForm,setIsOpenForm}) => {
  return (
    <div className='flex justify-between px-4 bg-blue-400 py-3'>
       <Link to="/">SMS</Link>
       
       <div className='flex gap-2'>
        <Link to="/addForm"
        className='text-white font-semibold'>Add</Link>
        
        <Link to ="/dashboard"
        className='text-white font-semibold'>View</Link>
       </div>
    </div>
  )
}

export default Navbar