import mongoose from "mongoose";
const superAdminSchema = new mongoose.Schema(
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
        "labAssistant",
      ],
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    isActive: {
      type: Boolean,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const SuperAdmin = mongoose.Model("SuperAdmin",superAdminSchema)