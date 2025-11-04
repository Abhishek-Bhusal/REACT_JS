import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDash from './components/Dashboard/EmployeeDash'
import AdminDash from './components/Dashboard/AdminDash'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState('')
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const authData = useContext(AuthContext)

  // useEffect(() => {
  //   const loggedInUser = localStorage.getItem('loggedInUser')

  //   if (loggedInUser) {
  //     setUser(loggedInUser.role)
  //   }
  // }, [authData])

  const handleLogin = (email, password) => {
    if (email == "admin@123" && password == '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (authData) {
      const employee = authData.employees.find((e) => email == e.email && password == e.password)
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee' }))
      }
    } else {
      alert("Wrong crediantials")
    }
  }


 

  return (
    <>

      {!user ? (
        <Login handleLogin={handleLogin} />
      ) : user === 'admin' ? (
        <AdminDash setUser={setUser} />
      ) : user === 'employee' ? (
        <EmployeeDash data={loggedInUserData} />
      ) : null}

      




    </>
  )
}

export default App