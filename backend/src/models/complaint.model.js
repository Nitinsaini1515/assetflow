import mongoose from "mongoose";
const complaintSchema = new mongoose.Schema(
  {
    complainNumber: {
      type: String,
      required: true,
      unique: true,
    },
    assignedAssistant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assistant",
    },
    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },
    assetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
    },

    assignedTechnician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Technician",
    },
    subject: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    categroy: {
      type: String,
      //  options/choice deni hai
      required: true,
    },
    priority: {
      type: String,
      // choice deni hai
      required: true,
    },
    currentLevel: {
      type: String,
      required: true,
    },
    assistantRemark: {
      type: String,
      required: true,
    },
    technicianRemark: {
      type: String,
      required: true,
    },
    resultion: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      // choice deni haI
    },
    escalatedAt: {
      type: date,
      required: true,
      // handle karna hai
    },
    resolvedAt:{
       type:date,
    required:true,
    // same handle karo 
    }

  },
  { timestamps: true }
);

export const Complaint = mongoose.model("Complaint", complaintSchema);
