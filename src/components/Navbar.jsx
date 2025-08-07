import React from 'react'
import '../App.css'

const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
      <div className="mx-auto flex justify-between items-center px-4 h-14 w-full max-w-5xl">
        <div className='flex items-center'>
          <img src="/logo3.png" alt="" className='h-10' />
          <div className="logo font-bold text-2xl">
            Pass
            <span className="text-green-500">OP</span>
          </div>
        </div>
        <button className='bg-green-700 hover:bg-green-800 p-1.5 rounded-full cursor-pointer'>
          <a href="https://github.com/" target='_blank' className='flex gap-2 items-center'>
            <img src="/icons/github.png" alt="GitHub" className='invert w-9 rounded-full hover:shadow-md shadow-white' />
            <span className='font-bold'>GitHub</span>
          </a>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
