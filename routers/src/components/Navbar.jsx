import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center bg-cyan-900 py-5 px-8'>
        <h2 className='text-2xl'>Abhishek</h2>
        <div className='flex gap-5'>
            <Link to='/'>Home</ Link>
            <Link to='/about'>About</ Link>
            <Link to='/contact'>Contact</ Link>
        </div>
    </div>
  )
}

export default Navbar