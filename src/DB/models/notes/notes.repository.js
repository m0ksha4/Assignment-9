import { DBREPOSITY } from "../../db.reposity.js";
import { Notes } from "./notes.model.js";

class NOTESREPOSITORY extends DBREPOSITY{
    constructor(){
        super(Notes)
    }
}
export const notesRepository= new NOTESREPOSITORY() 
