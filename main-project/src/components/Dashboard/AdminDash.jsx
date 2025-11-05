import React from 'react'
import CreateTask from '../other/CreateTask'
import StatusCard from '../other/StatusCard'
import Header from '../other/header'

const AdminDash = (props) => {
    return (
        <> <Header data={props.data} />
        <div className='flex'>
       
        <CreateTask />
        <div id='status'className='w-[60%] h-screen overflow-auto bg-linear-to-br from-gray-900 via-black to-gray-900 p-6 space-y-3'>
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
            <StatusCard />
        </div>
        </div>
        </>
    )
}

export default AdminDash