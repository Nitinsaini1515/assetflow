import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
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
    department:{
               type:mongoose.Schema.Types.ObjectId,
               ref:"Department",
               required:true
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
