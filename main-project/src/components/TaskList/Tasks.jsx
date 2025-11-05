import React from 'react'
import TaskCard from './TaskCard'

const Tasks = ({data}) => {

console.log(data);


  return (
    <div
     id='tasks'
     className=' gap-5 h-[56%] flex items-center px-5 overflow-x-auto'>
      
      
      
        {data.tasks.map((elem,idx)=> {
          if(elem.active) {
            return <TaskCard status='acceptTask' key={idx} data={elem}/>
          }
          if(elem.newTask) {
            return <TaskCard status='newTask' key={idx} data={elem}/>
          }
           if(elem.completed) {
            return <TaskCard status='completedTask' key={idx} data={elem}/>
          }
           if(elem.newTask) {
            return <TaskCard status='failedTask'key={idx} data={elem}/>
          }

        })}

        
   
    </div>
  )
}

export default Tasks