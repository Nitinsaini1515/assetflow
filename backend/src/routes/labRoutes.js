import { allowedRole } from "../middleware/roleMiddleware";
import {
  addLab,
  getAllLabs,
  getById,
  updateLab,
  deleteLabs,
} from "../controller/labController/labController";
import { verifyJWT } from "../middleware/roleMiddleware";
import { Router } from "express";

Router.route("/addLab").post(
  verifyJWT,
  allowedRole("superAdmin", "admin"),
  addLab
);
Router.route("/getAllLabs").get(
  verifyJWT,
  allowedRole("superAdmin", "admin"),
  getAllLabs
);

Router.route("/getById").get(
  verifyJWT,
  allowedRole("superAdmin", "admin"),
  getById
);
Router.route("/updateLab").patch(
  verifyJWT,
  allowedRole("superAdmin", "admin"),
  updateLab
);
Router.route("/deleteLabs").patch(
  verifyJWT,
  allowedRole("superAdmin", "admin"),
  deleteLabs
);
