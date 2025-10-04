import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="flex flex-row  h-80 flex-wrap-reverse">
      <div className="flex flex-col justify-center items-center h-[100%] w-[50vw] gap-4">
        <h2 className="font-extrabold text-center text-3xl">The best url shortener there is</h2>
        <div className="w-[50%] text-[16px] text-center text-wrap ">This url shortener is the best there is because unlike our competitors we undersatnd your needs.</div>
      </div>
      <img src="/at work.jpg" alt="" className="h-[100%] w-[50vw] object-contain" />
    </div>
    </>
  );
}
