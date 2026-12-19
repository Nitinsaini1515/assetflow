import mongoose from "mongoose";

const complaintHsitorySchema=new mongoose.Schema({

technician:{technician:mongoose.Schema.Types.ObjectId,
ref:"Technician",
required:true,
},
assignedAt:{
  type:Date,
  default:Date.now()
},
completedAt:{
  type: Date,
      default: null,
},

action:{
   type: String,
      enum: ["Assigned", "Resolved", "Escalated", "Reassigned"],
      default: "Assigned",
},remark:{
   type: String,
      default: "",
},
 resolution: {
      type: String,
      default: "",
      trim: true,
    },
},{_id:false})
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
    },
    technicianHistory:{
    type:[technicianHistorySchema],
    default:[]
    }
  },
  { timestamps: true }
);
complaintSchema.index({ studentId: 1, createdAt: -1 });
complaintSchema.index({ assignedAssistant: 1, status: 1 });
complaintSchema.index({ assignedTechnician: 1, status: 1 });
complaintSchema.index({ department: 1, currentLevel: 1, status: 1 });
export const Complaint = mongoose.model("Complaint", complaintSchema);
