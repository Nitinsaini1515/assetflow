
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

import { Technician } from "../../models/technician.model.js";
import { Department } from "../../models/department.model.js";
import { Complaint } from "../../models/complaint.model.js";
import uploadFiles from "../../utils/cloudinary.js";

const addTechnician = asyncHandler(async (req, res) => {
  const { name, email, password, department, employeeId } =
    req.body;

  if (
    !name?.trim() ||
    !email?.trim() ||
    !password ||
    !department ||
    !employeeId?.trim()
  ) {
    throw new apiErrors(400, "Please enter all fields");
  }

  if (!mongoose.isValidObjectId(department)) {
    throw new apiErrors(400, "Invalid department ID");
  }
  const departmentExist = await Department.exists({
    _id: department,
    isActive:true,
  });

  if (!departmentExist) {
    throw new apiErrors(404, "Department not found");
  }
  const mainEmail = email.trim().toLowerCase();
  const mainEmpId = employeeId.trim().toUpperCase();

  const technicianExist = await Technician.findOne({
    $or: [{ email:mainEmail }, { employeeId:mainEmpId }],
  });

  if (technicianExist) {
    throw new apiErrors(409, "Technician already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const technician = await Technician.create({
    name:name.trim(),
    email:mainEmail,
    password: hashedPassword,
    department,
    employeeId:mainEmpId,
    role: "technician",
  });

 const result = await Technician.findById(technician._id)
    .select("-password")
    .populate("department", "departmentName departmentCode")
    .lean();
  return res
    .status(201)
    .json(new apiResponse(201, "Technician added successfully",result));
});

const getAllTechnicians = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
 const technicians = await Technician.find(filter)
    .select("-password")
    .populate("department", "departmentName departmentCode")
    .sort({ createdAt: -1 })
    .lean();
  return res
    .status(200)
    .json(
      new apiResponse(200, "Technicians fetched successfully",technicians)
    );
});

const updateTechnician = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, email, department, employeeId, profilePic } =
    req.body;

    const idCardphoto = req.files?.path
    if(!mongoose.Types.ObjectId.isValid
      (id)
    ){
      throw new apiErrors(404,"Id shoud be valid")
    }

  const updateFields ={}
  if(name!=undefined){
    if(name?.trim()||typeof name!="string"){
      throw new apiErrors(400, "Name cannot be empty");
    }
    updateFields.name=name
  }

  // if email change then otp aana chayea 
  if(email!=undefined){
    if(email?.trim()||typeof email!="string"){
      throw new apiErrors(400, "email cannot be empty");
    }


     const normalizedEmail = email.trim().toLowerCase();

    const emailExist = await Technician.exists({
      email: normalizedEmail,
      _id: { $ne: id },
    });

    if (emailExist) {
      throw new apiErrors(409, "Email already in use");
    }

    updateFields.email = normalizedEmail;
  }
  if(department!=undefined){
    if(department?.trim()||typeof department!="string"){
      throw new apiErrors(400, "department cannot be empty");
    }
    updateFields.department=department
  }
  if(employeeId!=undefined){
    if(employeeId?.trim()||typeof employeeId!="string"){
      throw new apiErrors(400, "employeeId cannot be empty");
    }
    updateFields.employeeId=employeeId
  }
  if(profilePic!=undefined){
    if(profilePic?.trim()||typeof profilePic!="string"){
      throw new apiErrors(400, "profilePic cannot be empty");
    }
    updateFields.profilePic=profilePic
  }
  if(idCardphoto){
    const photoUploading = await uploadFiles(idCardphoto);
    if(!photoUploading){
      throw new apiErrors(409,"Photo uploading error")
    }
    updateFields.idCardphoto=photoUploading;
  }

  
  let filter = { _id: id ,isActive:true};
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const updateTechnician = await Technician.findOneAndUpdate(
    {
      filter,
    },

    {
    $set:updateFields
    },
    { new: true ,runValidators :true}
  ) .select("-password")
    .populate("department", "departmentName departmentCode")
    .lean();


  if (!updateTechnician) {
    throw new apiErrors(404, "Technician not found or inactive");
  }

  return res.status(200).json(
    new apiResponse(200, "Technician updated successfully", updateTechnician)
  );
});

const deactivateTechnician = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if(!mongoose.Types.ObjectId.isValid
      (id)
    ){
      throw new apiErrors(404,"Id shoud be valid")
    }
  const filter = {
    id: _id,
    isActive: true,
  };
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const technician = await Technician.findOneAndUpdate(
    {
      filter,
    },
    {
      isActive: false,
    },
    {
      new: true,
      runValidators:true,
    }
  ).select("-password")
    .lean();

  if (!technician) {
    throw new apiErrors(404, "Technician not found or already inactive");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, "Technician deactivated successfully", technician)
    );
});

