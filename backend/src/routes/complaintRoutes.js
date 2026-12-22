import { Router } from "express";
import { verifyJWT } from "../middleware/roleMiddleware";
import { allowedRole } from "../middleware/roleMiddleware";
import {
  createComplaint,
  getAllCompalints,
  getCompalintById,
  getMyComplaints,
  pendingComplaints,
  myPendingComplaints,
  softDeleteComplaint,
  deleteCompaint,
  assignedAssistantComplaint,
  updateComplaintStatus,
  resolveComplaint,
  escalateComplaint,
  technicianComplaints,
  getTechnicianComplaints,
  technicianResolveComplaint,
  technicianEscalatecomplaint,
  resolveByAdmin,
  resolveByAdmin,
} from "../controller/complaintController/complaintController.js";
import { Student } from "../models/student.model.js";

Router.route("/getAllCompalints").get(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  getAllCompalints
);
Router.route("/createComplaint").post(
  verifyJWT,
  allowedRole("student"),
  createComplaint
);

Router.route("getCompalintById").get(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  getCompalintById
);

Router.route("getMyComplaints").get(
  verifyJWT,
  allowedRole("student"),
  getCompalintById
);

Router.route("pendingComplaints").get(
  verifyJWT,
  allowedRole("admin", "superAdmin"),
  pendingComplaints
);

Router.route("myPendingComplaints").get(
  verifyJWT,
  allowedRole("student"),
  myPendingComplaints
);

Router.route("softDeleteComplaint").patch(
  verifyJWT,
  allowedRole("student"),
  softDeleteComplaint
);

Router.route("deleteCompaint").patch(
  verifyJWT,
  allowedRole("student"),
  deleteCompaint
);

Router.route("assignedAssistantComplaint").get(
  verifyJWT,
  allowedRole("labAssistant"),
  assignedAssistantComplaint
);

Router.route("updateComplaintStatus").patch(
  verifyJWT,
  allowedRole("labAssistant"),
  updateComplaintStatus
);

Router.route("resolveComplaint").patch(
  verifyJWT,
  allowedRole("labAssistant"),
  resolveComplaint
);

Router.route("escalateComplaint").patch(
  verifyJWT,
  allowedRole("labAssistant"),
  escalateComplaint
);
Router.route("technicianComplaints").get(
  verifyJWT,
  allowedRole("technician"),
  technicianComplaints
);
Router.route("getTechnicianComplaints").get(
  verifyJWT,
  allowedRole("technician"),
  getTechnicianComplaints
);
Router.route("technicianResolveComplaint").patch(
  verifyJWT,
  allowedRole("technician"),
  technicianResolveComplaint
);
Router.route("technicianResolveComplaint").patch(
  verifyJWT,
  allowedRole("technician"),
  technicianResolveComplaint
);
Router.route("technicianEscalatecomplaint").patch(
  verifyJWT,
  allowedRole("technician"),
  technicianEscalatecomplaint
);
Router.route("resolveByAdmin").patch(
  verifyJWT,
  allowedRole("admin"),
  resolveByAdmin
);
