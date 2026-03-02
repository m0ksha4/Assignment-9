import { userRepository } from "../../DB/models/users/users.repository.js"

export const getUser=async(token)=>{
    return await userRepository.getOne(token)
}