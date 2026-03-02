import { userRepository } from "../../DB/models/users/users.repository.js"

export const checkUserExist=async(filter)=>{
  return await userRepository.getOne(filter)
}
export const addNewUser=async(item)=>{
    return await userRepository.create(item)
}
export const updated=async(filter,newData)=>{
return await userRepository.update(filter,newData)
}
export const deleteLogin=async(filter)=>{
    return await userRepository.Delete(filter)
}