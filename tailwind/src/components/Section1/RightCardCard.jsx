import React from 'react'

const RightCardCard = (props) => {
  return (
    <div className='relative w-7/22 h-108  rounded-4xl overflow-hidden shrink-0'>
        <img className='h-full w-full opacity-90 ' src={props.img} alt="" />

        <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between'>

            <h2 className='bg-white h-12 w-12 rounded-full flex justify-center items-center font-bold ' >{props.idx}</h2>

            <div className='text-base  text-shadow-2xs leading-normal mt-25 text-gray-100 drop-shadow-lg opacity-100 '> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique asperiores iste modi. Doloribus magnam voluptatibus iure necessitatibus?</div>

            <div className='flex justify-between text-white'>
                <button className='bg-blue-600 p-2 pr-20 rounded-4xl '>{props.satisfies}</button>
                
                <button className='bg-blue-600 rounded-4xl p-2 '> <i class="ri-arrow-right-line"></i></button>
            </div>

        </div>
        

    </div>
  )
}

export default RightCardCard

