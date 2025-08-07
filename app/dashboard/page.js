"use client"
import React from 'react'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import handlesub from '../dbactions'
import { finduser, insertuser, log, updateuser } from '../dbactions'
import { toast, ToastContainer, Bounce } from 'react-toastify'

//react hook form



var uservar = { gitmail: '', name: '', email: '', user: '', pfp: '', razid: '', razsec: '' }

async function rejuvenate() {
  var result = await finduser()
  if (result != false) {
    console.log("updating")
    uservar = JSON.parse(JSON.stringify(result))
    console.log("updated for real")
    return result
  } else {
    console.log("something's wrong")
  }
}


const Dashboard = () => {

  const { data: session } = useSession()
  const [name, setname] = useState(uservar.name)
  const [email, setemail] = useState(uservar.email)
  const [user, setuser] = useState(uservar.user)
  const [pfp, setpfp] = useState(uservar.pfp)
  const [razid, setrazid] = useState(uservar.razid)
  const [razsec, setrazsec] = useState(uservar.razsec)
  useEffect(() => {
    const placeholder = async () => {
      var obj = await rejuvenate()
      setname(obj.name)
      setemail(obj.email)
      setuser(obj.user)
      setpfp(obj.pfp)
      setrazid(obj.razid)
      setrazsec(obj.razsec)
      console.log(uservar)
    }
    placeholder()
  }
    , [])


  const handlesubmit = async () => {
    if (name == "" || email == "" || user == "" || pfp == "" || razid == "" || razsec == "") {
      alert("None of the fields can be left empty")
      return
    } else {
      //check if info is being updated or created and then accordingly save
      var newresult = await finduser()
      var copyofcopy = { gitmail: email, name: name, email: email, user: user, pfp: pfp, razid: razid, razsec: razsec }
      if (newresult == false) {
        //function for inserting
        log(copyofcopy)
        await insertuser(copyofcopy)

        //add a toast message
        toast.success('Details Saved! Refreshing page', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
        return

      } else {
        await updateuser(copyofcopy)
        console.log("Hello world")
        //add a toast message
        toast.success('Details updated! refreshing page', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          transition: Bounce,
        });
      }
      location.reload()
    }
  }

  async function handle() {
    await handlesub()
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className='flex flex-col h-[74vh] items-center pt-4 gap-7'>
        <div className='text-3xl font-extrabold text-white  text-center '>Welcome To Your Dashboard</div>
        <form action={async () => { await handlesubmit() }} className='flex flex-col gap-6  min-w-screen items-center'>
          <input type="text" value={name} onChange={(e) => setname(e.target.value)} id='name' placeholder='Enter banner' className='bg-gray-500 w-[60%] h-8 rounded px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="text" value={email} onChange={(e) => setemail(e.target.value)} id='email' placeholder='Enter email' className='bg-gray-500 w-[60%] h-8 rounded px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="text" value={user} onChange={(e) => setuser(e.target.value)} id='username' placeholder='Enter username' className='bg-gray-500 w-[60%] h-8 rounded px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="text" value={pfp} onChange={(e) => setpfp(e.target.value)} id='pfp' placeholder='Enter pfp' className='bg-gray-500 w-[60%] rounded h-8 px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="text" value={razid} onChange={(e) => setrazid(e.target.value)} id='razid' placeholder='Enter Razorpay id' className='bg-gray-500 w-[60%] h-8 rounded px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="text" value={razsec} onChange={(e) => setrazsec(e.target.value)} id='razsec' placeholder='Enter Razorpay Secret' className='bg-gray-500 w-[60%] h-8 rounded px-4 focus:outline-1 focus:outline-white text-white' />
          <input type="submit" className='bg-blue-600 rounded text-white font-semibold w-18 h-10 ' />
        </form>
      </div>
    </>
  )
}

// const Name = () => {
//   const [name, setname] = useState('')
//   return (<input type="text" value={name} onChange={(e) => setname(e.target.value)} id='name' placeholder='Enter name' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }

// const Email = () => {
//   const [email, setemail] = useState('')
//   return (<input type="text" value={email} onChange={(e) => setemail(e.target.value)} id='name' placeholder='Enter email' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }
// const User = () => {
//   const [user, setuser] = useState('')
//   return (<input type="text" value={user} onChange={(e) => setuser(e.target.value)} id='name' placeholder='Enter username' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }
// const Pfp = () => {
//   const [pfp, setpfp] = useState('')
//   return (<input type="text" value={pfp} onChange={(e) => setpfp(e.target.value)} id='name' placeholder='Enter pfp' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }
// const RazId = () => {
//   const [razid, setrazid] = useState('')
//   return (<input type="text" value={razid} onChange={(e) => setrazid(e.target.value)} id='name' placeholder='Enter Razorpay id' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }
// const RazSec = () => {
//   const [razsec, setrazsec] = useState('')
//   return (<input type="text" value={razsec} onChange={(e) => setrazsec(e.target.value)} id='name' placeholder='Enter Razorpay Secret' className='bg-gray-500 w-[60%] rounded px-4 focus:outline-1 focus:outline-white text-white' />)
// }

export default Dashboard

