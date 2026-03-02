import { Router } from "express";
import jwt from 'jsonwebtoken'
import { newNotes, getToken, getAllNotes,findAndupdateAll, delteeAndReturn, getNote, deleteNotes } from "./notes.service.js";
const router=Router() 
router.post("/create",async(req,res,next)=>{
   const verifiedData= getToken(req.headers.authorization)
    await newNotes({title:req.body.title,content:req.body.content,userId:verifiedData._id})
    res.status(201).json({message:"Note Created Successfuly"})
})

router.patch("/update",async(req,res,next)=>{
    const verifiedData=getToken(req.headers.authorization)
     const allNotes =await getAllNotes({userId:verifiedData._id})
     if(allNotes.length===0){throw new Error("Notes not found")}
     await findAndupdateAll({userId:verifiedData._id},{content:req.body.content})
     res.status(200).json({message:"All Notes Updated"})
})
router.delete("/delete",async(req,res,next)=>{
const verifiedData = getToken(req.headers.authorization)
   const deleteNote =await delteeAndReturn({userId:verifiedData._id})
   if(!deleteNote){throw new Error("Notes Not Found",{cause:404})}
if(deleteNote){
    res.status(200).json({
        message:"Notes Deleted Successfuly",
        DeletedNote:deleteNote
    })
}
})

router.get("/:noteId",async(req,res,next)=>{
const {noteId}=req.params
const verifiedData = getToken(req.headers.authorization)
const note=await getNote({ 
_id:noteId})
if(!note)
    {throw new Error("note not found",{cause:404})}
if(note.userId.toString()!== verifiedData._id){
    throw new Error ("you are not owner",{cause:403})}
return res.status(200).json({message:note})
})
router.get("/note-by-content",async(req,res,next)=>{
    const{content}=req.query
    const verifiedData = getToken(req.headers.authorization)
    const note = await getNote({
        userId:verifiedData._id,
        content:content})
        if(!note){throw new Error("note not Found",{cause:404})}
       return res.status(200).json({message:note})
})
router.delete("/delete-all",async(req,res,next)=>{
    const verifiedData = getToken(req.headers.authorization)
   await deleteNotes({userId:verifiedData._id})
console.log(verifiedData);
   return res.status(200).json({message:"Notes Deleted Successfuly"})
   
})

export default router