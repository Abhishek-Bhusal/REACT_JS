import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const StatusCard = ({data}) => {
 
  
  return (
    
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 shadow-lg">
      
      <div className="flex items-center justify-between">
       
          <span className="text-gray-300 w-1/30">{data.name}</span>
          <span className="text-gray-300">{data.taskCount.newTask}</span>
          <span className="text-gray-300">{data.taskCount.active}</span>
        
          <span className="text-gray-300">{data.taskCount.completed}</span>
          <span className="text-gray-300">{data.taskCount.failed}</span>
      </div>
      </div>
    
  );
}

export default StatusCard