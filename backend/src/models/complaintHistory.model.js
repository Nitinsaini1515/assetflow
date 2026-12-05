import mongoose from "mongoose";
const compaintHistorySchema = new mongoose.Schema({
 
  complaintId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Complaint"
  },
  performedBy:{
    type:mongoose.Schema.Types.ObjectId,
    // ref:"Technician",->multiple aa sakte hai yah wo kaise handle karu
  },
  performedByRole:{
    type:string,
    // depend of performed by handle this
  },
action:{
  type:string,
  required:true,
},
remark:{
  type:string,
  required:true,
},
previousStatus:{
  type:String,
  required:true,
},
newStatus:{
  tyep :String,
  require:true,
  // isko bhi handle kro ki status me choice dali  hai kya dalne hai ?
}  
},{
  timestamps:true
})
export const ComplaintHistory = mongoose.model("CompaintHistory",compaintHistorySchema)
