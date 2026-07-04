import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='absolute left-0 top-0 z-[999] flex w-full items-center justify-between bg-transparent px-10 py-4 text-white sm:px-8 lg:px-12'>
      <div className='w-3 cursor-pointer select-none text-4xl font-bold'>
        <h1 className='font-sh4'>
          Support <span className='text-orange-500'>IQ</span>
        </h1>
      </div>
      <div className=' font-sh1 font-bold tracking-widest flex gap-6   sm:gap-10'>
        <a href="#home" className='transition hover:text-orange-400'>Home</a>
        <a href="#about" className='transition hover:text-orange-400'>About</a>
        <a href="#contact" className='transition hover:text-orange-400'>Contact</a>
      </div>
      <div>
        <h1 className=' font-sh1 font-bold  transition hover:text-orange-400'>
          <Link to='/login'>Sign In</Link>
        </h1>
      </div>
    </div>
  )
}

export default Navbar