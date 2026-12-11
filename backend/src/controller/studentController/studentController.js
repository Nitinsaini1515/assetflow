import asyncHandler from "../../utils/asyncHandler";
import { Student } from "../../models/student.model";
import { Department } from "../../models/department.model";
import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";
import { Complaint } from "../../models/complaint.model";

const getMyProfile = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.user.id)
    .select("-password")
    .populat("department", "departmentName departmentCode");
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
  if (name !== undefined) updateFields.name = name;
  if (profilePic !== undefined) updateFields.profilePic = profilePic;
  if (course !== undefined) updateFields.course = course;
  if (year !== undefined) updateFields.year = year;
  if (semester !== undefined) updateFields.semester = semester;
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
    { new: true }
  )
    .select("-passWord")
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
  const student = await Student.findById(req.user.id);
  if (!student) {
    throw new apiErrors(404, "Student not found or inactive");
  }

  const labs = await Lab.find({
    department: student.department,
    isActive: true,
  }).select("_id");
  const labId = labs.map((labs) => labs._id);
  const asset = await Asset.find({
    labId: { $in: labId },
    isActive: true,
  }).populate("labId", "labName labNumber");
  return res
    .status(200)
    .json(
      new apiResponse(200, assets, "Department lab assets fetched successfully")
    );
});

// getmycomplaints

const getMyComplaints = asyncHandler(async(req,res)=>{
  const id = req.user.id;
  if(!mongoose.isValidObjectId(id)){
    throw new apiErrors(404,"There is no valid id")
  }

  const myComplaints = await Complaint.find({
    studentId:id
  }).populate("department","depatmentName departmentCode")
  .populate("labId","labName")
  .populate("assignedAssistant", "name");
  if(!myComplaints){
    throw new apiErrors(404,"There is no complaint exist")
  }
  return res.status(200).json(new apiResponse(200,"compaints fetched successfully",myComplaints))
})


// getmypendingcomplaint

const getMyPendingComplaints = asyncHandler(async(req,res)=>{
  const id = req.user.id;
  if(!mongoose.isValidObjectId(id)){
    throw new apiErrors(404,"There is no valid id")
  }
  const complaints = await Complaint.find({
    studentId:id,
    status:"Pending",
    isActve:true,
  }).populate("department","depatmentName departmentCode")
  .populate("labId","labName")
  .populate("assignedAssistant", "name");
  if(!complaints){
     throw new apiErrors(404,"There is no complaint exist")
  }

  return res.status(200).json(new apiResponse(200,"compaints fetched successfully",complaints))
})
// getmyresolvedcomplaint

const getMyResolvedComplaints = asyncHandler(async(req,res)=>{
  const id = req.user.id;
  if(!mongoose.isValidObjectId(id)){
    throw new apiErrors(404,"There is no valid id")
  }
  const complaints = await Complaint.find({
    studentId:id,
    status:"Resolved",
    isActve:true,
  }).populate("department","depatmentName departmentCode")
  .populate("labId","labName")
  .populate("assignedAssistant", "name");
  if(!complaints){
     throw new apiErrors(404,"There is no complaint exist")
  }

  return res.status(200).json(new apiResponse(200,"compaints fetched successfully",complaints))
})


const getMyEscalatedComplaints = asyncHandler(async(req,res)=>{
  const id = req.user.id;
  if(!mongoose.isValidObjectId(id)){
    throw new apiErrors(404,"There is no valid id")
  }
  const complaints = await Complaint.find({
    studentId:id,
    status:"Escalated",
    isActve:true,
  }).populate("department","depatmentName departmentCode")
  .populate("labId","labName")
  .populate("assignedAssistant", "name");
  if(!complaints){
     throw new apiErrors(404,"There is no complaint exist")
  }

  return res.status(200).json(new apiResponse(200,"compaints fetched successfully",complaints))
})



const getComplaintById = asyncHandler(async (req, res) => {

    const {id} = req.params;

    const complaint = await Complaint.findOne({
        _id: id,
        studentId: req.user.id
    })
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("assignedAssistant", "name");

    if (!complaint) {
        throw new apiErrors(404, "Complaint not found");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            "Complaint details fetched successfully"
        ,complaint,)
    );
});

const complaintStats = asyncHandler(async(req,res)=>{
     const stats = await Complaint.aggregate([
        {
            $match: {
                studentId: new mongoose.Types.ObjectId(req.user.id)
            }
        },
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 }
            }
        }
    ])

     return res.status(200).json(
        new apiResponse(
            200,
            "Complaint details fetched successfully"
        ,stats)      
    );
})