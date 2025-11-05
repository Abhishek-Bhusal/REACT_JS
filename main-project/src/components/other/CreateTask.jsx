import React, { useState } from 'react'

const CreateTask = () => {

    const [taskTitle, setTaskTitle] = useState('')
    const [description, setDescription] = useState('')
    const [date, setDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')
    const [task, setTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()
        setTask({taskTitle,description,date,category,active:false,newTask:true,completed:false,failed:false})
        
        const data = JSON.parse(localStorage.getItem('employees'))
        

        data.forEach((elem) => {
            if(assignTo == elem.name) {
                elem.tasks.push(task)
                elem.taskCount.active = 2;
            }
            
        });
        localStorage.setItem('employees',JSON.stringify(data))
        setAssignTo('')
        setCategory('')
        setDate('')
        setDescription('')
        setTaskTitle('')

    }
    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 flex items-center px-6 py-2 lg:w-[41%]">
            <form
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className="bg-gray-900 rounded-xl shadow-2xl px-6 py-3 w-full  border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Create New Task</h2>

                <div className="space-y-2.5">
                    <div>
                        <label 
                        htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                            Task Title
                        </label>
                        <input
                            value={taskTitle}
                            onChange={(e)=>{
                            {taskTitle}
                            setTaskTitle(e.target.value)
                        }}
                            type="text"
                            id="title"
                            className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="Make a UI design"
                        />
                    </div>

                    <div>
                        <label 
                        htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                            Description
                        </label>
                        <textarea
                        value={description}
                        onChange={(e)=>{
                            setDescription(e.target.value)
                        }}
                            id="description"
                            rows="3"
                            maxLength="500"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                            placeholder="Detailed description of task (max 500 words)"
                        ></textarea>

                    </div>

                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
                            Date
                        </label>
                        <input
                        value={date}
                        onChange={(e)=>{
                            setDate(e.target.value)
                        }}
                            type="date"
                            id="date"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        />
                    </div>


                    <div>
                        <label 
                       
                        htmlFor="assignTo" className="block text-sm font-medium text-gray-300 mb-2">
                            Assign To
                        </label>
                        <input
                        value={assignTo}
                        onChange={(e)=>{
                            setAssignTo(e.target.value)
                        }}
                            type="text"
                            id="assignTo"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="Enter name or email"
                        />
                    </div>

                    <div>
                        <label 
                        
                        htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                            Category
                        </label>
                        <select
                        value={category}
                        onChange={(e)=>{
                            setCategory(e.target.value)
                        }}
                            id="category"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        >
                            <option value="">Select a category</option>
                            <option value="design">Design</option>
                            <option value="development">Development</option>
                            <option value="marketing">Marketing</option>
                            <option value="testing">Testing</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Create Task
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateTask