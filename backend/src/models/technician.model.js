import mongoose from "mongoose";
const technicianSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    // role:{
    //   handle it
    // }

    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      // ends with lagana hai
    },
    passWord: {
      type: String,
      unique: true,
      required: true,
      // length lagani hai
    },
    profilePic: {
      type: string,
      required: true,
    },
    idCardphoto:{
      type: string,
      required: true,
    },
    isActive: {
      type: Boolean,
      required: true,
    },
    employeeId:{
      type: string,
      required: true,
    },

  },
  { timestamps: true }
);

export const Technician = mongoose.model("Technician", technicianSchema);
