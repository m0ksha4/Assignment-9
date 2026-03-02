import express from 'express'
import { connection } from './DB/connection.db.js'
import {authRouter} from './modules/index.js'
import { notesRouter } from './modules/index.js'
export const bootstrap=()=>{
    const app = express()
    connection()
  app.use(express.json())
  app.use("/auth",authRouter)
  app.use("/notes",notesRouter)




app.use((error,req,res,next)=>{
  return res.status(error.cause||500).json({message:error.message,stack:error.stack})
})

    app.listen(process.env.PORT,()=>{
        console.log("App run on port",process.env.PORT);
        
    })
}