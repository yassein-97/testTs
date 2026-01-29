import React from 'react'
import logo from "../assets/logo.png"

export default function Footer() {
  return (
    <>
      <div className='relative z-50 bg-white p-10'>
        <div className='flex justify-between items-center text-4xl'>
          <p className='flex items-center gap-2'> <img src={logo} className='w-20' alt="logo-img" />Recipe</p>
          <p className='text-blue-600'>Route</p>
        </div>
         <hr className='text-gray-400'/>
         <div>
          <p className='text-center text-gray-500 mb-0 mt-5'>© 2025 Nagy Osama™. All Rights Reserved.</p>
         </div>
      </div>
    </>
  )
}
