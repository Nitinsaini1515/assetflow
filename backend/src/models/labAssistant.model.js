import mongoose from "mongoose";

const labAssistantSchema = new mongoose.Schema(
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
    department:{
               type:mongoose.Schema.Types.ObjectId,
               ref:"Department",
               required:true
            },
    assignedLab: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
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
      unique: true,
      required: true,
    },
    idCardphoto: {
      type: String,
      required: true,
    },
    isActive: {
      type: String,
      required: true,
    },
  },
  { timeStamps: true }
);

export const Assistant = mongoose.model("Assistant", labAssistantSchema);
