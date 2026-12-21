import mongoose from "mongoose";
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim:true,

    },
    role: {
      type: String,
      enum: [
        "student",
      ],
      default:"student",
      required: true,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim:true,
      uppercase:true
    },
    collegeEmail: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim:true,
      match: /^[a-zA-Z0-9._%+-]+@college-domain\.com$/,
    },
    password: {
      type: String,
      unique: true,
      required: true,
    },
    profilePic: {
      type: string,
    tirm:true,
    defaut:""
    },

  department:{
             type:mongoose.Schema.Types.ObjectId,
             ref:"Department",
             required:true
          },
    course: {
      type: String,
      required: true,
      trim:true,
      Enum: [
        "BTech",
        "MTech",
        "BCA",
        " MCA",
        "BBA",
        "MBA",
        "BSc",
        "MSc",
        "Diploma",
      ],
    },
    year: {
      type: Number,
      required: true,
      enum: [1,2,3,4],
    },
    semester: {
      type: Number,
      required: true,
      enum: [1, 2, 3, 4, 5, 6, 7, 8],
    },
    isActive: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true }
);

export const Student = mongoose.model("Student", studentSchema);
