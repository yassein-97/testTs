import React from 'react'
import dish from "../assets/dish.png"
import logo from "../assets/logo.png"
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Sidbar() {
  let [isopen,setIsOpen] = useState(false);

  return (
    <>
    {/* <div className='md:hidden'> */}
    <div className={isopen?"hidden":"md:hidden"}>
      <i className="fa-solid fa-bars-staggered" onClick={()=>{setIsOpen(true)}}></i>
    </div>
    <div className={`fixed inset-0 bg-black/50 z-10 ${isopen?"md:hidden":"hidden"}`} onClick={()=>{setIsOpen(false)}}>

    </div>
      <div className={isopen?"bg-gray-100 fixed z-20 top-0 left-0 min-h-screen w-6/12 md:w-2/12 p-5 md:flex flex-col":"bg-gray-100 fixed top-0 left-0 min-h-screen w-2/12 p-5 hidden md:flex flex-col"}>
      {/* <div className='bg-gray-100 fixed top-0 left-0 min-h-screen w-2/12 p-5 hidden md:flex flex-col'> */}
        <img src={logo} alt="logo-img" />
        <ul>
          <li className='bg-orange-400 hover:bg-orange-500 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg shadow-orange-300/50 transition duration-300 mb-3'> <Link to="home" className='flex gap-3 items-center'><img src={dish} className='w-5' alt="dish-icon" /> Meals</Link></li>
          <li className='font-semibold px-6 py-3 rounded-2xl border-2 border-gray-400 mb-3' > <Link to="home" className='flex gap-3 items-center'><img src={dish} className='w-5' alt="dish-icon" /> Ingradients</Link> </li>
          <li className='font-semibold px-6 py-3 rounded-2xl border-2 border-gray-400 ' > <Link to="home" className='flex gap-3 items-center'><img src={dish} className='w-5' alt="dish-icon" /> Areas</Link> </li>
        </ul>
      </div>
    </>
  )
}
