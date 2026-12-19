import { Assistant } from "../../models/labAssistant.model";
import apiResponse from "../../utils/apiResponse";
import apiErrors from "../../utils/apiErrors";
import asyncHandler from "../../utils/asyncHandler";
import { Department } from "../../models/department.model";
import { Lab } from "../../models/labs.model";
import { Complaint } from "../../models/complaint.model";
import bcrypt from "bcrypt"

const addLabAssistant = asyncHandler(async (req, res) => {
  const {
    name,
    department,
    assignedLab,
    email,
    password,
    phone,
    employeeId,
    idCardPhoto,
  } = req.body;

  if (
   !name?.trim()||
    !department ||
    !assignedLab ||
    !email?.trim()||
    !password ||
    !phone ||
    !employeeId ||
    !idCardPhoto
  ) {
    throw new apiErrors(400, "All field is requried");
  }
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }

  if (
    !mongoose.Types.ObjectId.isValid(department) ||
    !mongoose.Types.ObjectId.isValid(assignedLab)
  ) {
    throw new apiErrors(400, "Invalid department or lab ID");
  }
  if(req.user.role==="admin"&&req.user.department!=department){
    throw new apiErrors(403,"You can add something into you department only")
  }

  const existingAssistant = await Assistant.findOne({
    $or: [
      { email: email.toLowerCase().trim() },
      { employeeId: employeeId.trim().toUpperCase() },
    ],
  });
  if (existingAssistant) {
    throw new apiErrors(409, "Lab assistant already exists");
  }

  const departmentExist = await Department.findOne({
    _id: department,
    isActive: true,
  });

   if (!departmentExist) {
    throw new apiErrors(404, "Active department not found");
  }

  const labbelong = await Lab.findOne({
    _id: assignedLab,
    isAcitve: true,
    department: department,
  });
  if (!labbelong) {
    throw new apiErrors(404, "Lab not found in this department or inactive");
  }

  const labAlreadyAssigned = await Assistant.exists({
    assignedLab,
    isActive: true,
  });

  if (labAlreadyAssigned) {
    throw new apiErrors(409, "This lab already has an active assistant");
  }

  const hashPassword = await bcrypt.hash(password, 12);
  const assistant = await Assistant.create({
    name:name.trim(),
    role: "labAssistant",
    department,
    assignedLab,
    email: email.toLowerCase().trim(),
    password: hashPassword,
    phone:String(phone).trim(),
    employeeId: employeeId.trim().toUpperCase(),
    idCardPhoto,
    isActive: true,
  });
  const assistantshow = await Assistant.findById(assistant._id).select("-password")
    .populate("department", "departmentName departmentCode")
    .populate("assignedLab", "labName labNumber")
    .lean();

  return res
    .status(200)
    .json(
      new apiResponse(200, "assistant created successfully", assistantshow)
    );
});

// get all lab assistant
const getAllLabAssistant = asyncHandler(async (req, res) => {
 if(!["admin","superAdmin"].includes(req.ure.role)){
  throw new apiErrors(404,"not a valid user")
 }
  let filter = {};
  if (req.user.role == "admin") {
    filter.department = user.req.department;
  }
  const allAssistant = await Assistant.find(filter)
    .select("-password")
    .sort({createdAt:-1})
    .populate("department", "departmentName departmentCode")
    .populate("assignedLab", "LabName ,labCode").lean();
  return res
    .status(200)
    .json(
      new apiResponse(200, "Lab assistants fetched successfully", allAssistant)
    );
});

const getById = asyncHandler(async (req, res) => {
  const {labAssistantId} = res.params;
if(!mongoose.Types.ObjectId.isValid(labAssistantId)){
  throw new apiErrors(404,"Not a valid id")
}


const filter ={
  _id:labAssistantId
}
if(req.user.role=="admin"){
  filter.department=req.user.department
}else if (req.user.role !== "superAdmin") {
    filter._id = req.user._id;
  }

  const assistantExist = await Assistant.findOne({filter})
    .select("-password")
    .populat("department departmentName departmentCode");
  populate("assignedLab", "LabName ,labCode").lean()
  if (
    req.user.role === "admin" &&
    req.user.department != facultyExist.department
  ) {
    throw new apiErrors(400, "you don't have access of this assistant");
  }
  return res
    .status()
    .json(new apiResponse(200, "faculty fetched successfully", assistantExist));
});

