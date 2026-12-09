
import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    assetName: {
      type: String,
      required: true,
      trim: true,
    },

    assetType: {
      type: String,
      enum: [
        "Computer",
        "CPU",
        "Monitor",
        "Keyboard",
        "Mouse",
        "Projector",
        "Printer",
        "Router",
        "Other",
      ],
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    assetCode: {
      type: String,
      required: true,
      unique: true,
    },

    pcNumber: {
      type: String,
      default: null,
    },

    labId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lab",
      required: true,
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: "assignedToModel",
      default: null,
    },

    assignedToModel: {
      type: String,
      enum: ["labAssistant", "Faculty", "Admin"],
      default: null,
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },

    condition: {
      type: String,
      enum: ["New", "Good", "Fair", "Damaged", "UnderRepair"],
      default: "Good",
    },

    purchaseDate: {
      type: Date,
      default: null,
    },

    location: {
      type: String,
      default: "",
    },
    isActive:{
      type:bool,
      default:true,
    }
  },
  
  { timestamps: true }

);

export const Asset = mongoose.model("Asset", assetSchema);
