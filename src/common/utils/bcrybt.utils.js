import bcrypt from 'bcrypt' 
export const hach=async(password)=>{
    return await bcrypt.hash(password,10)
}
export const compare=async(password,hashedPassword)=>{
   return await bcrypt.compare(password,hashedPassword)
}