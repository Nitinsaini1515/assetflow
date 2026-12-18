
import mongoose from "mongoose";
import { randomUUID } from "crypto";

import { Complaint } from "../../models/complaint.model.js";
import { Student } from "../../models/student.model.js";
import { Lab } from "../../models/lab.model.js";
import { Asset } from "../../models/asset.model.js";
import { Assistant } from "../../models/labAssistant.model.js";
import { Technician } from "../../models/technician.model.js";

import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";


const createComplaint = asyncHandler(async (req, res) => {
  const { labId, assetId, subject, description, category, priority } = req.body;

  if (
    !assetId ||
    !description ||
    !category ||
    !priority ||
    !subject ||
    !labId
  ) {
    throw new apiErrors(400, "Please enter valid fields");
  }

  if (
    !mongoose.Types.ObjectId.isValid(assetId) ||
    !mongoose.Types.ObjectId.isValid(labId)
  ) {
    throw new apiErrors(400, "enter valid id");
  }

  const studentExists = await Student.exists({
    _id: req.user._id,
    isActive: true,
  });
  if (!studentExists) {
    throw new apiErrors(400, "No such student Exist");
  }

  const labExists = await Lab.findOne({ _id: labId, isActive: true }).select(
    "department"
  );
  if (!labExists) {
    throw new apiErrors(400, "No such student Exist");
  }

  const assetExist = await Assest.exists({
    _id: assetId,
    isActive: true,
    labId: labId,
  });

  if (!assetExist) {
    throw new apiErrors(400, "No such asset Exist");
  }
  const assistantId = labExists.assignedAssistant || null;

  if (assistantId) {
    const assistantExists = await Assistant.exists({
      _id: assistantId,
      isActive: true,
    });

  const complaint = await Complaint.create({
    complaintNumber:`CMP-${randomUUID}`,
    department:labExists.department,
    studentId:req.urer._id,
    labId:labExists,
    assetId,
    subject,
    description,
    category,
    assignedAssistant:assistantId,
    priority: priority || "Medium",
    currentLevel :"Assistant",
    status:assistantId?"Assigned":"Pending",
  });
  return res
    .status(200)
    .json(new apiResponse(200, "Complaint is created successfully", complaint));
});

// get all complain
const getAllCompalints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find();
  if (!complaints) {
    throw new apiErrors(400, "There is error in fetching of complaint");
  }
  return res
    .status()
    .json(new apiResponse(200, "complaint fetched successfully", complaints));
});
// get compalin by id

const getCompalintById = asyncHandler(async (req, res) => {
  const {id} = req.params
  if(!mongoose.Types.ObjectId.isValid(id)){
    throw new apiErrors(404,"the id is not valid")
  }

  const filter ={
    isActive:true,
    _id:id,
  }


  if(req.user.role ==="Admin"){
    filter.department = req.user.department
  }

  const complaints = await Complaint.findOne(filter);
  if (!complaints) {
    throw new apiErrors(400, "There is error in fetching of complaint");
  }
  return res
    .status()
    .json(new apiResponse(200, "complaint fetched successfully", complaints));
});
// get my complaints

