import {
  addLabAssistant,
  getAllLabAssistant,
  getById,
  deactivateLabAssistant,
  activateLabAssistant,
  getAssignedLab,
  getAssignedComplaints,
  getPendingComplaints,
  getMyResolvedComplaints,
} from "../controller/labAssistantController/labAssistantController.js";
import { Router } from "express";
import { verifyJWT } from "../middleware/roleMiddleware.js";
import { allowedRole } from "../middleware/roleMiddleware.js";

Router.route("addLabAssistant").post(
  verifyJWT,
  allowedRole("admin"),
  addLabAssistant
);
Router.route("getAllLabAssistant").get(
  verifyJWT,
  allowedRole("admin"),
  getAllLabAssistant
);
Router.route("getById").get(
  verifyJWT,
  allowedRole("admin"),
  getById
);
Router.route("deactivateLabAssistant").patch(
  verifyJWT,
  allowedRole("admin"),
  deactivateLabAssistant
);
Router.route("activateLabAssistant").patch(
  verifyJWT,
  allowedRole("admin"),
  activateLabAssistant
);
Router.route("getAssignedLab").get(
  verifyJWT,
  allowedRole("labAssistant"),
  getAssignedLab
);

Router.route("getPendingComplaints").get(
  verifyJWT,
  allowedRole("labAssistant"),
  getPendingComplaints
);

Router.route("getAssignedComplaints").get(
  verifyJWT,
  allowedRole("labAssistant"),
  getAssignedComplaints
);


Router.route("getMyResolvedComplaints").get(
  verifyJWT,
  allowedRole("labAssistant"),
  getMyResolvedComplaints
);
