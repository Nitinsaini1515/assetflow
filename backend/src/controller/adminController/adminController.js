import { Admin } from "../../models/admin.model.js";
import asyncHandler from "../../utils/asyncHandler.js";
import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
import {Department} from "../../models/department.model.js"

const ADMIN_FIELDS =
  "name adminId email phone department createdBy isActive createdAt updatedAt";

const addAdmin = asyncHandler(async (req, res) => {
  const { name, adminId, email, password, phone, department } = req.body;
  if (!name || !adminId || !email || !password || !phone || !department) {
    throw new apiErrors(409, "Please enter valid fields");
  }
   if (password.length < 8) {
    throw new apiErrors(400, "Password must be at least 8 characters");
  }

  const adminExist = await Admin.findOne({
    $or:[
    {email:email.tolowercase().trim()},
    {adminId:adminId.trim()}
    ]
  })
if(adminExist){
  throw new apiErrors(404,"Admin already exists")
}
 const departmentExist = await Department.exists({
    _id: department,
    isActive: true,
  });

  if (!departmentExist) {
    throw new apiErrors(404, "Department does not exist or is inactive");
  }
const hashedPassword = await bcrypt.hash(password,12)
  const admin = await Admin.create({
    name: name.trim(),
    adminId: adminId.trim(),
    email: email.trim(),
    password:hashedPassword,
    phone: phone.trim(),
    isActive: true,
    department,
    createdBy: req.user._id,
  });
  const createdAdmin = await Admin.findById(admin._id).select("-password").populate("department","departmentName departmentCode")
  return res
    .status(200)
    .json(new apiResponse(200, "Admin is created successfully", ));
});

const GetAllAdmin = asyncHandler(async (req, res) => {
  const admins = await Admin.find({
    createdBy: req.user._id,
  });
  if (admins.length() == 0) {
    throw new apiErrors(400, "There is no admin exists");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Admin fetched successfully", admins));
});

const getAdminById = asyncHandler(async (req, res) => {
  const adminId = req.params;
  if (!adminId) {
    throw new apiErrors(400, "Please enter admin id");
  }
  const adminExist = await Admin.findOne({ adminId }).select("-password").populate("department","departmentName departmentCode")
  ;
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
  const admin = await Admin.findOneAndUpdate(
    {
      createdBy:req.user._id,
      adminId: adminId,
      isActive: true,
    },
    {
      isActive: false,
    },
    {
      new: true,
    }
  ).select("-password").populate("department","departmentName departmentCode");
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
    createdBy:req.user._id,
    isActive: false,
  }).select("-password").populate("department","departmentName departmentCode");
  if (deactivatedAdmins.length()==0) {
    throw new apiErrors(400, "There is no deactivated account");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "deactivated account", deactivated));
});
// activated admis

const activatedAdmins = asyncHandler(async (req, res) => {
  const activated = await Admin.find({
    isActive: true,
    createdBy:req.user._id,
  }).select("-password").populate("department","departmentName departmentCode");
  if (!activated) {
    throw new apiErrors(400, "There is no activated account");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "activated account", activated));
});

// delete admin

const deleteAdmin = asyncHandler(async (req, res) => {
  const { delAdmin } = req.params;
  if (!delAdmin) {
    throw new apiErrors(400, "There is no del Admin");
  }
  const admin = await Admin.findById({
    delAdmin,
  createdBy:req.user._id
  });
  if (!admin) {
    throw new apiErrors(400, "There is no Admin exist");
  }
  return res.status(200).json(new apiResponse(200, "deleted account", admin));
});

export default {
  addAdmin,
  getAllAdmin,
  getAdminById,
  deactivateAdmin,
  activateAdmin,
  getDeactivatedAdmins,
  getActivatedAdmins,
  deleteAdmin,
};