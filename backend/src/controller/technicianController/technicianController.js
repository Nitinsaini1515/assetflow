import {apiErrors} from "../../utils/apiErrors.js";
import {apiResponse} from "../../utils/apiResponse.js";
import {asyncHandler} from "../../utils/asyncHandler.js"


import bcrypt from "bcrypt";
import { Technician } from "../models/technician.model.js";
import { Department } from "../models/department.model.js";

const addTechnician = asyncHandler(async (req, res) => {

    const {
        name,
        email,
        passWord,
        idCardphoto,
        department,
        employeeId
    } = req.body;

    if (!name || !email || !passWord || !idCardphoto || !department || !employeeId) {
        throw new apiErrors(400, "Please enter all fields");
    }

    const departmentExist = await Department.exists({
        _id: department
    });

    if (!departmentExist) {
        throw new apiErrors(404, "Department not found");
    }

    const technicianExist = await Technician.findOne({
        $or: [
            { email },
            { employeeId }
        ]
    });

    if (technicianExist) {
        throw new apiErrors(409, "Technician already exists");
    }

    const hashedPassword = await bcrypt.hash(passWord, 12);

    const technician = await Technician.create({
        name,
        email,
        passWord: hashedPassword,
        idCardphoto,
        department,
        employeeId,
        role: "technician"
    });

    const result = await Technician.findById(technician._id)
        .select("-passWord");

    return res.status(201).json(
        new apiResponse(
            201,
            result,
            "Technician added successfully"
        )
    );
});

const getAllTechnicians = asyncHandler(async(req,res)=>
{
let filter ={}
if(req.user.role=="admin"){
  filter.department = req.user.department
}
const technicians = await Technician.find(filter)
.select("-password")
.populate("department","departmentName departmentCode")
  return res.status(200).json(
        new apiResponse(
            200,
            technicians,
            "Technicians fetched successfully"
        )
    );
})


