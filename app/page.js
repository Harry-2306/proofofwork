"use client"
import Image from "next/image";
import Navbar from "@/components/navbar";
import Link from "next/link";
import { redirect } from "next/navigation";

export default function Home() {
  const handlesubmit= () => {
    //use fetch api if wiling
    redirect("http://localhost:3000/generate")
  }  
  return (
    <>
      <div className="h-[220vh] sm:h-[140vh] w-[110vw] bg-[#254f1a] py-4">
        <Navbar />
        <div className="flex md:flex-row flex-col  mt-14 h-[80%] justify-center items-center lg:px-12">
          <div className=" md:w-[50vw] w-[90%] gap-7 md:gap-0  h-[100%] flex flex-col justify-center  px-8">
            <div className="text-[#d2e823] text-5xl text-justify font-extrabold">Everything you are. In one, simple link in bio.</div>
            <div className="text-white mt-4 text-[20px] font-semibold">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell.</div>
            <form action={()=>handlesubmit} className="flex flex-row mt-3 gap-4 ">
              <input type="text" className="h-9 px-4 placeholder:text-gray-500 placeholder:font-bold bg-white rounded outline-none" placeholder="linktr.ee/"/>
              <input type="submit" className=" font-semibold bg-[#e9c0e9] text-black h-9 w-24 rounded" />
            </form>
          </div>
          <div className=" md:w-[50vw] w-[90%] gap-7 md:gap-0  h-[100%]  flex justify-center ">
            <img src="/home.png" className="h-[100%] w-[80%] object-contain" alt="" />
          </div>
        </div>
      </div>

      
      <div className="h-[440vh] md:h-[165vh] w-[110vw] bg-[#780016] flex md:flex-row flex-col justify-center items-center">
        <div className="w-[100%]  md:w-[50vw] gap-7 mad:gap-0 h-[80%]  px-12 order-2 md:order-1 py-10 ">
          <div className="text-4xl md:text-5xl text-[#e9c0e9] font-extrabold text-wrap">Share your Linktree from your TikTok, Twitter and other bios</div>
          <div className="text-[18px] mt-8 text-[#e9c0e9] font-semibold">Add your unique Linktree URL to all the platforms and places you find your audience. Then use your QR code to drive your offline traffic online.</div>
          <Link href="/generate"><button className="h-15 w-60 rounded-l-full rounded-r-full bg-[#e9c0e9] font-bold text-black mt-4 ">Get Started for free</button></Link>
        </div>
        <div className="md:w-[50vw] w-[90%] gap-7 mad:gap-0 h-[80%] order-1  md:order-2 ">
          <img src="/newasset.png" className="h-[80%] object-contain" alt="" />
        </div>
      </div>



      <div className="bg-[#e8efd6] h-[320vh] md:h-[180vh] w-[110vw] flex md:flex-row flex-col justify-center items-center">
        <div className="w-[80%] md:w-[50vw] h-[80%] order-1 md:order-2">
          <img src="/analyticcs.avif" className="w-140 h-140 object-contain" alt="" />
        </div>

        <div className="w-[90%] md:w-[50vw] h-[80%] pt-20 order-2 md:order-1">
          <div className="text-5xl text-[#1e2330] font-extrabold">Analyze your audience and keep your followers engaged</div>
          <div className="mt-10 font-semibold text-[20px]">Track your engagement over time, monitor revenue and learn what’s converting your audience. Make informed updates on the fly to keep them coming back.</div>
          <Link href="/generate"><button className="h-15 w-60 rounded-l-full rounded-r-full bg-[#e9c0e9] font-bold text-black mt-16 ">Get Started for free</button></Link>
        </div>


      </div>
    </>
  );
}
