import CompleteTask from './CompleteTask'
import NewTask from './NewTask';
import AcceptTask from './AcceptTask';
import FailedTask from './FailedTask';

const TaskCard = (props) => {
  const status = props.status
  
  
  
  return (
    <div className='h-[90%] bg-[#3B9797] w-[24%] rounded-2xl shrink-0 px-5 py-4'>
      <div className='flex justify-between  '>
        <h2 className='bg-red-500 px-3 py-1 rounded capitalize'>{props.data.category}</h2>
        <h2 className='text-sm'>{props.data.date}</h2>
      </div>

      <div className='mt-5'>
      <h2 className='font-bold text-xl'> {props.data.title}</h2>
      <h4 className='mt-2 '>{props.data.description}</h4>
      </div>


        {
          status == 'newTask' ? <NewTask />
          : status == 'acceptTask' ? <AcceptTask/>
          : status == 'completedTask' ? <CompleteTask />
          : status == 'failedTask' ? <FailedTask />
          : null
        }
    </div>
  )
}

export default TaskCard