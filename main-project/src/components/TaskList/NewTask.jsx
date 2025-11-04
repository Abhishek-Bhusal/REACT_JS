import React from 'react'

const NewTask = () => {
  return (
    <div className='flex gap-3'>
        <button className='mt-2 bg-gray-600 px-3 py-1 rounded'>Mark Completed</button>
        <button className='mt-2 bg-gray-600 px-3 py-1 rounded'>Mark Failed</button>
    </div>
  )
}

export default NewTask