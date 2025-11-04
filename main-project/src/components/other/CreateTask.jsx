import React from 'react'

const CreateTask = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 flex items-center px-6 py-2 w-[41%]">
            <div className="bg-gray-900 rounded-xl shadow-2xl px-6 py-3 w-full max-w-lg border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Create New Task</h2>

                <div className="space-y-2.5">
                    {/* Task Title */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                            Task Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            className="w-full px-3 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="Make a UI design"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                            Description
                        </label>
                        <textarea
                            id="description"
                            rows="3"
                            maxLength="500"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                            placeholder="Detailed description of task (max 500 words)"
                        ></textarea>
                       
                    </div>

                    {/* Date */}
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
                            Date
                        </label>
                        <input
                            type="date"
                            id="date"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        />
                    </div>

                    {/* Assign To */}
                    <div>
                        <label htmlFor="assignTo" className="block text-sm font-medium text-gray-300 mb-2">
                            Assign To
                        </label>
                        <input
                            type="text"
                            id="assignTo"
                            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            placeholder="Enter name or email"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                            Category
                        </label>
                        <select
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

                    {/* Submit Button */}
                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Create Task
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CreateTask