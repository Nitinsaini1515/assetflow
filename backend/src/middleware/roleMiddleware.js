import jwt from "jsonwebtoken"
import asyncHandler from "../utils/asyncHandler.js"
import apiErrors from "../utils/apiErrors.js"
import apiResponse from "../utils/apiResponse.js"
import { Department } from "../models/department.model.js"



const verifyJWT = asyncHandler(async(req,res,next)=>{
const token = req.cookies?.accessToken||req.headers?.authorization?.replace("Bearer","");
if(!token){
  throw new apiErrors(404,"token or headers are different")
}

const decodeToken = await jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

const user = {
  _id:decodeToken.id,
  role:decodeToken.role,
  department:decodeToken.repartment||null
}
next();
})


export {verifyJWT}