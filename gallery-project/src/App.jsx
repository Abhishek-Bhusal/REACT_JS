import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [user, setUser] = useState([])
  const [index, setIndex] = useState(1)

  const fun = async () => {


    const respone = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=8`);

    setUser(respone.data)

    console.log(respone.data)

  }

  let printData = "No User Available"

  useEffect(() => {
    fun()
  }, [index])

  if (user.length > 0) {
    printData = user.map((elem, idx) => {
      return <div key={idx}>
        <a href={elem.url}>
          <div className=' overflow-hidden'>
            <img src={elem.download_url} alt=""
              className=' h-60 w-70 object-cover rounded-2xl' />
            <h1>{idx + 1} {elem.author}</h1>
          </div>
        </a>
      </div>
    })
  }


  return (
    <div className='bg-black h-screen px-20 overflow-auto text-white '>
      <div className='flex flex-wrap gap-5'>
        {printData}
      </div>

      <div className='flex gap-5 justify-center mt-5'>
        <button className='bg-amber-500 px-5 py-2 rounded active:scale-95 text-bold text-xl cursor-pointer'
          onClick={() => {
            if (index > 1)
              setIndex(index - 1)
          }}>Prev</button>
        <h1 className='text-2xl bg-gray-500 py-2 px-5 rounded'>{index}</h1>
        <button className='bg-amber-500 px-5 py-2 rounded text-bold text-xl active:scale-95 cursor-pointer'
          onClick={() => {
            if (index < 4)
              setIndex(index + 1)
          }}>Next</button>
      </div>
    </div>

  )
}

export default App