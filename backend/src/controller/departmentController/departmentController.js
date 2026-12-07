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

// soft remove department



// get department
// remove department
// delete department 
// soft delete deparment
