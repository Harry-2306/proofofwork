import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='h-16 bg-purple-500 flex flex-row text-white justify-between items-center px-2'>
      <div className='font-bold  text-2xl'>BitLinks</div>
      <div className='flex flex-row gap-8'>
        <Link href="/"><div>Home</div></Link>
        <Link href="/"><div>Contact</div></Link>
        <Link href="/shorten"><div>Shorten</div></Link>
        <Link href="/"><div>About</div></Link>
        <Link href="/"><div className='bg-purple-300 rounded-lg w-18 text-center font-bold'>Try now</div></Link>
        <Link href="/"><div className='bg-purple-300 rounded-lg w-16 text-center font-bold'>Github</div></Link>
      </div>
    </div>
  )
}

export default Navbar
