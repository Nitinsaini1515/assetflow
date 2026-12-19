import mongoose from "mongoose";

import { Department } from "../../models/department.model.js";
import { Assistant } from "../../models/labAssistant.model.js";
import { Lab } from "../../models/labs.model.js";

import { asyncHandler } from "../../utils/asyncHandler.js";
import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";

const addLab = asyncHandler(async (req, res) => {
  const { labName, labNumber, department, floor, capacity, assignedAssistant } =
    req.body;

  if (
    !labName?.trim() ||
    !labNumber ||
    !department ||
    !floor?.trim() ||
    !capacity
  ) {
    throw new apiErrors(400, "All required fields must be provided");
  }
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }

  if (!mongoose.Types.ObjectId.isValid(department)) {
    throw new apiErrors(400, "Invalid department ID");
  }

  if (
    req.user.role === "admin" &&
    req.user.department.toString() !== department.toString()
  ) {
    throw new apiErrors(403, "You can only add labs to your department");
  }

  if (
    !Number.isInteger(Number(labNumber)) ||
    Number.isInteger(Number(labNumber)) <= 0 ||
    !Number.isInteger(Number(capacity)) ||
    Number.isInteger(Number(capacity)) <= 0
  ) {
    throw new apiErrors(404, "The lab number and capacity should be correct");
  }

  const dept = await Department.exists({ _id: department, isActive: true });
  if (!dept || !dept.isActive) {
    throw new apiErrors(400, "Department is not found");
  }

  const assistant = await Assistant.exists({
    _id: assignedAssistant,
    isActive: true,
    department,
  });
  if (!assistant) {
    throw new apiErrors(400, "Assistant is not avalible");
  }

  const alreadyAssigned = await Lab.exists({
    assignedAssistant: assistant,
    isActive: true,
  });

  const lab = await Lab.create({
    labName: labName.trim(),
    labNumber,
    department,
    floor: floor.trim(),
    capacity,
    assignedAssistant: assignedAssistant || null,
  });

  const createdLab = await Lab.findById(lab._id)
    .populate("department", "departmentName departmentCode")
    .populate("assignedAssistant", "name email employeeId")
    .lean();

  return res.status(200).json(new apiResponse(200, "lab created successfully"));
});

const getAllabs = asyncHandler(async (req, res) => {
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }

  const filter = {};
  const page = Math.max(1, Number(req.user.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.user.limit) || 10));
  const skip = (page - 1) * limit;
  if (req.user.role === "admin") {
    filter.department = req.user.department;
  }

  const [labs, countLabs] = await Promise.all([
    Lab.find(filter)
      .populate("department", "departmentName departmentCode")
      .populate("assignedAssistant", "name email employeeId")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Lab.countDocument(filter),
  ]);

  if (!labs) {
    throw new apiErrors(500, "There is an error for accessing all labs");
  }
  return res
    .status(200)
    .json(
      new apiResponse(200, "labs fetched successfully", {
        labs,
        countLabs,
        page,
        totalpage: Math.ceil(total / limit),
      })
    );
});

// delete labs -> learn new,req.params

const deleteLabs = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(404, "The role shoud be accurate");
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid lab ID");
  }

  const filter = {
    _id: id,
    isActive: true,
  };
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const labs = await Lab.findByIdAndUdate(
    { filter },
    { isActive: false },
    { new: true, runValidator: true }
  )
    .populate("department", "departmentName departmentCode")
    .populate("assignedAssistant", "name email employeeId")
    .lean();
  if (!labs) {
    throw new apiErrors(400, "There are error in deleting labs");
  }
  return res
    .status(200)
    .json(new apiResponse(200, {}, "labs fetched successfully"));
});

// get lab by id
const getById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(404, "The role shoud be accurate");
  }
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid lab ID");
  }

  const filter = {
    _id: id,
    isActive: true,
  };
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }

  const lab = await Lab.findOne(filter)
    .populate("department", "departmentName departmentCode")
    .populate("assignedAssistant", "name email employeeId")
    .lean();
  if (!lab) {
    throw new apiErrors(200, "Lab does not found");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "lab fetched successfully", lab));
});

// update lab
const updateLab = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { labName, labNumber, floor, capacity } = req.body;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid lab ID");
  }

  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }
  const updateData = {};
  if (labName != undefined) {
    if (!labName.trim()) {
      throw new apiErrors(404, "There are not valid name");
    } else {
      updateData.labName = labName;
    }
  }
  if (labNumber != undefined) {
    if (!labNumber.trim()) {
      throw new apiErrors(404, "There are not valid labnumber");
    } else {
      updateData.labNumber = labNumber;
    }
  }
  if (floor != undefined) {
    if (!floor.trim()) {
      throw new apiErrors(404, "There are not valid floor");
    } else {
      updateData.floor = floor;
    }
  }
  if (capacity != undefined) {
    if (!Number.isInteger(Number(capacity)) || Number(capacity) <= 0) {
      throw new apiErrors(404, "There are not valid capacity");
    } else {
      updateData.capacity = capacity;
    }
  }
  if (Object.keys(updateData).length == 0) {
    throw new apiErrors(400, "No valid fields provided for update");
  }
  const filter = {
    _id: id,
    isActive: true,
  };

  if (req.user.role === "admin") {
    filter.department = req.user.department;
  }

  const lab = await Lab.findOneAndUpdate(
    filter,
    { $set: updateData },
    { new: true, runValidators: true }
  )
    .populate("department", "departmentName departmentCode")
    .populate("assignedAssistant", "name email employeeId")
    .lean();

  if (!lab) {
    throw new apiErrors(404, "Active lab not found");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "Lab updated successfully", lab));
});

export { addLab, getAllLabs, getById, updateLab, deleteLabs };
