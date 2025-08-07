
import { signIn } from "../auth"

export default function SignIn() {
  return (
    <form action={async () => { 
       "use server"
        await signIn("github",{redirectTo: "/dashboard"})
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/github.svg" alt="" className="w-6 h-6 object-contain bg-white" />
        <p className="text-black">Sign in With Github</p>
      </button>
    </form>
  )
} 




 
export const  Signnn=()=> {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/google-icon.png" alt="" className="w-6 h-6 object-contain bg-white" />
        <p className="text-black">Sign in With Google</p>
      </button>
    </form>
  )
} 




export const  SignnnL=()=> {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/linkedin.webp" alt="" className="w-7 h-7 object-contain bg-white" />
        <p className="text-black">Sign in With Linkedin</p>
      </button>
    </form>
  )
} 


export const  SignnnApp=()=> {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/apple.png" alt="" className="w-6 h-6 object-contain bg-white" />
        <p className="text-black">Sign in With Apple</p>
      </button>
    </form>
  )
} 



export const  SignnnTwi=()=> {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/twitter.jpg" alt="" className="w-6 h-6 object-contain bg-white" />
        <p className="text-black">Sign in With Twitter</p>
      </button>
    </form>
  )
} 

export const  SignnnFa=()=> {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit" className="bg-white w-[100%] h-10 flex flex-row gap-2 pt-2 pl-2 rounded font-bold text-[15px]">
        <img src="/fb.avif" alt="" className="w-6 h-6 object-contain bg-white" />
        <p className="text-black">Sign in With Facebook</p>
      </button>
    </form>
  )
} 

