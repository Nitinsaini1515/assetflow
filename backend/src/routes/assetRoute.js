import { Router } from "express";
import {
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
} from "../controller/assetController/assetController";
import { allowedRole } from "../middleware/roleMiddleware";
import { verifyJWT } from "../middleware/roleMiddleware";

Router.route("/addAsset").post(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], addAsset)
);
Router.route("/removeAsset").patch(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], removeAsset)
);
Router.route("/deleteAsset").delete(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], deleteAsset)
);
Router.route("/getAllAsset").get(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], getAllAsset)
);
Router.route("/getSingleAsset").get(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], getSingleAsset)
);
Router.route("/getByAssetCode").getAllAsset(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], getByAssetCode)
);
Router.route("/assignAsset").patch(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], assignAsset)
);
Router.route("/unassignAsset").patch(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], unassignAsset)
);
Router.route("/assignedAssets").patch(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], assignedAssets)
);
Router.route("/unassignedAssets").patch(
  verifyJWT,
  allowedRole(["admin", "superAdmin"], unassignedAssets)
);
