import { Assistant } from "../../models/labAssistant.model";
import apiResponse from "../../utils/apiResponse";
import apiErrors from "../../utils/apiErrors";
import asyncHandler from "../../utils/asyncHandler";
import { Department } from "../../models/department.model";
import { Lab } from "../../models/labs.model";
import { Complaint } from "../../models/complaint.model";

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
    name ||
    !department ||
    !assignedLab ||
    !email ||
    !password ||
    !phone ||
    !employeeId ||
    !idCardPhoto
  ) {
    throw new apiErrors(400, "All field is requried");
  }
  if (
    !mongoose.isValidObjectId(department) ||
    !mongoose.isValidObjectId(assignedLab)
  ) {
    throw new apiErrors(400, "All should be valid");
  }
  const existingAssistant = await Assistant.findOne({
    $or: [
      { email: email.toLowerCase().trim() },
      { employeId: employeId.trim() },
    ],
  });
  if (existingAssistant) {
    throw new apiErrors(409, "Lab assistant already exists");
  }

  const departmentExist = await Department.findOne({
    _id: department,
    isActive: true,
  });
  const labbelong = await Lab.findOne({
    _id: assignedLab,
    isAcitve: true,
    department: department,
  });
  if (!labbelong) {
    throw new apiErrors(404, "Lab not found in this department or inactive");
  }
  if (req.user.role === "admin" && req.user.department != String(department)) {
    throw new apiErrors(403, "You can only add assistant to your department");
  }

  const hashPassword = await bcrypt.hash(password, 12);
  const assistant = await Assistant.create({
    name,
    role: "labAssistant",
    department,
    assignedLab,
    email: email.toLowerCase().trim(),
    password: hashPassword,
    phone,
    employeeId: employeeId.trim(),
    idCardPhoto,
    isActive: true,
  });
  const assistantshow = await Assistant.findById(assistant._id).select(
    "-password"
  );
  return res
    .status(200)
    .json(
      new apiResponse(200, "assistant created successfully", assistantshow)
    );
});

// get all lab assistant
const getAllLabAssistant = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role == "admin") {
    filter.department = user.req.department;
  }
  const allAssistant = await Assistant.find(filter)
    .select("-password")
    .populate("department", "departmentName departmentCode")
    .populate("assignedLab", "LabName ,labCode");
  return res
    .status(200)
    .json(
      new apiResponse(200, "Lab assistants fetched successfully", allAssistant)
    );
});

const getById = asyncHandler(async (req, res) => {
  const labAssistantId = res.params;

  const assistantExist = await Assistant.findById(id)
    .select("-password")
    .populat("department departmentName departmentCode");
  populate("assignedLab", "LabName ,labCode");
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
  const id = req.params;
  if (!mongoose.isValidObjectId(id)) {
    throw new apiErrors(400, "Id should be valid");
  }

  const assistantExist = await Assistant.findOneAndUpdate(
    {
      _id: id,
      isActive: true,
      ...(req.usr.role == "admin" ? { department: user.res.department } : {}),
    },
    { $set: { isActive: false } },
    {
      new: true,
    }
  ).select("-password");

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
const activateLabAssistant = asyncHandler(async (req, res) => {
  const id = req.params;
  if (!mongoose.isValidObjectId(id)) {
    throw new apiErrors(400, "Id should be valid");
  }

  const assistantExist = await Assistant.findOneAndUpdate(
    {
      _id: id,
      isActive:false,
      ...(req.usr.role == "admin" ? { department: user.res.department } : {}),
    },
    { $set: { isActive: true} },
    {
      new: true,
    }
  ).select("-password");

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
  const id= req.user.id
  if(!mongoose.isValidObjectId(id)){
    throw new apiErrors(404,"Not a valid id")
  }

  const labsFind = await Lab.find({
    assignedAssistant:id
  }).populate("department","departmentName departmentCode")
})


// getassignedlabasset

// const getAssignetLabAsset

// getassignetcompaints
const getAssignedComplaints = asyncHandler(async(req,res)=>{
  const complaints = await Complaint.find({
    assignedAssistant:req.user.id,
    currentLevel:["LabAssistant"] ,
    status:"assigned" 
  })
  .populate("studentId","name email")
  .populate("assetId")
  .sort({createdAt:-1})
   return res.status(200).json(
    new apiResponse(200, "Assigned complaints fetched successfully",complaints)
  );
})


// getpendingcomplaints
const getpendingComplaints = asyncHandler(async(req,res)=>{
  const complaints = await Complaint.find({
    assignedAssistant:req.user.id,
    currentLevel:["LabAssistant"],
    status:["pending","assigned"]  
  })
  .populate("studentId","name email")
  .populate("assetId")
  .sort({createdAt:-1})
   return res.status(200).json(
    new apiResponse(200, "Assigned complaints fetched successfully",complaints)
  );
})

const getMyResolvedComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({
    assignedAssistant: req.user.id,
    status: "Resolved",
    currentLevel:"LabAssistant"
  })
  .populate("studentId","name email")
  .populate("assetId")
  .sort({ resolvedAt: -1 });

  return res.status(200).json(
    new apiResponse(200, "Resolved complaints fetched successfully",complaints)
  );
});