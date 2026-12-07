import mongoose from "mongoose";
const technicianSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
     roll: {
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
    passWord: {
      type: String,
      unique: true,
      required: true,
     maxlength:15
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
    department:{
               type:mongoose.Schema.Types.ObjectId,
               ref:"Department",
               required:true
            },
    employeeId:{
      type: string,
      required: true,
    },

  },
  { timestamps: true }
);

export const Technician = mongoose.model("Technician", technicianSchema);
