import { Router } from "express";
import {
  addBlock,
  softDeleteBlock,
  deleteBlock,
  getSingleBlock,
  getAllBlock,
  updateBlock,
} from "../controller/blockController/blockContoller";
import { verifyJWT } from "../middleware/roleMiddleware";
import { allowedRole } from "../middleware/roleMiddleware";

Router.route("/addBlock").post(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  addBlock
);
Router.route("/softDeleteBlock").patch(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  softDeleteBlock
);
Router.route("/deleteBlock").patch(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  deleteBlock
);
Router.route("/getSingleBlock").get(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  getSingleBlock
);
Router.route("/getAllBlock").get(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  getAllBlock
);
Router.route("/updateBlock").patch(
  verifyJWT,
  allowedRole(["superAdmin"]),
  allowedRole,
  updateBlock
);
