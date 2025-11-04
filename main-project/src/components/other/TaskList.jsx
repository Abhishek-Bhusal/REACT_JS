import React from 'react'
import TaskCountList from './TaskCountList'

const TaskList = () => {
  return (
    <div className='px-9 py-6 gap-5 flex'>
        <TaskCountList />
        <TaskCountList />
        <TaskCountList />
        <TaskCountList />
    </div>
  )
}

export default TaskList