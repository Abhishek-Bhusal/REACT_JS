import React from 'react'
import RightCardCard from './RightCardCard'

const RightCard = (props) => {
  
  return (
    <div id='right' className=' h-120 w-7/10 flex rounded-4xl flex-nowrap  gap-9 p-4 pl-0 overflow-x-auto '>

      {props.users.map(function(users, idx) {
        return <RightCardCard img={users.img} text={users.text} satisfies={users.satisfies} idx={idx+1} />
      })}
      
    </div>
  )
}

export default RightCard