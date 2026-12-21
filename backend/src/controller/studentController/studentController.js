import asyncHandler from "../../utils/asyncHandler";
import { Student } from "../../models/student.model";
import { Department } from "../../models/department.model";
import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";
import { Complaint } from "../../models/complaint.model";
import uploadFiles from "../../utils/cloudinary.js"

const registerStudent = asyncHandler(async(req,res)=>{
  const {name,rollNumber,collegeEmail,password,department,course,year,semester} =req.body;

  if (
    !name?.trim() ||
    !rollNumber?.trim() ||
    !collegeEmail?.trim() ||
    !password ||
    !department ||
    !course ||
    !year ||
    !semester
  ) {
    throw new apiErrors(400, "All required fields must be filled");
  }
  const avatar = req.fiel?.path
  if(!avatar){
    throw new apiErrors(409,"Enter an image please")
  }
const uploading = await uploadFiles(avatar)
if(!uploading){
   throw new apiErrors(409,"uploading fails")
}
    if (password.length < 8) {
    throw new apiErrors(400, "Password must contain at least 8 characters");
  }
   if (!mongoose.Types.ObjectId.isValid(department)) {
    throw new apiErrors(400, "Invalid department ID");
  }

  const departmentExists = await Department.exists({
    _id: department,
    isActive: true,
  });

   if (!departmentExists) {
    throw new apiErrors(400, "Invalid or inactive department");
  }

  // 4. Normalize input
  const normalizedEmail = collegeEmail.trim().toLowerCase();
  const normalizedRoll = rollNumber.trim().toUpperCase();

const existingStudent = await Student.findOne({
  $or:[
    {collegeEmail:normalizedEmail},
    {rollNumber:normalizedRoll}
  ]
})
  if (existingStudent) {
    throw new apiErrors(409, "Email or roll number already registered");
  }
const hashedPassword = await bcrypt.hash(password,12)

const student = await Student.create({
    name: name.trim(),
    role: "student",
    profilePic:uploading.url,
    rollNumber: normalizedRoll,
    collegeEmail: normalizedEmail,
    password: hashedPassword,
    department,
    course,
    year,
    semester,
    isActive: true,
  });

const studentData = await findById(student._id).select(-"password")
if(!studentData){
  throw new apiErrors(404,"The user is not created");
}
 return res.status(201).json(
    new apiResponse(
      201,
      "Student registered successfully",
      studentData
    )
  );
})



const getMyProfile = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ _id: req.user._id, isActive: true })
    .select("-password")
    .populat("department", "departmentName departmentCode")
    .lean();
  if (!student) {
    throw new apiErrors(404, "No such student exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "student fetched successfully", student));
});

// update profile

const updateMyProfile = asyncHandler(async (req, res) => {
  const { name, profilePic, course, year, semester } = req.body;

  const updateFields = {};
  if (name !== undefined) {
    if (typeof name != "string" || !name.trim()) {
      updateFields.name = name;
    }
  }

  if (profilePic !== undefined) {
    if (typeof profilePic != "string" || !profilePic.trim()) {
      updateFields.profilePic = profilePic;
    }
  }

if (course !== undefined) {
    if (typeof course !== "string" || !course.trim()) {
      throw new apiErrors(400, "Course cannot be empty");
    }
    updateFields.course = course.trim();
  }
if (year !== undefined) {
    if (Number.isInteger( Number(year)) ||Number(year)<=0) {
      throw new apiErrors(400, "year cannot be empty");
    }
    updateFields.year = Number(year)
  }
 if (semester !== undefined) {
    if (Number.isInteger( Number(semester)) ||Number(semester)<=0) {
      throw new apiErrors(400, "year cannot be empty");
    }
    updateFields.semester = Number(semester)
  }
  if (Object.keys(updateFields).length() == 0) {
    throw new apiErrors(404, "field should be valid");
  }

  const student = await Student.findByIdAndUpdate(
    {
      _id: req.user.id,
      isActive: true,
    },
    {
      $set: updateFields,
    },
    { new: true,  runValidators: true, }
  )
    .select("-password")
    .populate("department", "departmentName departmentCode");

  if (!student) {
    throw new apiErrors(404, "Student not found or inactive");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, student, "Student profile updated successfully")
    );
});

// getlabasset
const getLabAsset = asyncHandler(async (req, res) => {
  const student = await Student.findOne({_id:req.user._id,isActive:true}) .select("department")
    .lean();
;
  if (!student) {
    throw new apiErrors(404, "Student not found or inactive");
  }

  const labs = await Lab.find({
    department: student.department,
    isActive: true,
  }).select("_id").lean();


  const labId = labs.map((labs) => labs._id);
  const asset = await Asset.find({
    labId: { $in: labId },
    isActive: true,
  }).populate("labId", "labName labNumber").lean;
  return res
    .status(200)
    .json(
      new apiResponse(200, "Department lab assets fetched successfully",asset)
    );
});

// getStudentComplaint


const getStudentComplaint = async(studentId,status=null)=>{
  const filter={
    _id:studentId,
    isActive:true,
  }
  if(status){
    filter.status =status;
  }
  return await Complaint.find(filter) .populate("department", "departmentName departmentCode")
    .populate("labId", "labName labNumber")
    .populate("assignedAssistant", "name")
    .populate("assetId", "assetName assetCode")
    .sort({ createdAt: -1 })
    .lean();
}
// getmycomplaints


const getMyComplaints = asyncHandler(async (req, res) => {
  const id = req.user._id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "There is no valid id");
  }

  const myComplaints = await getStudentComplaint(id);
  if (!myComplaints) {
    throw new apiErrors(404, "There is no complaint exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "compaints fetched successfully", myComplaints));
});

// getmypendingcomplaint

const getMyPendingComplaints = asyncHandler(async (req, res) => {
  const id = req.user.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "There is no valid id");
  }
  const complaints = await getStudentComplaint(id,"Pending")

  if (!complaints) {
    throw new apiErrors(404, "There is no complaint exist");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "compaints fetched successfully", complaints));
});
// getmyresolvedcomplaint

const getMyResolvedComplaints = asyncHandler(async (req, res) => {
  const id = req.user.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "There is no valid id");
  }
  const complaints = await getStudentComplaint(id,"Resolved")

  if (!complaints) {
    throw new apiErrors(404, "There is no complaint exist");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "compaints fetched successfully", complaints));
});

const getMyEscalatedComplaints = asyncHandler(async (req, res) => {
  const id = req.user.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "There is no valid id");
  }
  const complaints = await getStudentComplaint(id,"Escalated")

  if (!complaints) {
    throw new apiErrors(404, "There is no complaint exist");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "compaints fetched successfully", complaints));
});

const getComplaintById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const complaint = await Complaint.findOne({
    _id: id,
    studentId: req.user.id,
    isActive:true,
  })
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("assignedAssistant", "name").lean();

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, "Complaint details fetched successfully", complaint)
    );
});

// const complaintStats = asyncHandler(async (req, res) => {
//   const stats = await Complaint.aggregate([
//     {
//       $match: {
//         studentId: new mongoose.Types.ObjectId(req.user.id),
//       },
//     },
//     {
//       $group: {
//         _id: "$status",
//         count: { $sum: 1 },
//       },
//     },
//   ]);

//   return res
//     .status(200)
//     .json(
//       new apiResponse(200, "Complaint details fetched successfully", stats)
//     );
// });



export{
  registerStudent,
  getMyProfile,
  updateMyProfile,
  getLabAsset,
  getMyComplaints,
  getMyPendingComplaints,
  getMyResolvedComplaints,
  getMyEscalatedComplaints,
  getComplaintById,
}