import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      // value deni padegi
      required: true,
    },
    adminId: {
      type: String,
      // id kaise provide hogi?
      required: true,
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
    },
    isActive: {
      type: Boolean,
      required: true,
    },
    createdBy: {
      // by superadmin
    },
  },
  {
    timestamp: true,
  }
);
export const Admin = mongoose.model("Admin",adminSchema)