import mongoose from "mongoose";
import { Block } from "../../models/block.model.js";
import { Department } from "../../models/department.model.js";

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
    if (!blockName || !blockCode || totalFloors == undefined) {
      return res.status(400).json({
        status: false,
        message: "Enter evrything correct during add block",
      });
    }
    if (Number.isInteger(totalFloors) || totalFloors < 1) {
      throw new apiErrors(404, "total floors should be correct");
    }

    const code = blockCode().trim().toUpperCase();
    const findingBlock = await Block.exists({ blockCode: code });
    if (findingBlock) {
      throw new apiErrors(409, "Block code already exists");
    }

    const block = await Block.create({
      blockName,
      blockCode: code,
      location,
      totalFloors: Number.isInteger(totalFloors),
    });
    return res.staus(200).json({
      status: true,
      message: "block created successfully",
      block,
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
  const { delBlock } = req.params;
  if (!delBlock) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  const block = await Block.getOneAndUpdate(
    { _id: delBlock, isActive: true },
    { isActive: false },
    { new: true }
  );
  if (!block) {
    throw new apiErrors(404, "Active block not found");
  }
  return res.status(200).json(new apiResponse(200, "Deleted successfully", {}));
});

// delete proper
const deleteBlock = asyncHandler(async (req, res) => {
  const { delBlock } = req.params;
  if (!delBlock) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  const blockExist = await Block.exists({ _id: deBlock });
  if (!blockExist) {
    throw new apiErrors(400, "Block should be exist");
  }

  const departmentExist = await Department.exists({ blockId: delBlock });
  if (departmentExist) {
    throw new apiErrors(
      404,
      "sorry we can't delete this block due to department linkage"
    );
  }
  const block = await Block.findByIdAndDelete(delBlock).select(
    "department",
    "departmentName departmentCode"
  );
  if (!block) {
    throw new apiErrors(401, "There are an error of deleting the Block");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Permanent Deleted successfully", {}));
});

// get by id

const getSingleBlock = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "The  id should be valid");
  }
  const block = await Block.findOne({ _id: id, iActive: true });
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

const updateBlock = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(404, "id should be valid");
  }
  const { blockName, blockCode, location, totalFloors } = req.body;
  const updateData = {};
  if (blockName !== undefined) {
    if (blockName.trim()) {
      throw new apiErrors(400, "Block name cannot be empty");
    }
    updateData.blockName = blockName;
  }
  if (blockCode !== undefined) {
    if (blockCode.trim()) {
      throw new apiErrors(400, "Block code cannot be empty");
    }
    updateData.blockCode = blockCode;
  }

  if (location !== undefined) {
    updateData.location = location;
  }

  if (totalFloors !== undefined) {
    if (Number(totalFloors) < 1 && !Number.isInteger(Number(totalFloors))) {
      throw new apiErrors(400, "Block name cannot be empty");
    }
    updateData.blockName = blockName;
  }
  if (Object.keys(updateData).length() == 0) {
    throw new apiErrors(404, "please provide every field valid");
  }
  const updatedBlock = await Block.findOneAndUpdate(
    {
      _id: id,
      isActive: true,
    },
    {
      $set: updateData,
    },
    {
      new: true,
    }
  );

  const block = await Block.findByid(updatedBlock._id).populate(
    "department",
    "departmentName departmentCode"
  );
  return res.status(200).json(new apiResponse(200, "updated done", block));
});

export default {
  addBlock,
  softDeleteBlock,
  deleteBlock,
  getSingleBlock,
  getAllBlock,
  updateBlock,
};
