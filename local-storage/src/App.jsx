import axios from 'axios'
import { useEffect, useState } from 'react'

const App = () => {

  const [data, setData] = useState(0)
  const [data2, setData2] = useState(0)
  
  useEffect(() => {
    console.log("Data 1 is changing")
  },[data])

  useEffect(() => {
    console.log("Data 2 is changing")
  },[data2])
  

  return (
    <div>
      <h1>Data 1 - {data}</h1>
      <h1>Data 2 - {data2}</h1>
      <button onClick={() => {
        setData(data+1)
      }}>Data1</button>

      <button onClick={() => {
        setData2(data2-1)
      }}>Data2</button>
      
      
    </div>
  )
}

export default App