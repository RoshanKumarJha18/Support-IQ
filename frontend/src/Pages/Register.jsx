
import { useState } from 'react'
import { registerUser } from '../services/authApi'
import toast from "react-hot-toast"
import { Link } from 'react-router-dom'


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
    <div className="relative min-h-screen font-sh2 overflow-hidden">

  {/* Blurred Background */}
  <div
    className="
      absolute inset-0
      bg-black
      bg-cover
      bg-bottom
      blur-md
      scale-110
    "
  ></div>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Content */}
  <div className="relative flex min-h-screen items-center justify-center">
    <div
      className="
        w-[560px]
        rounded-3xl
       
    
        p-10
      "
    >
      <h1 className="text-5xl font-bold text-white ">
        Sign Up
      </h1>

      <p className="text-gray-200 text-2xl mt-2 mb-8">
        Already have an account? <span className='text-orange-600'><Link to='/login'>Sign In</Link></span>
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          value={Name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter your Username"
          className="w-full p-3 rounded-xl  border border-white/20 text-white placeholder:text-gray-300 outline-none focus:border-white focus:ring-2 focus:ring-blue-400/30"
        />

        <input
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Enter your Email"
          className="w-full p-3 rounded-xl border border-white/20 text-white placeholder:text-gray-300 outline-none focus:border-white focus:ring-1 focus:ring-blue-400/30"
        />

        <input
          value={Password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Enter your Password"
          className="w-full p-3 rounded-xl border border-white/20 text-white placeholder:text-gray-300 outline-none focus:border-white focus:ring-2 focus:ring-blue-400/30"
        />

 <div className='flex items-center gap-3'>     <input
    type="checkbox"
    id="terms"
    className="h-4 w-4 accent-orange-500 cursor-pointer"
  />

  <label
    htmlFor="terms"
    className="text-sm text-white cursor-pointer"
  >
    I accept the{" "}
    <span className="text-blue-300 hover:underline">
      Terms & Conditions
    </span>
  </label></div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-orange-500/80 hover:bg-orange-600 text-white font-semibold transition-all duration-300 hover:scale-[1.02]"
        >
          Register Now
        </button>
      </form>
    </div>
  </div>
</div>
  );
}

export default Register