import mongoose from "mongoose";
const technicianSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim:true,
    },
     role: {
      type: String,
      enum: [
        "technician",
      ],
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim:true,
    },
    password: {
      type: String,
      required: true,
   select:false
    },
    profilePic: {
      type: string,
     default:"",
     trim:true,
    },
    idCardphoto:{
      type: string,
      required: true,
      trim:true,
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
      unique:true,
      trim:true,
      uppercase:true,
    },

  },
  { timestamps: true }
);

export const Technician = mongoose.model("Technician", technicianSchema);
