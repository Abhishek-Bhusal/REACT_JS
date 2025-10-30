import React from 'react'
import Navbar from './components/Section1/navbar'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const App = () => {
  const users = [
    {
      img : "https://i.pinimg.com/736x/1c/32/87/1c328761cabc0700ea58ef00a35845d3.jpg",
      text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique asperiores iste modi. Doloribus magnam voluptatibus iure necessitatibus?",
      satisfies : "Satisfied"
    },
    {
      img : "https://i.pinimg.com/236x/e6/92/15/e692151bfc86c7d523697aa0dbd1a5d0.jpg",
      text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique asperiores iste modi. Doloribus magnam voluptatibus iure necessitatibus?",
      satisfies : "Underserved"
    },
    {
      img : "https://img.freepik.com/premium-photo/attractive-ceo-businesswoman-feeling-positive-cheerful-modern-office-background-aesthetic-style_898891-286.jpg",
      text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique asperiores iste modi. Doloribus magnam voluptatibus iure necessitatibus?",
      satisfies : "best"
    },
    {
      img : "https://i.pinimg.com/736x/3a/7f/19/3a7f1994a5f9b106fbc892624d50c06a.jpg",
      text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Similique asperiores iste modi. Doloribus magnam voluptatibus iure necessitatibus?",
      satisfies : "Underbanked"
    }
  ]
  return (
    <>
    <Section1 users={users}/>
    <Section2 />
    </>
  )
}

export default App