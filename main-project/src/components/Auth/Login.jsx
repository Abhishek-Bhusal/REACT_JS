import React, { useState } from 'react'

const Login = ({handleLogin}) => {


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const SubmitHandler = (e)=>{
        e.preventDefault();
        handleLogin(email,password)
        setEmail('');
        setPassword('');
    }
  return (
        <div className="min-h-screen bg-linear-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-gray-800">

                <h1 className="text-4xl font-bold text-gray-800 text-center mb-8">Login</h1>

                <form 
                onSubmit={SubmitHandler}
                className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                            Email
                        </label>
                        <input
                            required
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e)=>{
                                setEmail(e.target.value)
                            }}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        <input
                            required
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e)=>{
                                setPassword(e.target.value)
                            }}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 cursor-pointer"
                            />
                            <span className="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>

                        <button className="text-sm text-red-400 hover:text-red-500 font-medium">
                            Forgot password?
                        </button>
                    </div>

                    <button
                        className="w-full bg-linear-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 rounded-lg hover:from-purple-700 hover:to-pink-600 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login