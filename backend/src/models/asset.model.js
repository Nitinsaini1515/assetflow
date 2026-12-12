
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
      trim:true,
    },

    assetCode: {
      type: String,
      required: true,
      unique: true,
     trim:true,
    },

    pcNumber: {
      type: String,
      default: null,
       trim:true,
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
      enum: ["Assistant", "Faculty", "Admin"],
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
       trim:true,
    },
    isActive:{
      type:Boolean,
      default:true,
    }
  },
  
  { timestamps: true }

);

export const Asset = mongoose.model("Asset", assetSchema);
