import { Admin } from "../../models/admin.model.js";
import asyncHandler from "../../utils/asyncHandler.js";
import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
// add admin
// remove addmin
// update admin
// delete admin

const addAdmin = asyncHandler(async (req, res) => {
  const { name, adminId, email, password, phone, department } = req.body;
  if (name || !adminId || !email || !password || !phone || !department) {
    throw new apiErrors(400, "Please enter valid fields");
  }
  const adminExist = await Admin.findById(adminId);
  if (!adminExist) {
    throw new apiErrors(400, "There is an admin already exist");
  }
  const emailExist = await Admin.exists(email);
  if (emailExist) {
    throw new apiError(400, "Email already exists");
  }

  const admin = await Admin.create({
    name,
    adminId,
    email,
    password,
    phone,
    isActive: true,
    department,
    createdBy: req.user._id,
  });
  return res
    .status(200)
    .json(new apiResponse(200, "Admin is created successfully", admin));
});

const GetAllAdmin = asyncHandler(async (req, res) => {
  const admins = await Admin.find({
    createdBy: req.user.id,
  });
  if (!admins) {
    throw new apiErrors(400, "There is no admin exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Admin fetched successfully", admins));
});

const getAdminById = asyncHandler(async (req, res) => {
  const adminId = req.body;
  if (!adminId) {
    throw new apiErrors(400, "Please enter admin id");
  }
  const adminExist = await Admin.findOne({ adminId });
  if (!adminExist) {
    throw new apiErrors(400, "No admin exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Admin fetched successfully", adminExist));
});

// deactivate admin
const deactivateAdmin = asyncHandler(async (req, res) => {
  const { adminId } = req.params;
  if (!adminId) {
    throw new apiErrors(400, "Please enter admin id");
  }
  const admin = await Admin.findOneaAndUpdate(
    {
      adminId: adminId,
      isActive: true,
    },
    {
      isActive: false,
    },
    {
      new: true,
    }
  ).select("-password");
  if (!admin) {
    throw new apiErrors(400, "No admin exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Admin fetched successfully", admin));
});

// deactivated admins
const deactivatedAdmins = asyncHandler(async (req, res) => {
  const deactivated = await Admin.find({
    isActive: false,
  });
  if (!deactivatedAdmins) {
    throw new apiErrors(400, "There is no deactivated account");
  }
  return res
    .status()
    .json(new apiResponse(200, "deactivated account", deactivated));
});
// activated admis

const activatedAdmins = asyncHandler(async (req, res) => {
  const activated = await Admin.find({
    isActive: true,
  });
  if (!activated) {
    throw new apiErrors(400, "There is no activated account");
  }
  return res
    .status()
    .json(new apiResponse(200, "activated account", activated));
});

// delete admin

const deleteAdmin = asyncHandler(async (req, res) => {
  const { delAdmin } = req.params;
  if (!delAdmin) {
    throw new apiErrors(400, "There is no del Admin");
  }
  const admin = await Admin.findById(delAdmin);
  if (!admin) {
    throw new apiErrors(400, "There is no Admin exist");
  }
  return res.status().json(new apiResponse(200, "deleted account", admin));
});
