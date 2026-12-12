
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
      uppercase:true,
      trim:true,
    },
    location: {
      type: String,
      trim:true,
      default:"",
    },
    totalFloors: {
      type: Number,
      required: true,
      mid:[1,"Minimum should be one"],
      validate:{
        validator:Number.isInteger,
        message:"Total floor sholud be a number"
      }
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);
export const Block = mongoose.model("Block", blockSchema);