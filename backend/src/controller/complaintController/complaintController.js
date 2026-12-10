import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { Complaint } from "../../models/complaint.model.js";
import { Student } from "../../models/student.model.js";
import { Assistant } from "../../models/labAssistant.model.js";
import mongoose from "mongoose";
// update complaint
// update compaint status
// assign complaint
// create complaint
const createComplaint = asyncHandler(async (req, res) => {
  const {
    department,
    studentId,
    labId,
    assetId,
    subject,
    assignedAssistant,
    description,
    category,
    priority,
  } = req.body;

  if (
    !department ||
    !description ||
    !category ||
    !priority ||
    !subject ||
    !assetId ||
    !assignedAssistant ||
    !studentId ||
    !labId
  ) {
    throw new apiErrors(400, "Please enter valid fields");
  }

  const validation = [department, labId, assetId, studentId, assignedAssistant];
  for (const id of validation) {
    if (!mongoose.Schema.Types.isValid(id)) {
      throw new apiErrors(400, `the ${id} is not valid`);
    }
  }
  const studentExists = await Student.exists({ _id: studentId });
  if (!studentExists) {
    throw new apiErrors(400, "No such student Exist");
  }
  const labExists = await Lab.exists({ _id: labId });
  if (!labExists) {
    throw new apiErrors(400, "No such student Exist");
  }

  const assignedAssistantExsist = await Assistant.exists({
    _id: assignedAssistant,
  });
  if (!assignedAssistantExsist) {
    throw new apiErrors(400, "There is no assistant");
  }

  const assetExist = await Student.exists({
    _id: assetId,
    isActive: true,
    labId: labId,
  });

  if (!assetExist) {
    throw new apiErrors(400, "No such asset Exist");
  }

  const complaint = await Complaint.create({
    department,
    studentId,
    labId,
    assetId,
    subject,
    description,
    category,
    assignedAssistant,
    priority: priority || "Medium",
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
  const complaints = await Complaint.findById(req.params._id);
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
  const complaints = await Complaint.find({
    status: pending,
  });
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
  if (!delComplaint) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  const complaint = await Complaint.getByIdAndUpdate(
    delComplaint,
    { isActive: false },
    { new: true }
  );
  return res.status(200).json(new apiResponse(200, "Deleted successfully", {}));
});

// delete proper
const deleteCompaint = asyncHandler(async (req, res) => {
  const { delComplaint } = req.params.id;
  if (!delComplaint) {
    throw new apiErrors(401, "There are an error of deleting the Block");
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
const updateComplaint = asyncHandler(async (req, res) => {
  const complaint = req.params.id;
  const assistant = req.user.id;
  if (!complaint || !assistant) {
    throw new apiErrors(400, "Enter valid details");
  }
  const assistantExist = await Assistant.exists({ _id: assistant });
  if (!assistantExist) {
    throw new apiErrors(400, "No Assistant exist");
  }
  const complaintExist = await Complaint.exists({
    _id: complaint,
    assistantExist,
    status: "Assigned",
  });
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exist");
  }
  ((Complaint.status = "InProgress"),
    (Complaint.currentLevel = "LabAssistant"));
  await Complaint.save();
  return res
    .status(200)
    .json(new apiResponse(200, "Complaint assigned successfully"));
});

// resolve by assistant
const resolveByAssistant = asyncHandler(async (req, res) => {
  const assistantRemark = req.body;
  const complaint = req.params.id;
  const assistant = req.user.id;
  if (!complaint || !assistant || !assistantRemark) {
    throw new apiErrors(400, "Enter valid details");
  }
  const assistantExist = await Assistant.exists({ _id: assistant });
  if (!assistantExist) {
    throw new apiErrors(400, "No Assistant exist");
  }
  const complaintExist = await Complaint.exists({
    _id: complaint,
    assistantExist,
    currentLevel: "LabAssistant",
    status: "inProgress",
  });
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exist");
  }
  Complaint.status = "Resolved";
  if (assistantRemark) {
    Complaint.assistantRemark = assistantRemark;
  }
  await Complaint.save();
  return res
    .status(200)
    .json(new apiResponse(200, "Probelm solve successfully"));
});

// 3. escalateComplaint – Assistant se Technician ko forward kare.

const escalateComplaintToTechnician = asyncHandler(async (req, res) => {
  const assistantRemark = req.body;
  const complaint = req.params.id;
  const assistant = req.user.id;
  if (!complaint || !assistant || !assistantRemark) {
    throw new apiErrors(400, "Enter valid details");
  }
  const assistantExist = await Assistant.exists({ _id: assistant });
  if (!assistantExist) {
    throw new apiErrors(400, "No Assistant exist");
  }
  const complaintExist = await Complaint.exists({
    _id: complaint,
    assistantExist,
    currentLevel: "LabAssistant",
    status: "inProgress",
  });
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exist");
  }
  Complaint.status = "Escalated";
  Complaint.currentLevel = "Admin";
  if (assistantRemark) {
    Complaint.assistantRemark = assistantRemark;
  }
  await Complaint.save();
  return res.status(200).json(new apiResponse(200, "Escalated"));
});

// solved by technician?

const solvedByTechnician = asyncHandler(async (req, res) => {
  const complaint = req.params.id;
  const technicianId = req.user.body;
  const { technicianRemark } = req.body;
  if (!complaint || !technicianId || !complaint) {
    throw new apiErrors(400, "please enter valid fields");
  }
  const technicianExist = await Technician.exists({ _id: technicianId });
  if (!technicianExist) {
    throw new apiErrors(400, "No technician exist");
  }
  const complaintExist = await Complaint.exists({
    _id: complaint,
    technicianExist,
    currentLevel: "Technician",
    status: "Escalated",
  });
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exist");
  }
  Complaint.status = "Resolved";
  if (technicianRemark) {
    Complaint.technicianRemark = technicianRemark;
  }
  await Complaint.save();
});

// 4. escalateComplaint – Technician se Admin ko forward kare.

const escalateToAdmin = asyncHandler(async (req, res) => {
  const complaint = req.params._id;
  const technician = req.user._id;
  const admin = req.body;
  const technicianRemark = req.body;
  if (!complaint || !technician || !admin || !technicianRemark) {
    throw new apiErrors(400, "fields should be valid");
  }
  const complaintExist = await Complaint.exists(
    complaint,
    { isActive: true },
    technician
  );
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exists");
  }
  const technicianExists = await Technician.exists(technician);
  if (!technicianExists) {
    throw new apiErrors(400, "No complaint exists");
  }
  const adminExist = await Admin.exists(admin);
  if (!adminExist) {
    throw new apiErrors(400, "No complaint exists");
  }

  Complaint.status = "Escalated";
  if (technicianRemark) {
    Complaint.technicianRemark = technicianRemark;
  }
  Complaint.escalatedAt = Date.now();
  Complaint.currentLevel = "Admin";
  Complaint.save();
  return res
    .status(200)
    .json(new apiResponse(200, "Cmplaint is escalated by technician"));
});

// 5. resolveComplaint – Issue solve hone par resolution add kare.
const adminComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({
    status: "Admin",
  });
  if (!complaints) {
    throw new apiErrors(400, "There is no avaliable complaint ");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Complaints fetched success fully", complaints));
});

// resolve by admin
const resolveByAdmin = asyncHandler(async (req, res) => {
  const resolvedComplaint = req.params._id;
  const resolution = req.body;
  if (!resolvedComplaint) {
    throw new apiErrors(400, "There is no avaliable complaint ");
  }
  const complaintExist = await Complaint.exists({
    resolvedComplaint,
  });
  if (!complaintExist) {
    throw new apiErrors(400, "No complaint exist");
  }
  Complaint.status = "Resolved";
  if (resolution) {
    Complaint.resolution = resolution;
  }
  Complaint.resolvedAt = Date.now();
  await Complaint.save();
  return res
    .status(200)
    .json(new apiResponse(200, "problemd solved successfully"));
});

// ek problem pe to multiple technician assign ho skte hai so use kaise handle krege
// isActive dale ya nhi
