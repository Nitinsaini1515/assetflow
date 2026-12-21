import { Router } from "express";
import {
  addAdmin,
  getAllAdmin,
  getAdminById,
  deactivateAdmin,
  getDeactivatedAdmins,
  activatedAdmins,
  deleteAdmin,
} from "../controller/adminController/adminController.js";
import uploadFiles from "../utils/cloudinary.js";
import { verifyJWT } from "../middleware/roleMiddleware.js";
import { allowedRole } from "../middleware/roleMiddleware.js";
Router.route("/addAdmin").post(verifyJWT, allowedRole("superAdmin"), addAdmin);

Router.route("/getAllAdmin").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getAllAdmin
);

Router.route("/getAdminById").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getAdminById
);
Router.route("/deactivateAdmin").patch(
  verifyJWT,
  allowedRole("superAdmin"),
  deactivateAdmin
);
Router.route("/getDeactivatedAdmins").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getDeactivatedAdmins
);
Router.route("/activatedAdmins").get(
  verifyJWT,
  allowedRole("superAdmin"),
  activatedAdmins
);
Router.route("/deleteAdmin").get(
  verifyJWT,
  allowedRole("superAdmin"),
  deleteAdmin
);
