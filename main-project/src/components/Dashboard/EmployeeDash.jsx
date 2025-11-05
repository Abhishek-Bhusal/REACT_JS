import React from 'react'
import Header from '../other/header'
import TaskList from '../other/TaskList'
import Tasks from '../TaskList/Tasks'

const EmployeeDash = ({data, setUser}) => {
  
  
  
  return (
    <div className='bg-[#1c1c1c] h-screen'>
    <Header setUser = {setUser} data={data}/>
    <TaskList data = {data} />
    <Tasks data={data}/>
    </div>
  )
}

export default EmployeeDash