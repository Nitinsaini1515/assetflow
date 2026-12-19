import mongoose from mongoose;
const labSchema =  new mongoose.Schema({
  labName:{
    type:String,
    required:true,
    trim:true,
  },
  labNumber:{
    type:String,
    trim:true,
    uppercase:true,
    required:true,
  },
  department:{
             type:mongoose.Schema.Types.ObjectId,
             ref:"Department",
             required:true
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
    type:mongoose.Schema.Types.ObjectId,
    ref:"Assistant",
  },
  isActive:{
    type:Boolean,
    default:true,
  }
}
,{timestamps:true})
// Department-wise lab lookup
labSchema.index({ department: 1, isActive: 1 });

// Assistant-wise lab lookup
labSchema.index({ assignedAssistant: 1, isActive: 1 });

// Lab number uniqueness within a department
labSchema.index(
  { department: 1, labNumber: 1 },
  { unique: true }
);

export const Lab = mongoose.model("Lab",labSchema)