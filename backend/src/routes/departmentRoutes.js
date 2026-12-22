import { Router } from "express";
import { verifyJWT } from "../middleware/roleMiddleware";
import { allowedRole } from "../middleware/roleMiddleware";
import {
  addDepartment,
  getAllDepartment,
  getSingleDepartment,
  deactivateDepartment,
  activateDepartment,
  getDepartmentLabs,
  getDepartmentAdmins,
} from "../controller/departmentController/departmentController.js";
import { Router } from "express";

Router.route("addDepartment").post(
  verifyJWT,
  allowedRole("superAdmin"),
  addDepartment
);

Router.route("getAllDepartment").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getAllDepartment
);

Router.route("getSingleDepartment").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getSingleDepartment
);

Router.route("deactivateDepartment").patch(
  verifyJWT,
  allowedRole("superAdmin"),
  deactivateDepartment
);

Router.route("activateDepartment").patch(
  verifyJWT,
  allowedRole("superAdmin"),
  activateDepartment
);
Router.route("getDepartmentLabs").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getDepartmentLabs
);
Router.route("getDepartmentAdmins").get(
  verifyJWT,
  allowedRole("superAdmin"),
  getDepartmentAdmins
);
