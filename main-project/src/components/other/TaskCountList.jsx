import React from 'react'

const TaskCountList = (props) => {
  
  
  
  return (
    <div  className='bg-[#1A2A4F]  w-[25%] rounded-2xl'>
        <div className='py-5 px-7 text-white'>
            <h2 className='text-3xl'>{props.taskCount}</h2>
            <h3 className='text-2xl'>{props.task}</h3>
        </div>
    </div>
  )
}

export default TaskCountList