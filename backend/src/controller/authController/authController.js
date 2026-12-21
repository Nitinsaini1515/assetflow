import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { Admin } from "../models/admin.model.js";
import { Student } from "../models/student.model.js";
import { Faculty } from "../models/faculty.model.js";
import { Technician } from "../models/technician.model.js";
import { Assistant } from "../models/labAssistant.model.js";
import { SuperAdmin } from "../models/superAdmin.model.js";

import { asyncHandler } from "../utils/asyncHandler.js";
import { apiErrors } from "../utils/apiErrors.js";
import { apiResponse } from "../utils/apiResponse.js"
import { Model } from "mongoose";
import { generateAccessToken } from "../../utils/generateToken.js";



const models = {
  Student:"student",
  SuperAdmin :"superAdmin",
  Admin:"admin",
  Technician :"technician",
  Assistant:"labAssistant",
  Faculty:"faculty"
}

const loginUser = asyncHandler(async(req,res)=>{
const {email,password,role} = req.body;
if(!email.trim()||!password.trim()||!role.trim()){
  throw new apiErrors(404,"Please ENter an valid details")
}

const modelCheck = models[role]
if(!modelCheck){
  throw new apiErrors(409,"The role shoud be correct")
}

const userExist = await Model.findOne({
  email:email.trim().toLowerCase()
}).select("+password")

if(!userExist){
  throw new apiErrors(404,"User is not existed");
}

if(!userExist.isActive){
  throw new apiErrors(404,"User is inActive");
}

const passwordValidation = await bcrypt.compare(password,userExist.password);

if(!passwordValidation){
  throw new apiErrors(401,"The password should be correct")
}
const accessToken = generateAccessToken(user);
const loggedInUser = userExist.toObject();
delete loggedInUser.password;


return res.status(200).cookie("accessToken",accessToken,{
  httpOnly:true,
   httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
}) .json(
      new apiResponse(200, "Login successful", {
        user: loggedInUser,
        accessToken,
      })
    );
})

export {loginUser}