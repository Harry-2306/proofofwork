"use client"
import React, { useEffect } from 'react'
import { finduser } from '../dbactions'
import { use, useState } from 'react'
import { useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { logtrans, retrievetrans } from './transactions'

export const Title = () => {
    const { slug } = useParams()

    return (
        <>
            <p className='text-white font-bold'>{`@${slug}`}</p>
            <p className='text-[15px]'>{`Let's help ${slug} get a chai`}</p>
        </>
    )
}




var payobj = []

const Page = ({ children }) => {
    var { data: session } = useSession()

    async function load() {
        var data = await finduser()
        setpfp(data.pfp)
        setbanner(data.name)
        // payment history loading logic
        var result = await retrievetrans()
        console.log(result)
        if (result != null) {
            console.log(result)
            payobj = [...result]
            setpaynum(result.length)
            var total=0
            for (var index = 0; index < result.length; index++) {
                var obj = result[index]
                total=total+Number(obj.amount)
            }
            settotpay(total)
            setpayments(result)
        } else {
            setpayments(new Array())
        }

    }
    useEffect(() => {
        async function call() {
            await load()
        }
        call()
    }, [])
    const [payments, setpayments] = useState(payobj)
    const [banner, setbanner] = useState("https://www.beautylabinternational.com/wp-content/uploads/2020/03/Hero-Banner-Placeholder-Light-1024x480-1.png")
    const [pfp, setpfp] = useState("http://yourteachingmentor.com/wp-content/uploads/2020/12/istockphoto-1223671392-612x612-1.jpg")
    const [pay, settotpay] = useState(0)
    const [paynum, setpaynum] = useState(0)
    //pay details
    const [name, setname] = useState('')
    const [msg, setmsg] = useState('')
    const [amount, setamount] = useState(0)









    const handlesubmit = async () => {
        if (name == "" || msg == "" || amount == "") {
            alert("none of the fields can be empty")
            return
        } else {
            var mail = session.user.email
            var obj = { mail: mail, name: name, msg: msg, amount: amount }
            payobj.push(obj)
            setpaynum(paynum + 1)
            settotpay(Number(pay) + Number(obj.amount))
            var copy = [...payobj]
            setpayments(copy)
            // save obj to database
            await logtrans(obj)
            //toast message
            toast.success('Payment Successfull!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition:Bounce,
            });
        }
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
            <div className='h-240 text-white '>
                <div>
                    <img src={banner} className='wallbanner h-40 min-w-screen object-cover  object-center ' />

                </div>
                <div className='h-1 bg-slate-800 '></div>
                <img src={pfp} className='h-35 w-35 object-contain rounded-full rounded-t-full rounded-b-full   mx-auto mt-[-70px]' />
                <div className='text-center flex flex-col justify-center items-center text-slate-600'>
                    <Title />
                    <p className='text-[15px]'>{paynum} payments | Rs. {pay} raised</p>
                </div>
                {/* to be replaced */}
                <div className='flex  flex-col md:flex-row  justify-center items-center mt-6 gap-6 md:gap-4 flex-wrap mb-4'>
                    <div className='w-[90%] md:w-[45%] h-90 bg-slate-900 rounded px-6 py-7'>
                        <b>Wall of Support</b>
                        <div className=' w-[98%] h-[90%] mt-4 flex flex-col gap-5'>
                            {payments.length == 0 ? random() : mapp()}
                        </div>
                    </div>
                    <div className='w-[90%] md:w-[45%] h-90 bg-slate-900 rounded px-6 py-7'>
                        <b>Make a Payment</b>
                        <form action={async () => { await handlesubmit() }} className='flex flex-col mt-5 gap-4'>
                            <input type="text" value={name} onChange={(e) => setname(e.target.value)} className='bg-slate-700 h-10 px-2 py-2 rounded' placeholder='Enter name' />
                            <input type="text" value={msg} onChange={(e) => setmsg(e.target.value)} className='bg-slate-700 h-10 px-2 py-2 rounded' placeholder='Enter Message' />
                            <input type="text" value={amount} onChange={(e) => setamount(e.target.value)} className='bg-slate-700 h-10 px-2 py-2 rounded' placeholder='Enter Amount' />
                            <input type="submit" className='bg-blue-700 rounded font-bold h-8' />
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

// 
const Point = (props) => {
    return (
        <div className='flex flex-row '>
            <img src="/person.png" alt="" className='h-5 w-5 object-contain rounded-full ' />
            <div className='text-white font-thin ml-1.5'>{props.username} donated&nbsp;<b>{props.amount}:</b>&nbsp;{props.message}</div>
        </div>
    )
}


// const Pointcont = ({ children }) => {
//     return ()
// }

function random() {
    console.log("not mapping")
    return (<></>)
}

function mapp() {
    console.log("mapping...")
    return (payobj.map((obj) => { return (<Point username={obj.name} amount={obj.amount} message={obj.msg} ></Point>) }))
}


// const App = () => {

//     return (
//         <Page>

//         </Page>
//     )
// }
export default Page

