"use server"
import { auth } from "@/auth"
import { MongoClient } from "mongodb"
import { useSession } from "next-auth/react"
const connstring="mongodb://localhost:27017/transactions"
const client=await MongoClient.connect(connstring)
const database=client.db("company")
const trans=database.collection("transactions")


export const logtrans=async (obj)=>{
    await trans.insertOne(obj)   
}

export const retrievetrans=async ()=>{
    const session= await auth()
    var mail=session.user.email
    var result= trans.find({mail:mail}).project({_id:0}).toArray()
    console.log(result)
    return result

}

