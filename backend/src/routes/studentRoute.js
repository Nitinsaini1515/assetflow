import {  registerStudent,
  getMyProfile,
  updateMyProfile,
  getLabAsset,
  getMyComplaints,
  getMyPendingComplaints,
  getMyResolvedComplaints,
  getMyEscalatedComplaints,
  getComplaintById,} from "../controller/studentController/studentController.js"
  import { verifyJWT } from "../middleware/roleMiddleware.js"
  import { allowedRole } from "../middleware/roleMiddleware.js"

  import { Router } from "express"
  Router.route("/registerStudent").post(
    verifyJWT,
    allowedRole("student"),
    registerStudent
  );
  Router.route("/getMyProfile").get(
    verifyJWT,
    allowedRole("student"),
    getMyProfile
  );
  Router.route("/updateMyProfile").patch(
    verifyJWT,
    allowedRole("student"),
    updateMyProfile
  );
  Router.route("/getLabAsset").get(
    verifyJWT,
    allowedRole("student"),
    getLabAsset
  );
  
  Router.route("/getMyComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyComplaints
  );
  
  Router.route("/getMyPendingComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyPendingComplaints
  );
  Router.route("/getMyPendingComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyPendingComplaints
  );
  Router.route("/getMyResolvedComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyResolvedComplaints
  );
  
  Router.route("/getMyEscalatedComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyEscalatedComplaints
  );
  Router.route("/getMyEscalatedComplaints").get(
    verifyJWT,
    allowedRole("student"),
    getMyEscalatedComplaints
  );
  
  Router.route("/getComplaintById").get(
    verifyJWT,
    allowedRole("student"),
    getComplaintById
  );
  