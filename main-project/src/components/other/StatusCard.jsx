import React from 'react'

const StatusCard = () => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          <span className="text-white font-semibold">Abhishek</span>
          <span className="text-gray-500">-</span>
          <span className="text-gray-300">Make UI design</span>
        </div>
        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
          In Progress
        </span>
      </div>
    </div>
  );
}

export default StatusCard