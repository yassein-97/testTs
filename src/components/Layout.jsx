import React from 'react'
import Footer from './Footer'
import Sidbar from './Sidbar'
import { Outlet } from 'react-router-dom'



export default function Layout() {
  return (
    <>
        <div className='flex flex-wrap flex-col md:flex-row'>
            <div className='flex-2'>
                <Sidbar/>
            </div>
            <div className='flex-10'>
                <Outlet/>
            </div>
        </div>
        <Footer/>
    </>
  )
}