const activateTechnician = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const filter = {
    id: _id,
    isActive: true,
  };
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const technician = await Technician.findOneAndUpdate(
    {
      filter,
    },
    {
      isActive: false,
    },
    {
      new: true,
      runVlidators:true,
    }
  ).select("-password")
    .lean();

  if (!technician) {
    throw new apiErrors(404, "Technician not found or already active");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, "Technician activated successfully", technician)
    );
});

const getMyProfile = asyncHandler(async (req, res) => {
  const myProfile = await Technician.findOne({_id:req.user.id,isActive:true})
    .select("-password")
    .populate("department", "departmentName departmentCode").lean();

  if (!myProfile) {
    throw new apiErrors(404, "Technician not found");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Profile fetched successfully", myProfile));
});


const updateMyProfile = asyncHandler(async (req, res) => {
  const { name, profilePic } = req.body;
  const updateFields = {}
 if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      throw new apiErrors(400, "Name cannot be empty");
    }
    updateFields.name = name.trim();
  }

  if (profilePic !== undefined) {
    if (typeof profilePic !== "string") {
      throw new apiErrors(400, "Invalid profile picture");
    }
    updateFields.profilePic = profilePic.trim();
  }

    if (Object.keys(updateFields).length === 0) {
    throw new apiErrors(400, "At least one valid field is required");
  }

  const technician = await Technician.findByIdAndUpdate(
    req.user.id,
    {
     $set: updateFields,
    },
    {
      new: true,
      runValidators: true,
    }
  ).select("-password")
    .populate("department", "departmentName departmentCode")
    .lean();

  if (!technician) {
    throw new apiErrors(404, "Technician not found");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Profile updated successfully",technician));
});

const getMyComplaints = asyncHandler(async (req, res) => {
  const getComplaints = await Complaint.find({
    assignedTechnician: req.user.id,
  })
    .select("-password")
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email");
  return res.status(200).json(
    new apiResponse(
      200,

      "Your complaints fetched successfully",
      getComplaints
    )
  );
});

const technicianComplaints = async(assignedTechnician,currentLevel,isActive,status=null)=>{
  const filter = {
    assignedTechnician,
    currentLevel,
    isActive,
  }
  if(status){
    filter.status = status
  }
  return await Complaint.find(filter)  .select("-password")
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email").lean();
}


const getPendingComplaints = asyncHandler(async (req, res) => {
  const complaints = await technicianComplaints(req.user.id,"Technician",true,"Pending")

  if (!complaints) {
    throw new apiErrors(404, "complaints not found");
  }
  return res.status(200).json(
    new apiResponse(
      200,

      "Pending complaints fetched successfully",
      complaints
    )
  );
});
const getResolvedComplaints = asyncHandler(async (req, res) => {
  const complaints = await technicianComplaints(req.user.id,"Technician",true,"Resolved")
  if (!complaints) {
    throw new apiErrors(404, "complaints not found");
  }
  return res.status(200).json(
    new apiResponse(
      200,
      "Pending complaints fetched successfully",
      complaints
    )
  );
});

const getComplaintById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  const complaint = await Complaint.findOne({
    _id: id,
    assignedTechnician: req.user.id,
     isActive: true,
  })
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email")
    .populate("assignedAssistant", "name email")
    .populate("assignedTechnician", "name email")
      .lean();

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found");
  }

  return res
    .status(200)
    .json(
      new apiResponse(200, complaint, "Complaint details fetched successfully")
    );
});

const startComplaint = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }
  const complaint = await Complaint.find(
    {
      _id: id,
      assignedTechnician: req.user.id,
      status: "Assigned",
      currentLevel: "Technician",
       isActive: true,
    },
    {
      $set: {
        status: "inProgress",
      },
    },
    {
      new: true,
      runValidators:true,
    }
  );
  if (!complaint) {
    throw new apiErrors(404, "Complaint not found or not assigned to you");
  }

  return res.status(200).json(
    new apiResponse(
      200,

      "Complaint work started successfully",
      complaint
    )
  );
});

const resolveComplaint = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { technicianRemark, resolution } = req.body;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  if (
    typeof technicianRemark !== "string" ||
    !technicianRemark.trim() ||
    typeof resolution !== "string" ||
    !resolution.trim()
  ) {
    throw new apiErrors(400, "Technician remark and resolution are required");
  }

  const complaint = await Complaint.findOneAndUpdate(
    {
      _id: id,
      assignedAssistant: req.user.id,
      status: "inProgress",
      currentLevel: "Technician",
          isActive: true,
    },
    {
      $set: {
        status: "Resolved",
        resolution: resolution.trim(),
        technicianRemark: technicianRemark.trim(),
        resolvedAt: new Date(),
      },
    },
    {
      new: true,
      runValidators:true,
    }
  ).lean();
  if (!complaint) {
    throw new apiErrors(404, "Complaint not found or not assigned to you");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Complaint resolved successfully", complaint));
});
export {addTechnician,getAllTechnicians,updateTechnician,deactivateTechnician,activateTechnician,getMyProfile,updateMyProfile,getMyPendingComplaints,getResolvedComplaints,getComplaintById,startComplaint,resolveComplaint}