const getMyComplaints = asyncHandler(async (req, res) => {
  const studentId = req.user.id;
  const complaints = await Complaint.find({ studentId });
  if (!complaints) {
    throw new apiErrors(400, "no complaint exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "complaint fetched successfully", complaints));
});

//pending complaints
const pendingComplaints = asyncHandler(async (req, res) => {
const filter={
  status:"Pending",
  isActive:true,
}
if(req.user.role=="Admin"){
  filter.department = req.user.department
}
  const complaints = await Complaint.find(filter);
  if (!complaints) {
    throw new apiErrors(400, "no complaint exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "complaint fetched successfully", complaints));
});

// my pending compalints
const myPendingComplaints = asyncHandler(async (req, res) => {
  const studentId = req.user.id;
  const complaints = await Complaint.find({
    status: pending,
    studentId,
    isActive:true,
  });
  if (!complaints) {
    throw new apiErrors(400, "no complaint exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "complaint fetched successfully", complaints));
});

// soft delete ,
const softDeleteComplaint = asyncHandler(async (req, res) => {
  const { delComplaint } = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(delComplaint)) {
    throw new apiErrors(401, "There are an error of fetching the complaint");
  }
  const complaint = await Complaint.getByIdAndUpdate(
    {_id:delComplaint,
    isActive:true},
    {$set:{ isActive: false} },
    { new: true }
  );
  return res.status(200).json(new apiResponse(200, "Deleted successfully", {}));
});

// delete proper
const deleteCompaint = asyncHandler(async (req, res) => {
  const { delComplaint } = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(delComplaint)) {
    throw new apiErrors(401, "There are an error of fetching the complaint");
  }
  const complaint = await Complaint.findByIdAndDelete(delComplaint);
  if (!complaint) {
    throw new apiErrors(401, "There are an error of deleting the complaint");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Permanent Deleted successfully", {}));
});

// get assistant assigned complaints

const assignedAssistantComplaint = asyncHandler(async (req, res) => {
  const assistantId = req.user.id;
  const assistantExist = await Assistant.exists({ _id: assistantId });
  if (!assistantExist) {
    throw new apiErrors(400, "No Assistant exist");
  }
  const complaints = await Complaint.find({ assignedAssistant: assistantId });
  if (!complaints) {
    throw new apiErrors(
      400,
      "There is no complaint assigned to this assistant"
    );
  }
  return res
    .status(200)
    .json(new apiResponse(200, "complaints fetched successfully", complaints));
});

// 2. updateComplaintStatus – Assistant complaint ko InProgress kare.
const updateComplaintStatus = asyncHandler(async (req, res) => {
  const {complaintId} = req.params;
   if (!mongoose.Types.ObjectId.isValid(delComplaint)) {
    throw new apiErrors(401, "There are an error of fetching the complaint");
  }
  const complaint = await Complaint.findByIdAndUpdate(
    {
      _id: complaintId,
      assignedAssistant: req.user.id,
      status: "Assigned",
      currentLevel:"LabAssistant",
      isActive:true,
    },
    { $set: { currentLevel: "LabAssistant", status: "InProgress" } },
    { new: true }
  );

  if (!complaint) {
    throw new apiErrors(404, "no complaint exist");
  }
  return res
    .status(200)
    .json(
      new apiResponse(200, complaint, "Complaint status updated successfully")
    );
});

const resolveComplaint = asyncHandler(async (req, res) => {
  const { complaintId } = req.params;
  const { resolution } = req.body;

  if (!mongoose.Types.ObjectId.isValid(complaintId)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  if (!resolution || !resolution.trim()) {
    throw new apiErrors(400, "Resolution is required");
  }

  const complaint = await Complaint.findOneAndUpdate(
    {
      _id: complaintId,
      assignedAssistant: req.user.id,
      status: "InProgress",
      currentLevel:"LabAssistant",
      isActive:true,
    },
    {
      $set: {
        status: "Resolved",
        resolution: resolution.trim(),
        resolvedAt: new Date(),
      },
    },
    { new: true }
  );

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found or cannot be resolved");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Complaint resolved successfully", complaint));
});

const escalateComplaint = asyncHandler(async (req, res) => {
  const { complaintId } = req.params;
  const { assistantRemark } = req.body;

   if (!mongoose.Types.ObjectId.isValid(complaintId)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  if (!assistantRemark || !assistantRemark.trim()) {
    throw new apiErrors(400, "Escalation reason is required");
  }
  
  const complaint = await Complaint.findOneAndUpdate(
    {
      _id: complaintId,
      assignedAssistant: req.user.id,
      status: "InProgress",
      isActive:true,
      currentLevel:"LabAssistant"
    },
    {
      $set: {
        status: "Escalated",
        currentLevel: "Technician",
        assistantRemark: assistantRemark.trim(),
        escalatedAt: new Date(),
      },
    },
    { new: true, runValidators: true }
  );

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found or cannot be escalated");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Complaint escalated successfully", complaint));
});

// solved by technician?
const technicianComplaints = asyncHandler(async(req,res)=>{
    const { complaintId } = req.params;
  const { technicianId } = req.body;

  if (
    !mongoose.Types.ObjectId.isValid(complaintId) ||
    !mongoose.Types.ObjectId.isValid(technicianId)
  ) {
    throw new apiErrors(400, "Invalid complaint or technician ID");
  }

  const technicianExists = await Technician.exists({
    _id: technicianId,
    department: req.user.department,
    isActive: true,
  });
    if (!technicianExists) {
    throw new apiErrors(404, "Technician not found in your department");
  }
 const complaint = await Complaint.findOneAndUpdate(
    {
      _id: complaintId,
      department: req.user.department,
      currentLevel: "Technician",
      status: "Escalated",
      assignedTechnician: null,
      isActive: true,
    },
   {
      $set: {
        assignedTechnician: technicianId,
     }  ,
    $push: {
        technicianHistory: {
          technician: technicianId,
          assignedAt: new Date(),
          action: "Assigned",
        },
      },
    },

     {
      new: true,

     }
  )
  if (!complaint) {
    throw new apiErrors(409, "Complaint unavailable for technician assignment");
  }

  return res.status(200).json(
    new apiResponse(200, "Technician assigned successfully", complaint)
  );
})
// technician get assigned complaints
const getTechnicianComplaints = asyncHandler(async(req,res)=>{

})
// technician resolve complaint

const technicianResolveComplaint =  asyncHandler(async(req,res)=>{

})
// technician escalate complaint 
const technicianEscalatecomplaint =  asyncHandler(async(req,res)=>{

})

// admin resolve complaint 
const resolveByAdmin = asyncHandler(async (req, res) => {
  const { complaintId } = req.params;
  const { resolution } = req.body;

  if (!mongoose.Types.ObjectId.isValid(complaintId)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  if (!resolution || !resolution.trim()) {
    throw new apiErrors(400, "Resolution is required");
  }

  const complaint = await Complaint.findOneAndUpdate(
    {
      _id: complaintId,
      department: req.user.department,
      currentLevel: "Admin",
      status: "Escalated",
      isActive: true,
    },
    {
      $set: {
        status: "Resolved",
        resolution: resolution.trim(),
        resolvedAt: new Date(),
      },
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found or cannot be resolved");
  }

  return res.status(200).json(
    new apiResponse(200, "Complaint resolved by Admin", complaint)
  );
});



export {
  createComplaint,
  getAllCompalints,
  getCompalintById,
  getMyComplaints,
  pendingComplaints,
  myPendingComplaints,
  softDeleteComplaint,
  deleteCompaint,
  assignedAssistantComplaint,
  updateComplaintStatus,
  resolveComplaint,
  escalateComplaint,
  technicianComplaints,
  getTechnicianComplaints,
  technicianResolveComplaint,
  technicianEscalatecomplaint,
  resolveByAdmin,
  resolveByAdmin
}