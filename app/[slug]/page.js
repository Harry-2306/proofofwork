"use client"
import React from 'react'
import { useEffect, useState } from 'react'
import { retrieve } from '../dbactions'
import Link from 'next/link'


var linktree = []


const page = ({ params }) => {

    const [linkray, setlinkray] = useState(linktree)
    const [pfp, setpfp] = useState("/person.png")
    const [desc, setdesc] = useState("A brief description of yourself")
    const [user, setuser] = useState("Your_username")


    useEffect(() => {
        async function refresh() {
            const {slug} = await params
            console.log(slug)
            var data = await retrieve(slug)
            console.log(data)
            var list = data.links
            var newlist = []
            for (var a = 0; a < list.length; a++) {
                newlist.push(list[a])
            }
            setlinkray(newlist)
            setuser(data.name)
            setdesc(data.desc)
            setpfp(data.pfp)
        }
        refresh()
    }, [])

    return (
        <div className='flex flex-col items-center mt-4 gap-2'>
            <img src={pfp} className='w-30 h-30 object-contain rounded-full' alt="" />
            <div className='text-black font-extrabold text-xl text-wrap w-[100%] sm:w-[30%]  text-center'>{user}</div>
            <div className='text-black font-semibold text-wrap w-[100%] sm:w-[30%]  text-center'>{desc}</div>
            {linkray&&linkray.map((item,index)=>{return(<Link key={index} className='w-[100%] sm:w-[30%]' href={item.link} target='_blank'><div className=' w-[100%] sm:w-[100%] bg-black text-white font-semibold text-center h-20 rounded-l-full rounded-r-full mt-6 py-6'>{item.text}</div></Link>)})}

        </div>
    )
}

export default page
