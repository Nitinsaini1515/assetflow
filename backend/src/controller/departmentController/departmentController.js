import apiErrors from "../../utils/apiErrors";
import { Department } from "../../models/department.model";
import apiResponse from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler";
import { Block } from "../../models/block.model";

// .exists kya btata hai ki ye sxist krta bhi hai ki inke 


// add department 
const addDepartMent = asyncHandler(async (req, res) => {
  const { departmentName,departmentCode, blockId } =
    req.body;
  if (!departmentName ||!departmentCode||! blockId) {
    throw new apiErrors(400, "Department is not found");
  }
const blockExist = await Block.exists({_id:blockId})
if(!blockExist){
  throw new apiErrors(400, "Block is not found");
}
  const department = await Department.create({
    departmentName,
    departmentCode, 
    blockId 
  });
  return res.status(200).json(new apiResponse(200, "lab created successfully",department));

});


//  getAllDepartment 
const getAllDepartment = asyncHandler(async (req, res) => {
  const department = await Department.find();
  if (!department) {
    throw new apiErrors();
  }
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", department));
});

// get by id 

const getSingleDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id);
  if (!department) {
    throw new apiErrors(400,"No department exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", department));
});


// deactivate admin
const deactivateDepartment = asyncHandler(async(req,res)=>{
const {departmentCode} = req.params;
if(!departmentCode){
  throw new apiErrors(400,"Please enter department id")
}

const department = await Department.findOneAndUpdate(
  {
    departmentCode:departmentCode,
    isActive:true,
  }
  ,{
isActive:false
  },
  {
    new:true
  }
).select("-password");
if(!department) {
  throw new apiErrors(400,"No department exists")
}
return res.status(200).json(new apiResponse(200,"department fetched successfully",department))
})


// activate department


const activateDepartment = asyncHandler(async(req,res)=>{
const {departmentCode} = req.params;
if(!departmentCode){
  throw new apiErrors(400,"Please enter department id")
}

const department = await Department.findOneAndUpdate(
  {
    departmentCode:departmentCode,
    isActive:false,
  }
  ,{
isActive:true
  },
  {
    new:true
  }
).select("-password");
if(!department) {
  throw new apiErrors(400,"No department exists")
}
return res.status(200).json(new apiResponse(200,"department fetched successfully",department))
})


// get department labs

const getDepartmentLabs = asyncHandler(async(req,res)=>{
  const deparmentId = req.user.id
  const labs = await Lab.find({
    department:deparmentId
  })
  if(!labs){
    throw new apiErrors(400,"No labs exist")
  }
  return res.status(200).json(200,"lab fethed successfully",labs)
})

// get department admins


const getDepartmentAdmins = asyncHandler(async(req,res)=>{
  const deparmentId = req.user.id
  const admins = await Admin.find({
    department:deparmentId
  })
  if(!admins){
    throw new apiErrors(400,"No labs exist")
  }
  return res.status(200).json(200,"lab fethed successfully",admins)
})
// get department assets

// get department stats
