import mongoose from "mongoose";
import { Asset } from "../../models/asset.model.js";
import apiErrors from "../../utils/apiErrors.js";
import apiResponse from "../../utils/apiResponse.js";
import asyncHandler from "../../utils/asyncHandler.js";

// add asset
const addAsset = asyncHandler(async (req, res) => {
  const {
    assetName,
    assetType,
    description,
    assetCode,
    pcNumber,
    labId,
    condition,
    purchaseDate,
    location,
  } = req.body;
  if (
    !assetName ||
    !description ||
    !assetCode ||
    !assetType ||
    !condition ||
    !purchaseDate ||
    !location ||
    !pcNumber
  ) {
    throw new apiErrors(400, "required filed should be there");
  }
  if (!mongoose.Types.ObjectId.isValid(labId)) {
    throw new apiErrors(400, "Invalid lab id");
  }
  const labExists = await Lab.exists({ _id: labId, isActive: true });
  if (!labExists) {
    throw new apiErrors(400, "No lab exists");
  }

  const assetExists = await Asset.exists({ assetCode: assetCode.trim() });
  if (assetExists) {
    throw new apiErrors(409, "asset already exists");
  }

  // is valid kya krega
  const assetData = await Asset.create({
    assetName,
    assetType,
    description,
    assetCode: assetCode.trim(),
    pcNumber: pcNumber || null,
    labId,
    assignedTo: null,
    assignedToModel: null,
    assignedBy: req.user._id,
    condition,
    purchaseDate,
    location,
  });

  return res
    .status(200)
    .json(new apiResponse(201, "Asset created successfully", assetData));
});

// remove asset
const removeAsset = asyncHandler(async (req, res) => {
  const assetId = req.params;
  if (!mongoose.Types.ObjectId.isValid(assetId)) {
    throw new apiErrors(400, "Invalid asset ID");
  }
  const del = await Asset.findOneAndUpdate(
    { _id: assetId, isActive: true },

    {
      $set: { isActive: false },
    },
    { new: true }
  );
  if (!del) {
    throw new apiErrors(400, "Asset can't be ddeleted");
  }
  return res.status(200).json(new apiResponse(200, "The asset is removed"));
});

// permanent delete
const deleteAsset = asyncHandler(async (req, res) => {
  const assetId = req.params._id;
  if (!assetId) {
    throw new apiErrors(404, "There is no asset exist");
  }
  const deli = await Asset.findByIdAndDelete(assetId);
  if (!deli) {
    throw new apiErrors(404, "we can't delete this asset");
  }
  return res
    .statu(200)
    .json(new apiResponse(200, "Asset deleted successfully", {}));
});

// get all asset
const getAllAsset = asyncHandler(async (req, res) => {
  const getAsset = await Asset.find();
  if (!getAsset) {
    throw new apiErrors(400, "Fetched uncessfull");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Fetched successfully", getAsset));
});

// get by id

const getSingleAsset = asyncHandler(async (req, res) => {
  const assetId = req.params;
  if (!mongoose.Types.ObjectId.isValid(assetId)) {
    throw new apiErrors(404, "Not a valid id");
  }
  const asset = await Asset.findOne({ _id: assetId, isActive: true })
    .populate("labId", "labName labNumber")
    .populate("assignedTo");
  if (!asset) {
    throw new apiErrors(400, "Asset not exist");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "asset fetched successfully", asset));
});

const getByAssetCode = asyncHandler(async (req, res) => {
  const { assetCode } = req.params;
  if (!assetCode) {
    throw new apiErrors(400, "please enter a valid code");
  }
  const assetExist = await Asset.findOne({
    assetCode: assetCode,
    isActive: true,
  })
    .populate("labId", "labName labNumber")
    .populate("assignedTo");
  if (!assetExist) {
    throw new apiErrors(400, "Can't fetched asset");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Asset fetched successfully", assetExist));
});

// remove from any one
const unassignAsset = asyncHandler(async (req, res) => {
  const assetCode = req.params;
  if (!assetCode) {
    throw new apiErrors(400, "Error in fetched the asset");
  }
  const findAsset = await Asset.findOneAndUpdate({
   assetCode,
   isActive:true,
   assignedTo:{$ne:null}
  },{
  $set:{ assignedTo:null,assignedToModel:null}
  },{
new :true,
  });

  if(!findAsset){
       throw new apiErrors(
      404,
      "Asset not found or it is already unassigned"
    );

  }

  return res
    .status()
    .json(new apiResponse(200, "Error is unssign successfully", {}));
});

// assign asset
const assignAsset = asyncHandler(async (req, res) => {
  const assetCode = req.params;
  const { assignedTo, assignedToModel } = req.body;
  if (!assignedTo || !assignedToModel || !assetCode) {
    throw new apiErrors(400, "All field should be valid");
  }
  if (!mongoose.Types.objectId.isValid(assignedTo)) {
    throw new apiErrors(400, "The assigned code is not valid");
  }
  const model = {
    Assistant,
    Admin,
    Faculty,
  };
  const selectedModel = model[assignedToModel];
  if (!selectedModel) {
    throw new apiErrors(400, "The select model should be correct");
  }

  const userExists = await selectedModel.exists({
    _id: assignedTo,
    isActive: true,
  });

  if (!userExists) {
    throw new apiErrors(400, "The select model should be correct");
  }
  const assetAssign = await Asset.findByIdAndUpdate(
    {
      assetCode,
      isActive: true,
      assignedTo: null,
    },
    {
      assignedTo,
      assignedToModel,
    },
    {
      new: true,
    }
  ).populate("assignedTo");

  if (!assetAssign) {
    throw new apiErrors(404, "No assignment of asset");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "asset assigned successfully", assetAssign));
});

// assigned assets

const assignedAssets = asyncHandler(async (req, res) => {
  const assets = await Asset.find({
    isActive: true,
    assgnedTo: { $ne: null },
  })
    .populat("labId", "labId")
    .populate("assignedTo");
  return res
    .status(200)
    .json(new apiResponse(200, "assigned labs fetched sucessfully", assets));
});

// unssigned labs

const unassignedAssets = asyncHandler(async (req, res) => {
  const assets = await Asset.find({
    isActive: true,
    assgnedTo: null,
  })
    .populat("labId", "labId")
    .populate("assignedTo");
  return res
    .status(200)
    .json(new apiResponse(200, "unassigned asset fetched sucessfully", assets));
});

export {
  addAsset,
  removeAsset,
  deleteAsset,
  getAllAsset,
  getSingleAsset,
  getByAssetCode,
  assignAsset,
  unassignAsset,
  assignedAssets,
  unassignedAssets,
};
// update asset// asset history maintain
