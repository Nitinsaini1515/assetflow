import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
      role: {
      type: String,
      enum: [
        "faculty"
      ],
      default:"faculty",
      required: true,
    },
    department:{
               type:mongoose.Schema.Types.ObjectId,
               ref:"Department",
               required:true
            },
    email: {
      type: String,
      unique: true,
      lowercase:true,
      trim:true,
      required: true,
    },
    password: {
      type: String,
      unique: true,
      required: true,
    },
    phone: {
      type: String,
      trim:true,
      required: true,
    },
    employeeId: {
      type: String,
      trim:true,
      uppercase:true,
     unique :true,
      required: true,
    },
    idCardPhoto: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true }
);
facultySchema.index({ department: 1, isActive: 1 });
export const Faculty = mongoose.model("Faculty", facultySchema);

