import apiErrors from "../../utils/apiErrors";
import { Department } from "../../models/department.model";
import apiResponse from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler";
import { Block } from "../../models/block.model";
import { Lab } from "../../models/labs.model.js";
import { Admin } from "../../models/admin.model.js";
// .exists kya btata hai ki ye sxist krta bhi hai ki inke

// add department
const addDepartment = asyncHandler(async (req, res) => {
  const { departmentName, departmentCode, blockId } = req.body;
  if (!departmentName?.trim() || !departmentCode?.trim() || !blockId) {
    throw new apiErrors(400, "Department is not found");
  }
  if (!mongoose.Types.ObjectId.isValid(blockId)) {
    throw new apiErrors(400, "Invalid block ID");
  }
  const blockExist = await Block.exists({ _id: blockId, isActive: true });
  if (!blockExist) {
    throw new apiErrors(400, "Block is not found");
  }

  const existedDepartment = await Department.exists({
    departmentCode: departmentCode.trim().toUpperCase(),
  });
  if (existedDepartment) {
    throw new apiErrors(404, "Department already existed");
  }
  const department = await Department.create({
    departmentName,
    departmentCode,
    blockId,
  });
  return res
    .status(200)
    .json(new apiResponse(200, "lab created successfully", department));
});

//  getAllDepartment  handle it
const getAllDepartment = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(1, Math.max(user.query.limit || 10));
  const skip = (page - 1) * limit;
  const [department, total] = await Promise.all([
    Department.find()
      .populate("blockId", "blockName blockCode")
      .skip(skip)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean(),
    Department.countDocuments(),
  ]);
  if (!department) {
    throw new apiErrors();
  }
  return res
    .status(200)
    .json(
      new apiResponse(200, "fetched successfully", {
        department,
        page,
        total,
        totalPages: Math.ceil(total / limit),
      })
    );
});

// get by id

const getSingleDepartment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(409, "Id should be valid");
  }

  const department = await Department.findById(id)
    .lean()
    .populate("blockId", "blockName blockCode");
  if (!department) {
    throw new apiErrors(400, "No department exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", department));
});

// deactivate admin
const deactivateDepartment = asyncHandler(async (req, res) => {
  const { departmentCode } = req.params;
  if (!departmentCode) {
    throw new apiErrors(400, "Please enter department id");
  }

  const department = await Department.findOneAndUpdate(
    {
      departmentCode: departmentCode.toUpperCase(),
      isActive: true,
    },
    {
      isActive: false,
    },
    {
      new: true,
      runValidators: true,
    }
  ).lean();
  if (!department) {
    throw new apiErrors(400, "No department exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "department fetched successfully", department));
});

// activate department

const activateDepartment = asyncHandler(async (req, res) => {
  const { departmentCode } = req.params;
  if (!departmentCode) {
    throw new apiErrors(400, "Please enter department id");
  }

  const department = await Department.findOneAndUpdate(
    {
      departmentCode: departmentCode.toUpperCase(),
      isActive: false,
    },
    {
      isActive: true,
    },
    {
      new: true,
    }
  );
  if (!department) {
    throw new apiErrors(400, "No department exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "department fetched successfully", department));
});

// get department labs

const getDepartmentLabs = asyncHandler(async (req, res) => {
  const departmentId = req.user.id;
  if (!mongoose.Types.ObjectId.isValid(departmentId)) {
    throw new apiErrors(400, "Invalid department ID");
  }
   const departmentExist = await Department.exists({
    _id: departmentId,
  });

  if (!departmentExist) {
    throw new apiErrors(404, "Department not found");
  }
  const labs = await Lab.find({
     department: departmentId,
  }) .sort({ createdAt: -1 })
    .lean();
    if (labs.length === 0) {
    throw new apiErrors(404, "No labs found in this department");
  }
  return res.status(200).json(200, "lab fethed successfully", labs);
});

// get department admins

const getDepartmentAdmins = asyncHandler(async (req, res) => {
  const departmentId = req.user.id;
   if (!mongoose.Types.ObjectId.isValid(departmentId)) {
    throw new apiErrors(400, "Invalid department ID");
  }

  const departmentExist = await Department.exists({
    _id: departmentId,
  });

  if (!departmentExist) {
    throw new apiErrors(404, "Department not found");
  }
  const admins = await Admin.find({
    department: deparmentId,
  }).select("-password").lean().sort({createdAdt:-1});
  if (admins.length()==0) {
    throw new apiErrors(400, "No labs exist");
  }
  return res.status(200).json(200, "lab fethed successfully", admins);
});

// get department assets
// get department stats

export {
  addDepartment,
  getAllDepartment,
  getSingleDepartment,
  deactivateDepartment,
  activateDepartment,
  getDepartmentLabs,
  getDepartmentAdmins,
};
