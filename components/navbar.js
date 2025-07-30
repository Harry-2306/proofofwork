import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className=' h-18  w-[70%]  mx-auto  bg-white flex flex-row  rounded-l-full rounded-r-full items-center px-6 justify-between'>
        <img src="/logo.svg" alt="" className='w-25 h-15 object-contain' />
        <Link className='h-[70%]' href="/generate"><button className='h-[100%] w-20 rounded text-center font-semibold text-white bg-black'>Generate</button></Link>
    </div>
  )
}

export default Navbar
