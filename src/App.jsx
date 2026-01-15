import { useState } from 'react'
import { BrowserRouter, Routes, Route,  } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import Student from './components/Student'
import Login from './components/form/login'
import SignUp from './components/form/Sigup'

function App() {
 

  return (
    <>
    

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Counter />} />
          <Route path="/cards" element={<Student />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sigup" element={<SignUp />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
