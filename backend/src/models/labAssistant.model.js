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
        "labAssistant",
      ],
      default:"labAssistant",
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
 required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim:true,
      lowercase:true,
    },
    password: {
      type: String,
      select:false,
      required: true,
    },
    phone: {
      type: String,
      trim:true,
      required: true,
    },
    employeeId: {
      type: String,
      unique: true,
      required: true,
      uppercase:true,
      trim:true,
    },
    idCardPhoto: {
      type: String,
      required: true,
    },
    isActive: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

labAssistantSchema.index({ department: 1, isActive: 1 });
labAssistantSchema.index({ assignedLab: 1, isActive: 1 });
export const Assistant = mongoose.model("Assistant", labAssistantSchema);
