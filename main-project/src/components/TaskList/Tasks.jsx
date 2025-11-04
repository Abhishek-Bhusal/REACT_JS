import React from 'react'
import TaskCard from './TaskCard'

const Tasks = () => {
  return (
    <div
     id='tasks'
     className=' gap-5 h-[56%] flex items-center px-5 overflow-x-auto'>
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
    </div>
  )
}

export default Tasks