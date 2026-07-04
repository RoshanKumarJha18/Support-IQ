import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { loginUser } from '../services/authApi'
import toast from 'react-hot-toast'


const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e)=>{
    e.preventDefault();
    const data = {
      email: email,
      password: password
    }
    try{
      const response = await loginUser(data)
      toast.success(response.message)
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed")
    }
    
  }
  
  
  return (
    <div className='h-screen w-full font-sh2  bg-black text-white flex items-center justify-center'>
      <div className='p-3'>
        <h1 className='text-5xl font-bold mb-3 '>Sign In</h1>
        <h2 className='text-2xl mb-6'>New user? <span className='text-orange-600'><Link to='/register'>Create an account</Link></span></h2>
        <form onSubmit = {handleSubmit}>
          <input 
            type="text" 
            placeholder='Enter Your Email' 
            className='w-full p-3 rounded-xl mb-6 border border-white/20 text-white placeholder:text-gray-300 outline-none focus:border-white focus:ring-2 focus:ring-blue-400/30' 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder='enter your Password' 
            className='w-full p-3 rounded-xl mb-6 border border-white/20 text-white placeholder:text-gray-300 outline-none focus:border-white focus:ring-2 focus:ring-blue-400/30'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type='submit' className='w-full py-3 rounded-xl bg-orange-500/80 hover:bg-orange-600 text-white font-semibold transition-all duration-300 hover:scale-[1.02]'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login