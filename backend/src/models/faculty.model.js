import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      // handle karna hai
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    passWord: {
      type: String,
      unique: true,
      required: true,
    },
    phone: {
      type: Number,
      required: true,
    },
    employeeId: {
      type: String,
      required: true,
    },
    idCardPhoto: {
      type: String,
      required: true,
    },
    isActive: {
      type: boolean,
      required: true,
    },
  },
  { timestamps: true }
);

export const Faculty = mongoose.model("Faculty", facultySchema);
