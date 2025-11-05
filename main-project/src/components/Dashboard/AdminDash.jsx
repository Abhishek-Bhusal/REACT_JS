import React, { useContext } from 'react'
import CreateTask from '../other/CreateTask'
import StatusCard from '../other/StatusCard'
import Header from '../other/header'
import { AuthContext } from '../../context/AuthProvider'

const AdminDash = (props) => {
    const authData = useContext(AuthContext)

    return (
        <> <Header data={props.data} setUser={props.setUser} />
            <div className='sm:flex'>

                <CreateTask />
                <div id='status' className='w-[60%] h-screen overflow-auto bg-linear-to-br from-gray-900 via-black to-gray-900 p-6 space-y-3'>
                    <div className='flex justify-between'>
                        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded">
                            Name
                        </span>
                        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded">
                            New Task
                        </span>
                        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded">
                            Active
                        </span>
                        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded">
                            Completed
                        </span>
                        <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded">
                            Failed
                        </span>
                    </div>
                    {authData.employees.map((elem, idx) => {

                        return <StatusCard key={idx} data={elem} />
                    })}

                </div>
            </div>
        </>
    )
}

export default AdminDash