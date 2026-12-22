import { loginUser } from "../controller/authController/authController";
import { verifyJWT } from "../middleware/roleMiddleware";
import { allowedRole } from "../middleware/roleMiddleware";
import { Router } from "express";

Router.route("/loginUser").get(verifyJWT,allowedRole(["admin","technician","labAssistant","faculty","student"]),loginUser)