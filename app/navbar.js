"use client"
import React from 'react'
import Link from 'next/link'
import { signOut } from "next-auth/react"
import { useSession } from 'next-auth/react'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { finduser,log } from './dbactions'
import { useEffect, useState } from 'react'
// const inn=() => {
//   return(<Link href='/login-auth'><button  className='h-8 w-16 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Login</button></Link>)
// }

// const out=() => {
//   return(<button onClick={async ()=>{ await signOut({redirectTo:"/"})}} className='h-8 w-16 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Logout</button>)
// }


const Navbar = () => {
  const { data: session } = useSession()
  console.log(session)
  const [connect, setconnect] = useState("/error")
  const retrieveaddress = async () => {
    console.log("function is running")
    var result = await finduser()
    if (result != false) {
      console.log(result.user)
      setconnect(`/${result.user}`)
    }
   
  }
  useEffect(() => {
    const call=async () => {
      await retrieveaddress()
      log("link set")
    }
    call()


  }, [])



  const inn = () => {

    return (
      <div className='flex flex-row gap-2'>
        <Menu>
          <MenuButton className='bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl text-white font-semibold w-30 h-8 rounded'>My account</MenuButton>
          <MenuItems anchor="bottom">
            <MenuItem>
              <Link className="block   text-white bg-slate-900 w-30 text-center rounded-t h-10 pt-2 data-focus:bg-blue-100/55" href={connect}>
                Profile
              </Link>
            </MenuItem>
            <MenuItem>
              <Link className="block text-white bg-slate-900 w-30 text-center  h-10 pt-2 data-focus:bg-blue-100/55" href="/dashboard">
                Dashboard
              </Link>
            </MenuItem>
            <MenuItem>
              <a className="block text-white bg-slate-900 w-30 text-center rounded-b h-10 pt-2 data-focus:bg-blue-100/55" onClick={() => signOut({ redirectTo: "/" })}>
                SignOut
              </a>
            </MenuItem>
          </MenuItems>
        </Menu>
        <button onClick={() => signOut({ redirectTo: "/" })} className='h-8 w-16 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Log Out</button>
      </div>
    )
  }





  return (
    <div className='bg-slate-800  h-12 flex flex-row justify-between items-center px-4'>
      <div className='flex flex-row justify-center items-center '>
        <span><img src='/chaicycle.gif' alt="favicon.ico" className='w-10 h-10 object-contain' /></span>
        <Link href='/'><div className='text-white font-bold pt-1'>GetMeAChai</div></Link>
      </div>
      {session && inn()}
      {!session && <div className='flex flex-row'><Link href='/login-auth'><button className='h-8 w-16 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Login</button></Link></div>}
    </div>
  )
}

export default Navbar
