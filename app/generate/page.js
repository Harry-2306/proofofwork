"use client"
import React, { useState } from 'react'
import Navbar from '@/components/navbar'
import { checkandins } from '../dbactions'
import { useRouter } from 'next/navigation'
const page = () => {

    const router=useRouter()
    const [links, setlinks] = useState([{ link: "", text: "" }])
    const [name, setname] = useState("")
    const [pfp, setpfp] = useState("")
    const [desc, setdesc] = useState("")

    const handlechange=(index,element) => {

       if(element.classList.contains("link")){
        links[index].link=element.value
       }else{
        links[index].text=element.value
       }
       var copy=[]
       for(var a=0;a<links.length;a++){
        copy.push(links[a])
       }
       setlinks(copy)

      
    //   setlinks(()=>{
    //     links.map((item,i)=>{
    //         console.log("function is running")

    //         if(i==index){
    //             //check if it is link or text which gets changed
    //             if( element.classList.contains("link")){
    //                 console.log("this is link")
    //                 item.link=element.value
    //             }else{
    //                 console.log("this is text")
    //                 item.text=element.value
    //             }
    //         }
    //     })
    //   })
    }
    

    const addlinks=() => {
        var array=[]
        var emptyobj={link:"",text:""}
        links.push(emptyobj)
        for(var k=0;k<links.length;k++){
            array.push(links[k])
        }
        setlinks(array)
    }
    

    
    const Submit=async () => {
      
      var object={name:name,desc:desc,pfp:pfp,links:links}
      await checkandins(object)
      console.log("everything is done... cleaning up")
      router.push(`/${object.name}`)
    }
    

    return (
        <>
            <Navbar />
            <div className='h-120   mt-4 flex flex-col  sm:items-center gap-6'>
                <h1 className='font-extrabold text-[28px]'>Create your Bittree</h1>
                <div className=' w-120'>
                    <div className='font-bold text-left text-[20px]'>Step1:Claim Your Handle</div>
                    <input type="text" placeholder='Enter your username' value={name} onChange={(e)=>setname(e.target.value)} className='bg-white px-4 border w-[100%] h-8 rounded-l-full rounded-r-full mt-2' />
                </div>
                <div className=' w-120'>
                    <div className='font-bold text-left text-[20px]'>Step2:Add Links</div>
                    {links&&links.map((item,index)=>{
                        return(<div key={index} className='w-[100%] sm:flex sm:flex-row gap-6'>
                        <input type="text" id={index} value={item.link} onChange={(e)=>{handlechange(index,e.target)}} placeholder='Enter your Link' className='bg-white border px-4 w-[40%] h-8 rounded-l-full rounded-r-full mt-2 link' />
                        <input type="text" value={item.text} onChange={(e)=>{handlechange(index,e.target)}} placeholder='Enter your description' className='bg-white   border px-4 w-[40%] h-8 rounded-l-full rounded-r-full mt-2 linktext' />
                        </div>)
                    })}
                    <button onClick={()=>{addlinks()}}  className='h-10 w-[20%] text-white bg-black rounded mt-4'>Add Link</button>
                </div>

                <div className=' w-120'>
                    <div className='font-bold text-left text-[20px]'>Step3: Add Picture and Description</div>
                    <div className='sm:flex sm:flex-col justify-center items-center gap-2'>
                        <input type="text" value={pfp} onChange={(e)=>setpfp(e.target.value)} className='bg-white border px-4 w-[80%] h-8 rounded-l-full rounded-r-full' placeholder='Enter pfp link' />
                        <input type="text" value={desc} onChange={(e)=>setdesc(e.target.value)} className='bg-white border px-4 w-[80%] h-8 rounded-l-full rounded-r-full' placeholder='Enter  about your self' />

                    </div>
                </div>
                <button className='bg-black text-white w-20 h-10 rounded' onClick={async ()=>{await Submit()}}>Generate</button>
            </div>
        </>
    )
}

export default page
