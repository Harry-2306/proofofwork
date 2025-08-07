import React from 'react'
import SignIn from '@/components/sign-in'
import { Signnn,SignnnL,SignnnFa,SignnnApp, SignnnTwi } from '@/components/sign-in'
const Login = () => {
  return (
    <div className='h-[74vh] flex flex-col  items-center pt-4 gap-14'>
      <div className='text-white text-3xl font-extrabold'>Log In to Get Started</div>
      <div className='logincontainer h-75 w-50  flex flex-col gap-3'>
        <SignIn />
        <Signnn/>
        <SignnnL/>
        <SignnnFa/>
        <SignnnTwi/>
        <SignnnApp/>
      </div>
    </div>
  )
}

export default Login

export const metadata={
  title:"Login",
  description:"The login page which facilitates login through different providers"
}