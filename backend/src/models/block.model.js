
import mongoose from "mongoose";

const blockSchema = new mongoose.Schema(
  {
    blockName: {
      type: String,
      required: true,
      trim: true,
    },
    blockCode: {
      type: String,
      required: true,
      unique: true,
    },
    location: {
      type: String,
    },
    totalFloors: {
      type: Number,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);
export const Block = mongoose.model("Block", blockSchema);