import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Contact from './pages/contact'
import About from './pages/about'
import Home from './components/Home'
import {Routes, Route} from 'react-router-dom'

const App = () => {
  return (
    <div className='bg-black h-screen text-white'>
      <Navbar/>
       <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
     
    </div>
  )
}

export default App