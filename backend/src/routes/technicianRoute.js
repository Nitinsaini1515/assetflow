import {
  addTechnician,
  getAllTechnicians,
  updateTechnician,
  deactivateTechnician,
  activateTechnician,
  getMyProfile,
  updateMyProfile,
  getMyPendingComplaints,
  getResolvedComplaints,
  getComplaintById,
  startComplaint,
  resolveComplaint,
} from "../controller/technicianController/technicianController.js";
import { Router } from "express";
import { allowedRole } from "../middleware/roleMiddleware.js";
import { verifyJWT } from "../middleware/roleMiddleware.js";
Router.route("/addTechnician").post(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  addTechnician
);
Router.route("/getAllTechnicians").get(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  getAllTechnicians
);
Router.route("/updateTechnician").patch(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  updateTechnician
);
Router.route("/deactivateTechnician").patch(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  deactivateTechnician
);
Router.route("/activateTechnician").patch(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  activateTechnician
);
Router.route("/getMyProfile").get(
  verifyJWT,
  allowedRole("technician"),
  getMyProfile
);

Router.route("/updateMyProfile").patch(
  verifyJWT,
  allowedRole("technician"),
  updateMyProfile
);
Router.route("/getMyPendingComplaints").get(
  verifyJWT,
  allowedRole("technician"),
  getMyPendingComplaints
);
Router.route("/getResolvedComplaints").get(
  verifyJWT,
  allowedRole("technician"),
  getResolvedComplaints
);
Router.route("/getComplaintById").get(
  verifyJWT,
  allowedRole("technician"),
  getComplaintById
);
Router.route("/startComplaint").patch(
  verifyJWT,
  allowedRole("technician"),
  startComplaint
);
Router.route("/resolveComplaint").patch(
  verifyJWT,
  allowedRole("technician"),
  resolveComplaint
);
