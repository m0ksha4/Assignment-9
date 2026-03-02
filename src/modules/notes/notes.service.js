import { notesRepository } from "../../DB/models/notes/notes.repository.js"
import jwt from "jsonwebtoken"
export const newNotes=async(item)=>{
return await notesRepository.create(item)
}
export const getToken=(token)=>{
const verifiedData=jwt.verify(token,process.env.TOKENSECRETKEY)
return verifiedData
}
export const findAndupdateAll=async(filter,newData)=>{
return await notesRepository.updateAll(filter,newData) 
}
export const getAllNotes=async(filter)=>{
    return await notesRepository.getAllData(filter)
}
export const delteeAndReturn=async(filter)=>{
    return await notesRepository.deleteAndFind(filter)
}
export const getNote=async(filter)=>{
return await notesRepository.getOne(filter)
}
export const deleteNotes=async(filter)=>{
return await notesRepository.DeleteAll(filter)
}