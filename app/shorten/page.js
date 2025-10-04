"use client"
import { useState } from 'react'
import React from 'react'
import { checklink } from '../dbactions'
import Link from 'next/link'




const Shortener = () => {

  const handlesubmit=async () => {
    if(url==""||shorturl==""){
        alert("fields cannot be left empty")
        return
    }else{
        var object={url:url,shorturl:shorturl}
        var signal=await checklink(object)
        if(signal=="stop"){
            alert("you are using a shorturl that already exists")
        }else{
            alert("Link successfully generated")
            setaccept(`http://localhost:3000/${shorturl}`)
        }
    }
    
  }
  

  const [url, seturl] = useState("")
  const [shorturl, setshorturl] = useState("")
  const [accept,setaccept]=useState("")
  return (
    <>
      <div className='mx-auto mt-30 w-100 h-50 bg-purple-300 flex justify-center items-center rounded'>
        <form action={async ()=>{await handlesubmit()}} className='flex flex-col justify-center items-center gap-4'>
            <input type="text" value={url} onChange={(e)=>{seturl(e.target.value)}} className='h-10 w-90 px-2 rounded bg-white' placeholder='Enter the original link here' />
            <input type="text" value={shorturl} onChange={(e)=>{setshorturl(e.target.value)}} className="h-10 w-90 px-2 rounded bg-white"placeholder='Enter the desiruous link here' />
            <input type="submit" className='bg-purple-700 w-20 h-8 rounded text-white font-bold' placeholder='Generate short url' />
        </form>
      </div>
      {accept&&<Link target="_blank"  href={`http://localhost:3000/${shorturl}`} ><code onClick={()=>{setaccept("")}}>{accept}</code></Link>}
    </>
  )
}

export default Shortener
