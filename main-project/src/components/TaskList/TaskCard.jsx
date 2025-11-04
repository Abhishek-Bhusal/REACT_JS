import React from 'react'
import CompleteTask from './CompleteTask'

const TaskCard = () => {
  return (
    <div className='h-[90%] bg-[#3B9797] w-[24%] rounded-2xl shrink-0 px-5 py-4'>
      <div className='flex justify-between  '>
        <h2 className='bg-red-500 px-3 py-1 rounded'>High</h2>
        <h2 className='text-sm'>11 Nov 2025</h2>
      </div>

      <div className='mt-5'>
      <h2 className='font-bold text-xl'> Do Your Homwork</h2>
      <h4 className='mt-2 '>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis quae, ipsum dolore minus molestias voluptates.</h4>
      </div>

      <CompleteTask />
    </div>
  )
}

export default TaskCard