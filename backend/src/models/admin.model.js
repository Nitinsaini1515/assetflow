import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
        enum: [
        "superAdmin",
        "admin",
        "technician",
        "faculty",
        "student",
        "labAssistant"
    ],
      required: true,
    },
    adminId: {
      type: String,
      required: true,
      unique:true,
    },
    email: {
      type: String,
      required: true,
      unique:true,
    },
    password: {
      type: String,
      required: true,
      unique:true,
    },
    phone: {
      type: Number,
      required: true,
      maxlength :10
    },
    isActive: {
      type: Boolean,
      default :true,
    },
    department:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Department",
       required:true
    },
    createdBy: {
      type:mongoose.Schema.Types.ObjectId,
      ref:"SuperAdmin"
    },
  },
  {
    timestamp: true,
  }
);
export const Admin = mongoose.model("Admin",adminSchema)