// deactivate lab assistant

const deactivateLabAssistant = asyncHandler(async (req, res) => {
  const {assistantId} = req.params;
  if (!mongoose.Types.ObjectId.isValid(assistantId)) {
    throw new apiErrors(400, "Invalid assistant ID");
  }
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }
  const filter ={
    _id:assistantId,
    isActive:true,
  }
  if(req.user.role=="admin"){
    filter.department = req.user.department
  }


  const assistantExist = await Assistant.findOneAndUpdate(
    {
      filter
      // _id: id,
      // isActive: true,
      // ...(req.usr.role == "admin" ? { department: user.res.department } : {}),
    },
    { $set: { isActive: false } },
    {
      new: true,
      runValidators: true
    }
  ).select("-password").lean();

  if (!assistantExist) {
    throw new apiErrors(404, "Assistant not found or already inactive");
  }
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        "Lab assistant deactivated successfully",
        assistantExist
      )
    );
});

// activate lab assitant

const activateLabAssistant = asyncHandler(async (req, res) => {
 const {assistantId} = req.params;
  if (!mongoose.Types.ObjectId.isValid(assistantId)) {
    throw new apiErrors(400, "Invalid assistant ID");
  }
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }
  const filter ={
    _id:assistantId,
    isActive:true,
  }
  if(req.user.role=="admin"){
    filter.department = req.user.department
  }

  const assistantExist = await Assistant.findOneAndUpdate(
    {
      // _id: id,
      // isActive:false,
      // ...(req.usr.role == "admin" ? { department: user.res.department } : {}),
      filter
    },
    { $set: { isActive: true} },
    {
      runValidator:true,
      new: true,
    }
  ).select("-password").lean();;

  if (!assistantExist) {
    throw new apiErrors(404, "Assistant not found or already active");
  }
  return res
    .status(200)
    .json(
      new apiResponse(
        200,
        "Lab assistant activated successfully",
        assistantExist
      )
    );
});


// getmylabs

const getAssignedLab = asyncHandler(async(req,res)=>{
  const {id}= req.user._id
  
 const assistant = await Assistant.findOne({
    _id: id,
    isActive: true,
  })
     .populate("assignedLab", "labName labNumber floor capacity department")
    .lean();

   if (!assistant) {
    throw new apiErrors(404, "Active assistant not found");
  }

  if (!assistant.assignedLab) {
    throw new apiErrors(404, "No lab assigned to this assistant");
  }

  return res.status(200).json(
    new apiResponse(200, "Assigned lab fetched successfully", assistant.assignedLab)
  );
})


// getassignedlabasset

// const getAssignetLabAsset

// getassignetcompaints
const getAssignedComplaints = asyncHandler(async(req,res)=>{
 const asistantId = req.user._id
  const complaints = await Complaint.find({
    assignedAssistant:asistantId,
    currentLevel:["LabAssistant"] ,
    status:"assigned" ,
    isActive:true,
  })
  .populate("studentId","name email")
  .populate("assetId","assetCode assetName")
  .sort({createdAt:-1})
  .lean()
   return res.status(200).json(
    new apiResponse(200, "Assigned complaints fetched successfully",complaints)
  );
})


// getpendingcomplaints
const getPendingComplaints = asyncHandler(async(req,res)=>{
  const complaints = await Complaint.find({
    assignedAssistant:req.user.id,
    currentLevel:["LabAssistant"],
    status:{$in:["pending","assigned"]}  
  })
  .populate("studentId","name email")
  .populate("assetId","assetCode assetName")
  .sort({createdAt:-1})
  .lean()
   return res.status(200).json(
    new apiResponse(200, "Assigned complaints fetched successfully",complaints)
  );
})

const getMyResolvedComplaints = asyncHandler(async (req, res) => {

  const complaints = await Complaint.find({
    assignedAssistant: req.user._id,
    status: "Resolved",
    isActive:true,
  })
  .populate("studentId","name email")
  .populate("assetId")
  .sort({ resolvedAt: -1 })
  .lean()

  return res.status(200).json(
    new apiResponse(200, "Resolved complaints fetched successfully",complaints)
  );
});

export{
   addLabAssistant,
  getAllLabAssistant,
  getById,
  deactivateLabAssistant,
  activateLabAssistant,
  getAssignedLab,
  getAssignedComplaints,
  getPendingComplaints,
  getMyResolvedComplaints,
}