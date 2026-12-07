import mongoose from mongoose
const labSchema =  new mongoose.Schema({
  labName:{
    type:String,
    required:true,
  },
  labNumber:{
    type:Number,
    required:true,
  },
  department:{
    type:String,
    required:true,
    // give choice of dept
  }, 
  floor:{
    type:String,
    required:true,
  },
  capacity:{
    type:Number,
    required:true,
  },
  assignedAssistant:{
    type:mongoose.Schema.Types.objectId,
    ref:"Assistant",
  },
  isActive:{
    type:Boolean,
    required:True,
  }
}
,{timestamps:true})
export const Lab = mongoose.model("Lab",labSchema)