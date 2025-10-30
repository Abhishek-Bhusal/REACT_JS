import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    console.log(copyTask)
    setTask(copyTask)
  }




  return (
    <div className='h-screen lg:flex bg-black text-white ' >
      <form onSubmit={(e) => {
        e.preventDefault()

        const copyTask = [...task]
        copyTask.push({ title, detail })

        setTask(copyTask)

        setTitle('')
        setDetail('')
      }}
        className='flex gap-5 items-start  lg:w-1/2 flex-col p-10'>
        <h1 className='font-bold  text-3xl'>Add Notes</h1>
        <input
          type="text"
          placeholder='Enter Note Heading'
          className=' border-2 w-full h-15 rounded p-4 outline-none '
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <textarea
          type='text'
          placeholder='Write Note'
          className=' border-2 w-full h-40 rounded p-4 outline-none'
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value)
          }}
        />

        <button
          className='bg-white active:bg-gray-400 cursor-pointer text-black w-full h-15 font-semibold rounded outline-none'>
          Add Note</button>

      </form>
      <div className='p-10  lg:w-1/2 lg:border-l-2'>
        <h1 className='font-bold  text-3xl'>Recent Notes</h1>
        <div className='mt-5 flex h-[90%] flex-wrap gap-5 overflow-auto' >
          {task.map((elem, idx) => {
            return <div key={idx} className='h-55 w-40 bg-white rounded-2xl text-black p-3 flex justify-between flex-col gap-3'>
              <div className='flex flex-col gap-3'>
                <h3 className='font-semibold text-2xl leading-tight border-b'> {elem.title} </h3>
                <p className='leading-tight text-gray-500'>{elem.detail}</p>
              </div>
              <button className='w-full bg-red-500 rounded cursor-pointer active:scale-95'
                onClick={()=> {
                  deleteNote(idx)
                }}>Delete</button>
            </div>
          })}

        </div>
      </div>
    </div>
  )
}

export default App