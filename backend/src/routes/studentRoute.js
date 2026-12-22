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
  