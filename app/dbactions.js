"use server"
import { MongoClient } from "mongodb"

var connstring="mongodb://localhost:27017/"
const client=await MongoClient.connect(connstring)
const db=client.db("bitlinks")
const links=db.collection("links")

export const checklink=async (object)=>{
    var result= await links.findOne({shorturl:object.shorturl})
    if(result){
        return "stop"
    }
    await links.insertOne(object)
    return "go"
}
export const fetchdata=async (data)=>{
    var result=await links.findOne({shorturl:data})
    var data={url:result.url,shorturl:result.shorturl}
    return data.url
}

export const log= async (data) => {
  console.log(data)
}
