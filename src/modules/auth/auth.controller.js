import { Router } from "express";
import { checkUserExist,addNewUser, updated,deleteLogin } from "../user/user.service.js";
import { hach,compare } from "../../common/utils/bcrybt.utils.js";
import { encryption } from "../../common/utils/encryption.utils.js";
import jwt from 'jsonwebtoken'


const router=Router()
router.post("/signup",async(req,res,next)=>{
    const{email,phoneNumber}=req.body
    const userExist= await checkUserExist(
       {
         $or:[
        {email:{$eq:email,$exists:true,$ne:null}},
        {phoneNumber:{$eq:phoneNumber,$exists:true,$ne:null}}]
})
        if(userExist){throw new Error("user Already Exist",{cause:409})}
        req.body.password=await hach(req.body.password)
        if(req.body.phoneNumber){
            req.body.phoneNumber=encryption(phoneNumber)
        }
         const newUser = await addNewUser(req.body)
         if(newUser){return res.status(201).json({message:"User Added Successfuly"})}
})
router.post("/login",async(req,res,next)=>{
    const {email,password,phoneNumber}=req.body
    const userExist =await checkUserExist({
        $or:[
            {email:{$eq:email,$exists:true,$ne:null}},
            {phoneNumber:{$eq:phoneNumber,$exists:true,$ne:null}}
        ]
    })
    if(!userExist){
        throw new Error("User Not Found",{cause:404})
    }
   const match = await compare(password,userExist.password||"lgjfdgckvhgsdggkjh584")
   if(!match){
    throw new Error("invalid Credentials")
   }
   const access_token=jwt.sign({_id:userExist._id},process.env.TOKENSECRETKEY)
   return res.status(200).json({message:"login Successfuly",access_token})
   
   
})
// router.patch("/update",async(req,res,next)=>{
// const token=req.headers.authorization
// const verifiedData=jwt.verify(token,process.env.TOKENSECRETKEY)
// const data=await getUser({Data:verifiedData.sub})
//  if(!data.email){
//     throw new Error("User NOT Found",{cause:404})
//  }
// if(data.email==req.body.email)
//     {throw new Error("Email Already Exist")}
//  await updated({_id:verifiedData._id},req.body)
// res.status(200).json({message:"user Updated"})
// })

router.delete("/delete",async(req,res,next)=>{
   
    const token= req.headers.authorization
    const verifiedData=jwt.verify(token,process.env.TOKENSECRETKEY)
    const getUser= await checkUserExist({_id:verifiedData._id}) 
     
    if(!getUser){
        throw new Error ('User Not Found')
    }
    deleteLogin({_id:verifiedData._id})
    return res.status(200).json({message:"User Deleted Successfuly"})

    
})
router.get("/get",async(req,res,next)=>{
   const token=req.headers.authorization 
   const verifiedData=jwt.verify(token,process.env.TOKENSECRETKEY)
   const getUser= await checkUserExist({_id:verifiedData._id})   
   if(!getUser){
       throw new Error ('User Not Found')
   }
   return res.status(200).json({message:getUser})

})
export default router