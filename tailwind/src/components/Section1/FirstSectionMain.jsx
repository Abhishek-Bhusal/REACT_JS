import React from 'react'
import LeftCard from './LeftCard'
import RightCard from './RightCard'

const FirstSectionMain = (props) => {
  return (
    <div className='p-10 flex gap-8 pt-8'>
      <LeftCard />
      <RightCard users={props.users} />
    </div>
  )
}

export default FirstSectionMain