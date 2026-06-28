import React from 'react'
import Login from './Pages/Login'
import Register from './Pages/Register'
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <div>
    <Register />
    <Toaster />
    </div>
  )
}

export default App