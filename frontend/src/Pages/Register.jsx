
import { useState } from 'react'
import { registerUser } from '../services/authApi'
import toast from "react-hot-toast"

const Register = () => {
    const [Name,setName] = useState("")
    const [Email,setEmail] = useState("")
    const [Password,setPassword] = useState("")
    

    const handleSubmit = async(e)=>{
        e.preventDefault()
        const data = {
        username: Name,
        email: Email,
        password: Password
        }
        try{
            const response = await registerUser(data)
            toast.success(response.message)
        }catch(err){
            toast.error(err.response?.data?.message || "registeration Failed")
        }
        
        
    }

  return (
    <div className = "h-screen flex items-center justify-center ">
     <div className = "h-160 w-140 rounded-2xl  bg-white shadow-lg p-8 border-2 border-gray-300">
        <h1 className = "text-2xl font-bold mb-4 text-center">Welcome to Support IQ</h1>
      <p className = "text-gray-600 text-center">Please fill out the form to create an account.</p>
      <form onSubmit={handleSubmit}>
        <input value={Name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder="Enter your Username" className = "w-full p-2 border border-gray-300 rounded mb-4" />
        <input value={Email} onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Enter your Email" className = "w-full p-2 border border-gray-300 rounded mb-4" />
        <input value={Password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder="Enter your Password" className = "w-full p-2 border border-gray-300 rounded mb-4" />
        <button type="submit" className = "w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Register</button>
    

      </form>
     </div>
       
     
      
    </div>
  )
}

export default Register