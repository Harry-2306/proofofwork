"use server"
import { auth } from "@/auth"
import { MongoClient } from "mongodb"

const connstring="mongodb://localhost:27017/GetMeChai"
 
const client=new MongoClient(connstring)
const database=client.db("company")
const user=database.collection("users")


const handlesub=async () => {
  const session= await auth()
  console.log(session.user)
}

const convert=(object) => {
  return {gitmail:object.gitmail,name:object.name,email:object.email,user:object.user,pfp:object.pfp,razid:object.razid,razsec:object.razsec}
}


export const finduser= async () => {
  const session=await auth()
  var username=session.user.email
  var result=await user.findOne({gitmail:username})
  console.log(result)
  return result!=null?convert(result):false
 
}

export const insertuser= async (object) => {
  await user.insertOne(object)
  return
}

export const updateuser=async (object) => {
  const session=await auth()
  var username=session.user.email
  await user.deleteOne({gitmail:username})
  await user.insertOne(object)
}

export const log= async (object) => {
  console.log(object)
}



//user information
//payment transfer

export default handlesub