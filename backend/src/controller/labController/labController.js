import { Department } from "../../models/department.model";
import { Assistant } from "../../models/labAssistant.model";
import { Lab } from "../../models/labs.model.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";
const addLab = asyncHandler(async (req, res) => {
  const { labName, labNumber, department, floor, capacity, assignedAssistant } =
    req.body;
  const dept = await Department.findById(department);
  if (!dept || !dept.isActive) {
    throw new apiErrors(400, "Department is not found");
  }
  if (assignedAssistant) {
    const assistant = await Assistant.findById(assignedAssistant);
    if (!assistant) {
      throw new apiErrors(400, "Assistant is not avalible");
    }
  }
  const lab = await Lab.create({
    labName,
    labNumber,
    department,
    floor,
    capacity,
    assignedAssistant,
  });
  return res.status(200).json(new apiResponse(200, "lab created successfully"));
});

const getAllabs = asyncHandler(async (req, res) => {
  const labs = await Lab.find()
    .populate("department")
    .populate("assignedAssistant");
  if (!labs) {
    throw new apiErrors(500, "There is an error for accessing all labs");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "labs fetched successfully"));
});

// delete labs -> learn new,req.params

const deleteLabs = asyncHandler(async (req, res) => {
  const labs = await Lab.findByIdAndUdate(
    req.params.id,
    { isActive: false },
    { new: true }
  );
  if (!labs) {
    throw new apiErrors(400, "There are error in deleting labs");
  }
  return res
    .status(200)
    .json(new apiResponse(200, {}, "labs fetched successfully"));
});

// get lab by id
const getById = asyncHandler(async (req, res) => {
  const lab = await Lab.findById(
    req.params.id).populate("department","assignedAssistant");
  if (!lab) {
    throw new apiErrors(200, "Lab does not found");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "lab fetched successfully", lab));
});


// update lab



