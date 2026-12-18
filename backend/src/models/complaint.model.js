import mongoose from "mongoose";
const complaintSchema = new mongoose.Schema(
  {
    complaintNumber: {
      type: String,
      required: true,
      unique: true,
      trim:true,
    },
    assignedAssistant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assistant",
      default: null,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    assetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },

    assignedTechnician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Technician",
      default: null,
    },
    subject: {
      type: String,
      required: true,
      trim:true,
    },
    description: {
      type: String,
      required: true,
      trim:true,
    },
    category: {
      type: String,
      enum: ["Hardware", "Software", "Network", "Electrical", "Other"],
      required: true,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true,
      default: "Medium",
    },
    currentLevel: {
      type: String,
      required: true,
      enum: ["LabAssistant", "Technician", "Admin"],
      default: "LabAssistant",
    },
    assistantRemark: {
      type: String,
      default: "",
    },
    technicianRemark: {
      type: String,
      default: "",
    },
    resolution: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "InProgress",
        "Escalated",
        "Resolved",
        "Rejected",
        "Closed",
      ],
      default: "Pending",
    },
    escalatedAt: {
      type: Date,
      default: null,
    },
    resolvedAt: {
      type: Date,
      default: null,
     
    },
    isActive:{
      type:Boolean,
      defaut:true,
    }
  },
  { timestamps: true }
);

export const Complaint = mongoose.model("Complaint", complaintSchema);
