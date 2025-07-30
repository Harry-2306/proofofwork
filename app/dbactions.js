"use server"
import { MongoClient } from "mongodb"
var connstring="mongodb://localhost:27017/"

const client=await MongoClient.connect(connstring)
const db=client.db("Linktree")
const links=db.collection("Links")


export const checkandins=async (object) => {
  var result=await links.findOne({name:object.name})
  if(result){
    //delete and replace
    await links.deleteOne({name:object.name})
    await links.insertOne({object})
  }else{
    await links.insertOne(object)
  }
}


export const retrieve=async (name) => {
  var result= await links.findOne({name:name})
  var final={name:result.name,desc:result.desc,pfp:result.pfp,links:result.links}
  return final
}
