import mongoose from "mongoose";
const compaintHistorySchema = new mongoose.Schema(
  {
    complaintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
      required: true,
    },
    department:{
               type:mongoose.Schema.Types.ObjectId,
               ref:"Department",
               required:true
            },
    performedByModel: {
      type: String,
      required: true,
      enum: [
        "Admin",
        "SuperAdmin",
        "Technician",
        "Faculty",
        "User",
        "LabAssistant",
      ],
    },

    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "performedByModel",
      required: true,
    },
    performedByRole: {
      type: String,
      required: true,
      enum: [
        "superAdmin",
        "admin",
        "technician",
        "faculty",
        "student",
        "labAssistant",
      ],
    },
    action: {
      type: string,
      required: true,
    },
    remark: {
      type: string,
      required: true,
    },
    previousStatus: {
      type: String,
      required: true,
      enum: [
        "pending",
        "assigned",
        "inProgress",
        "escalated",
        "resolved",
        "rejected",
        "closed",
      ],
    },
    newStatus: {
      tyep: String,
      require: true,
      enum: [
        "pending",
        "assigned",
        "inProgress",
        "escalated",
        "resolved",
        "rejected",
        "closed",
      ],
    },
  },
  {
    timestamps: true,
  }
);
export const ComplaintHistory = mongoose.model(
  "CompaintHistory",
  compaintHistorySchema
);
