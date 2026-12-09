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
  const labExists = await Lab.exists({ _id: labId });
  if (!labExists) {
    throw new apiErrors(400, "No lab exists");
  }
  const assetExists = await Asset.exists({ _id: assetCode });
  if (assetExists) {
    throw new apiErrors(400, "lab already exists");
  }

  // is valid kya krega
  const assetData = await Asset.create({
    assetName,
    assetType,
    description,
    assetCode,
    pcNumber,
    labId,
    assignedTo: null,
    assignedToModel: null,
    assignedBy: req.user.id,
    condition,
    purchaseDate,
    location,
  });
  return res
    .status(200)
    .json(new apiResponse(200, "Asset created successfully", assetData));
});

// remove asset
const removeAsset = asyncHandler(async (req, res) => {
  const assetId = req.params._id;
  if (!assetId) {
    throw new apiErrors(400, "Asset should be exist");
  }
  const del = await Asset.findByIdAndUpdate(
    assetId,
    {
      isActive: false,
    },
    { new: true }
  );
  if (!del) {
    throw new apiErrors(400, "Asset can't be ddeleted");
  }
  return res.status(200).json(new apiResponse(200, "The asset is removed"));
});

// permanent delete
const delteAsset = asyncHandler(async (req, res) => {
  const assetId = req.params._id;
  if (!assetId) {
    throw new apiErrors(400, "There is no asset exist");
  }
  const deli = await Asset.findByIdAndDelete(assetId);
  if (!deli) {
    throw new apiErrors(400, "we can't delete this asset");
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
  const assetId = req.params._id;
  if (!assetId) {
    throw new apiErrors(404, "Can't fetched asset");
  }
  const asset = await Asset.findById(assetId);
  if (!asset) {
    throw new apiErrors(400, "Asset not exist");
  }

  return res
    .status(200)
    .json(new apiResponse(200, "asset fetched successfully", asset));
});

const getByAssetCode = asyncHandler(async (req, res) => {
  const { assetCode } = req.body;
  if (!assetCode) {
    throw new apiError(400, "please enter a valid code");
  }
  const assetExist = await Asset.findOne({
    assetCode: assetCode,
    isActive: true,
  });
  if (!assetExist) {
    throw new apiErrors(400, "Can't fetched asset");
  }
  return res
    .status(200)
    .json(new apiResponse(200, "Asset fetched successfully", assetExist));
});

// remove from any one
const unssignAsset = asyncHandler(async (req, res) => {
  const assetCode = req.params;
  if (!assetCode) {
    throw new apiErrors(400, "Error in fetched the asset");
  }
  const findAsset = await Asset.findOne({
    assetCode: assetCode,
    isActive: true,
  });

  if (!findAsset.assignedTo) {
    throw new apiErrors(400, "asset is not assigned to anyone");
  }
  findAsset.assignedTo = null;
  findAsset.assignedToModel = null;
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
  const assetExist = await Asset.findOne({
    assetCode: assetCode,
    isActive: true,
  });
  if (!assetExist) {
    throw new apiErrors(400, "EAsset sholud be exist");
  }

  if (!mongoose.schema.Types.objectId(assignedTo)) {
    throw new apiError(400, "The assigned code is not valid");
  }

  const asset = await Asset.findOne({
    assetCode: assetCode,
    isActive: true,
  });

  if (!asset) {
    throw new apiErrors(400, "asset not exist");
  }
  if (asset.assignedTo) {
    throw new apiErrors(400, "Asset is already assigned");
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
  const userExists = await selectedModel.exists({ _id: assignedTo });

  if (!userExists) {
    throw new apiErrors(400, "The select model should be correct");
  }
  asset.assignedTo = assignedTo;
  asset.assignedToModel = assignedTo ? assignedToModel : null;
  return res
    .status(200)
    .json(new apiResponse(200, "asset assigned successfully"));
});

// assigned assets

const assignedAsset = asyncHandler(async (req, res) => {
  const assets = await Asset.find({
    isActive: true,
    assgnedTo: { $ne: null },
  })
    .populat("labId", "labId")
    .populate("assignedTo");
  return res
    .status(200)
    .json(new apiResponse(200, "assigned labs fetched sucessfully",assets));
});

// unssigned labs

const unssignedAsset = asyncHandler(async (req, res) => {
  const assets = await Asset.find({
    isActive: true,
    assgnedTo: null,
  })
    .populat("labId", "labId")
    .populate("assignedTo");
  return res
    .status(200)
    .json(new apiResponse(200, "unassigned asset fetched sucessfully",assets));
});


// update asset 
// asset history maintain



