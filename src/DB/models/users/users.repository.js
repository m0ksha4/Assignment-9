import { DBREPOSITY } from "../../db.reposity.js";
import { User } from "./users.model.js";
class USERREPOSITY extends DBREPOSITY{
    constructor(){
        super(User)
    }
}
export const userRepository=new USERREPOSITY()
