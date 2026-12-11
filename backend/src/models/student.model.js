import mongoose from "mongoose";
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: [
        "superAdmin",
        "admin",
        "technician",
        "faculty",
        "student",
        "labAssistant",
      ],
      required: true,
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
    },
    collegeEmail: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      match: /^[a-zA-Z0-9._%+-]+@college-domain\.com$/,
    },
    passWord: {
      type: String,
      unique: true,
      required: true,
      match: /^(?=.*[!@#$%^&*])(?=.*[A-Za-z])(?=.*\d).+$/,
      maxlength: 15,
    },
    profilePic: {
      type: string,
      required: true,
    },

  department:{
             type:mongoose.Schema.Types.ObjectId,
             ref:"Department",
             required:true
          },
    course: {
      type: String,
      required: true,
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
      enum: ["1st", "2nd", "3rd", "4th"],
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
