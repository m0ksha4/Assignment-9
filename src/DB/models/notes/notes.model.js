import { model,Schema } from "mongoose";
const schema=new Schema({
    title:{type:String,required:true,validate: {
            validator: function (value) {
                return value !== value.toUpperCase();
            }}},
    content:{type:String,required:true},
    userId:{type: Schema.Types.ObjectId,required:true,ref:"Users"},

},{timestamps:true})
export const Notes=model("Notes",schema)