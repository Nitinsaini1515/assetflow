import asyncHandler from "../../utils/asyncHandler";
import { Faculty } from "../../models/faculty.model";
import { Department } from "../../models/department.model";
import apiErrors from "../../utils/apiErrors";
import apiResponse from "../../utils/apiResponse";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
const addFaculty = asyncHandler(async (req, res) => {
  const { name, department, email, password, phone, employeeId, idCardPhoto } =
    req.body;

  if (
    !name?.trim() ||
    !department ||
    !email ||
    !password ||
    !phone ||
    !employeeId?.trim() ||
    !idCardPhoto
  ) {
    throw new apiErrors(400, "There is any field wrong");
  }

  if (!mongoose.Types.ObjectId.isValid(department)) {
    throw new apiErrors(400, "Invalid department ID");
  }

  if (!["admin", "superadmin"].includes(req.user.role)) {
    throw new apiErrors(409, "error in roles");
  }

  if (req.user.role === "admin" && department != req.user.department) {
    throw new apiErrors(403, "you can't add faculty to other departments");
  }

  const deptExist = await Department.exists({
    _id: department,
    isActive: true,
  });
  if (!deptExist) {
    throw new apiErrors(400, "There are no department exist");
  }

  const mainEmail = email.trim().toLowerCase();
  const mainEmpId = employeeId.trim().toUpperCase();

  const facultyExist = await Faculty.findOne({
    $or: [{ email: mainEmail }, { employeeId: mainEmpId }],
  });

  if (facultyExist) {
    throw new apiErrors(400, "There are faculty exist");
  }
  const hashPassword = await bcrypt.hash(password, 12);
  const faculty = await Faculty.create({
    name: name.trim(),
    department,
    email: mainEmail,
    password: hashPassword,
    phone: String(phone).trim(),
    employeeId: mainEmpId,
    idCardPhoto,
    role: "Faculty",
  });

  // handle karo faculty kon add krega
  const createdFaculty = await Faculty.findById(faculty._id)
    .select("-password")
    .populate("department", "departmentName departmentCode");

  return res
    .staus(200)
    .json(new apiResponse(200, "facuty created successfully", createdFaculty));
});

const getAllFaculty = asyncHandler(async (req, res) => {
  if (!["admin", "superAdmin"].includes(req.user.role)) {
    throw new apiErrors(403, "You are not authorized");
  }
  const filter = {};
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const faculty = await Faculty.find(filter)
    .select("-password")
    .populate("department departmentName  departmentCode ")
    .sort({ createdAt: -1 })
    .lean();
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", faculty));
});

// get by id
const getById = asyncHandler(async (req, res) => {
  const { facultyId } = res.params;

  if (!mongoose.Types.ObjectId.isValid(facultyId)) {
    throw new apiErrors(400, "Invalid faculty ID");
  }

  const filter = {
    _id: facultyId,
  };
  if (req.user.role === "admin") {
    filter.department = req.user.department;
  } else if (req.user.role !== "superAdmin") {
    throw new apiErrors(403, "You are not authorized");
  }

  const facultyExist = await Faculty.findById(id)
    .select("-password")
    .populat("department departmentName departmentCode");
  const faculty = await Faculty.findOne(filter)
    .populate("department", "departmentName departmentCode")
    .lean();

  if (!faculty) {
    throw new apiErrors(404, "Faculty not found");
  }
  return res
    .status()
    .json(new apiResponse(200, "faculty fetched successfully", facultyExist));
});

// deactivate faculty

const deactivateFaculty = asyncHandler(async (req, res) => {
   const { facultyId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(facultyId)) {
    throw new apiErrors(400, "Invalid faculty ID");
  }

  const filter = {
    _id: facultyId,
    isActive: true,
  };

  if (req.user.role === "admin") {
    filter.department = req.user.department;
  } else if (req.user.role !== "superAdmin") {
    throw new apiErrors(403, "You are not authorized");
  }

  const faculty = await Faculty.findOneAndUpdate(
    filter,
    {
      $set: { isActive: false },
    },
    {
      new: true,
      runValidators: true,
    }
  )
    .select("-password")
    .lean();

  if (!faculty) {
    throw new apiErrors(404, "Active faculty not found");
  }

  return res.status(200).json(
    new apiResponse(200, "Faculty deactivated successfully", faculty)
  );
});

const activateFaculty = asyncHandler(async (req, res) => {
 const { facultyId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(facultyId)) {
    throw new apiErrors(400, "Invalid faculty ID");
  }

  const filter = {
    _id: facultyId,
    isActive: false,
  };

  if (req.user.role === "admin") {
    filter.department = req.user.department;
  } else if (req.user.role !== "superAdmin") {
    throw new apiErrors(403, "You are not authorized");
  }

  const faculty = await Faculty.findOneAndUpdate(
    filter,
    {
      $set: { isActive: true },
    },
    {
      new: true,
      runValidators: true,
    }
  )
    .select("-password")
    .lean();

  if (!faculty) {
    throw new apiErrors(404, "Inactive faculty not found");
  }

  return res.status(200).json(
    new apiResponse(200, "Faculty activated successfully", faculty)
  );
});


// get my complaints
// update faculty
// get faculty by department
// searchfaculty
