import mongoose from "mongoose";
export const connection=()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/assignment9").then(()=>{
        console.log("DB connect successfuly")}).catch((err)=>{
            console.log("DB fail to connect",err.message);
            
        })
}