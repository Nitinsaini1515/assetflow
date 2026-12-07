import { Block } from "../../models/block.model.js";
import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
// add block

// thorw and new me farak ,
// hame har bar api error,response ke aage new ku lagana padta hai
//
const addBlock = async (req, res) => {
  try {
    const { blockName, blockCode, location, totalFloors } = req.body;
    if (!blockName || !blockCode || !location || !totalFloors) {
      return res.status(400).json({
        status: false,
        message: "Enter evrything correct during add block",
      });
    }
    const block = await Block.create({
      blockName,
      blockCode,
      location,
      totalFloors,
    });
    return res.staus(200).json({
      status: true,
      message: "block created successfully",
      data: block,
    });
  } catch (error) {
    return res.staus(200).json({
      message: error.message,
      status: false,
    });
  }
};

// soft delete
const softDeleteBlock = asyncHandler(async (req, res) => {
  const { delBlock } = req.params.id;
  if (!delBlock) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  const block = await Block.getByIdAndUpdate(
    delBlock,
    { isActive: false },
    { new: true }
  );
  return res.status(200).json(new apiResponse(200, "Deleted successfully", {}));
});

// delete proper
const deleteBlock = asyncHandler(async (req, res) => {
  const { delBlock } = req.params.id;
  if (!delBlock) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  const block = await Block.findByIdAndDelete(delBlock);
  if (!block) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Permanent Deleted successfully", {}));
});

// get by id

const getSingleBlock = asyncHandler(async (req, res) => {
  const block = await Block.findById(req.params.id);
  if (!block) {
    throw new apiErrors();
  }
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", block));
});

// get all blocks
const getAllBlock = asyncHandler(async (req, res) => {
  const block = await Block.find();
  if (!block) {
    throw new apiErrors();
  }
  return res
    .status(200)
    .json(new apiResponse(200, "fetched successfully", block));
});

// update block
