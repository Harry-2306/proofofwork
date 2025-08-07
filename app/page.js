import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center gap-4">
        <div className="text-3xl text-white font-extrabold mt-20 text-center ">Buy Me a Chai!</div>
        <div className="text-[12px] text-white font-light wrap text-center">A CrowdFunding platform for creators. Get funded by your fans and followers. Start now!</div>
        <div className="flex flex-row flex-wrap gap-2">
          <button className='h-8 w-20 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Read More</button>
          <button className='h-8 w-20 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl rounded text-center font-semibold text-white text-[14px]'>Start Here</button>
        </div>
      </div>
      <div className="h-1 bg-slate-900 mt-25"></div>

      <div className="flex flex-col items-center mt-5  w-[90%] mx-auto">
        <div className="text-center text-3xl font-extrabold text-white mt-5 text-wrap ">Your Fans can Buy you a Chai!</div>
        <div className="flex flex-row gap-16 flex-wrap mt-12 justify-center items-center    ">

          <div className=" h-50 w-70 flex flex-col items-center gap-4">
            <img src="./support.gif" alt="" className="w-22 h-22 object-contain " />
            <div className=" text-center text-wrap text-white font-thin">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eos perferendis, voluptates dolor quibusdam earum</div>
          </div>

          <div className=" h-50 w-70 flex flex-col items-center gap-4">
            <img src="./coins.gif" alt="" className="w-22 h-22 object-contain " />
            <div className=" text-center text-wrap text-white font-thin">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eos perferendis, voluptates dolor quibusdam earum</div>
          </div>

          <div className=" h-50 w-70 flex flex-col items-center gap-4">
            <img src="./network.gif" alt="" className="w-22 h-22 object-contain " />
            <div className=" text-center text-wrap text-white font-thin">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eos perferendis, voluptates dolor quibusdam earum</div>
          </div>
        </div>
      </div>

      <div className="h-1 bg-slate-900 mt-15"></div>

      <div className="flex flex-col gap-6 items-center">
        <div className="text-3xl text-white font-extrabold mt-20 text-center ">Learn More About Us</div>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/k2DSi1zGEc8?si=rCjafOMMwnAxFpUl" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </>

  );
}

export const metadata = {
  title: "GetMeAChai-a platform for the creators",
  description: "A crowdfunding platform made for creators and artists with love"
}