import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim:true,
    },
    role: {
      type: String,
        enum: ["admin"],
      required: true,
      default:"admin"
    },
    adminId: {
      type: String,
      required: true,
      unique:true,
      trim:true,
    },
    email: {
      type: String,
      required: true,
      unique:true,
      lowercase:true,
      trim:true,
    },
    password: {
      type: String,
      required:true,
    },
    phone: {
      type: string,
      required: true,
      match:[/^[0-9]{10}$/, ,"Please enter a valid phone number"]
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
