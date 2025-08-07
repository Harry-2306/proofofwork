import React from 'react'
import Link from 'next/link'
const Err = () => {
  return (
    <div className='flex flex-row justify-center items-center flex-wrap text-5xl font-bold text-white min-h-screen'>
      <div className='text-center'>Woops! Looks like you tried to access your profile before saving your information first</div>
      <Link  className='text-2xl' href='/dashboard'>Click here to go back to dashboard</Link>
    </div>
  )
}

export default Err


export const metadata={
  title:"Woopsies!",
  description:"An error page incase things go sideways"
}