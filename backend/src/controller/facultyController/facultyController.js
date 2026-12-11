import asyncHandler from "../../utils/asyncHandler";
import { Faculty } from "../../models/faculty.model";
import { Department } from "../../models/department.model";
import apiErrors from "../../utils/apiErrors";
import apiResponse from "../../utils/apiResponse";

const addFaculty = asyncHandler(async (req, res) => {
  const { name, department, email, password, phone, employeeId, idCardPhoto } =
    req.body;

  if (
    !name ||
    !department ||
    !email ||
    !password ||
    !phone ||
    !employeeId ||
    !idCardPhoto
  ) {
    throw new apiErrors(400, "There is any field wrong");
  }
  const deptExist = await Department.exists({
    _id: department,
    isActive: true,
  });
  if (!deptExist) {
    throw new apiErrors(400, "There are no department exist");
  }

  const facultyExist = await Faculty.findOne({
    email: email.toLowerCase().trim(),
    employeeId: employeeId,
  });

  if (facultyExist) {
    throw new apiErrors(400, "There are faculty exist");
  }
  const hashPassword = await bycrypt.hash(password, 12);
  const faculty = await Faculty.create({
    name,
    department,
    email: email.toLowerCase().trim(),
    password: hashPassword,
    phone,
    employeeId: employeeId.trim(),
    idCardPhoto,
    role: "faculty",
  });

  // handle karo faculty kon add krega
  const createdFaculty = await Faculty.findById(faculty._id).select(
    "-password"
  );

  return res
    .staus(200)
    .json(new apiResponse(200, "facuty created successfully", createdFaculty));
});

const getAllFaculty = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const faculty = await Faculty.find(filter)
    .select("-password")
    .populate("department departmentName  departmentCode ")
    .sort({ createdAt: -1 });
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", faculty));
});

// get by id
const getById = asyncHandler(async (req, res) => {
  const facultyId = res.params;
  
  const facultyExist = await Faculty.findById(id)
    .select("-password")
    .populat("department departmentName departmentCode");
  if (
    req.user.role === "admin" &&
    req.user.department != facultyExist.department
  ) {
    throw new apiErrors(400, "you don't have access of this faculty");
  }
  return res
    .status()
    .json(new apiResponse(200, "faculty fetched successfully", facultyExist));
});


// deactivate faculty

const deactivateFaculty = asyncHandler(async(req,res)=>{
  const facultyId = req.params;
  const facultyExist = await Faculty.findById(facultyId)
    .select("-password")
    .populat("department departmentName departmentCode");
  if (
    req.user.role === "admin" &&
    req.user.department != facultyExist.department
  ) {
    throw new apiErrors(400, "you don't have access of this faculty");
  }
  facultyExist.isActive = false;
  Faculty.save();
  return res.status(200).json(new apiResponse(200,"Faculty updated successfully"))
})


const activateFaculty = asyncHandler(async(req,res)=>{
  const facultyId = req.params;
  const facultyExist = await Faculty.findById(facultyId)
    .select("-password")
    .populat("department departmentName departmentCode");
  if (
    req.user.role === "admin" &&
    req.user.department != facultyExist.department
  ) {
    throw new apiErrors(400, "you don't have access of this faculty");
  }
  facultyExist.isActive = True;
  Faculty.save();
  return res.status(200).json(new apiResponse(200,"Faculty updated successfully"))
})
// get my complaints
// update faculty
// get faculty by department 
// searchfaculty