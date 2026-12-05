import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
name:{
  type:String,
  required:true,
},
rollNumber:{
  type:String,
  required:true,
  unique:true,
},
collegeEmail:
{
    type:String,
  required:true,
  lowercase:true,
  unique:true,
  // ends with lagana hai 
},
passWord:
{
  type:String,
  unique:true,
  required:true,
  // length lagani hai 
},
profilePic:{

},
department:{
type:string,
required:true,
// choice of departments
},course:{
type:String,
required:true,
// choice of departments
},
year:{
type:Number,
required:true,
// choice of years
},
semester:{
type:Number,
required:true,
// eum:[""] selection dena hai 
},
isActive:{
  type:Boolean,
  required:true,
}

},{timestamps:true})

export const Student = mongoose.model("Student",studentSchema)