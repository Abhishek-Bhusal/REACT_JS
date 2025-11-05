import React from 'react'
import TaskCountList from './TaskCountList'

const TaskList = ({data}) => {
  if (!data || !data.taskCount) return null;
  
  return (
    <div className='px-9 py-6 gap-5 flex'>
        <TaskCountList taskCount ={data.taskCount.newTask} task='New Task' />
        <TaskCountList taskCount ={data.taskCount.completed} task='Completed Tasks'/>
        <TaskCountList taskCount ={data.taskCount.active} task='Accepted Tasks'/>
        <TaskCountList taskCount ={data.taskCount.failed} task='Failed Tasks'/>
    </div>
  )
}

export default TaskList