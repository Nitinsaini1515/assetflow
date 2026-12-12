import { apiErrors } from "../../utils/apiErrors.js";
import { apiResponse } from "../../utils/apiResponse.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

import bcrypt from "bcrypt";
import { Technician } from "../models/technician.model.js";
import { Department } from "../models/department.model.js";
import { Complaint } from "../../models/complaint.model.js";

const addTechnician = asyncHandler(async (req, res) => {
  const { name, email, passWord, idCardphoto, department, employeeId } =
    req.body;

  if (
    !name ||
    !email ||
    !passWord ||
    !idCardphoto ||
    !department ||
    !employeeId
  ) {
    throw new apiErrors(400, "Please enter all fields");
  }

  const departmentExist = await Department.exists({
    _id: department,
  });

  if (!departmentExist) {
    throw new apiErrors(404, "Department not found");
  }

  const technicianExist = await Technician.findOne({
    $or: [{ email }, { employeeId }],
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
    role: "technician",
  });

  const result = await Technician.findById(technician._id).select("-passWord");

  return res
    .status(201)
    .json(new apiResponse(201, result, "Technician added successfully"));
});

const getAllTechnicians = asyncHandler(async (req, res) => {
  let filter = {};
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const technicians = await Technician.find(filter)
    .select("-password")
    .populate("department", "departmentName departmentCode");
  return res
    .status(200)
    .json(
      new apiResponse(200, technicians, "Technicians fetched successfully")
    );
});

const updateTechnician = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, email, department, employeeId, profilePic, idCardphoto } =
    req.body;
  let filter = { _id: id };
  if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const updateTechnician = await Technician.findOneAndUpdate(
    {
      filter,
    },

    {
      name,
      email,
      department,
      employeeId,
      profilePic,
      idCardphoto,
    },{new:true}
  );

  const technician = await Technician.findById(updateTechnician._id).select("-password").populate("department", "departmentName departmentCode");
return res.status(200).json(new apiResponse(200,"updated successfully",technician))
});


const deactivateTechnician = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const filter={
        id:_id,
        isActive:true,
    }
      if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const technician = await Technician.findOneAndUpdate({
    filter
  },{
    isActive:false,
  },{
    new:true
  }) 

    if (!technician) {
        throw new apiErrors(404, "Technician not found or already inactive");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            "Technician deactivated successfully",technician)
    );
})

const activateTechnician = asyncHandler(async(req,res)=>{
    const {id} = req.params;
    const filter={
        id:_id,
        isActive:true,
    }
      if (req.user.role == "admin") {
    filter.department = req.user.department;
  }
  const technician = await Technician.findOneAndUpdate({
    filter
  },{
    isActive:false,
  },{
    new:true
  }) 

    if (!technician) {
        throw new apiErrors(404, "Technician not found or already active");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            "Technician activated successfully",
        technician
        )
    );
})


const getMyProfile = asyncHandler(async(req,res)=>{
    const myProfile = await Technician.findById(req.urer.id).select("-password").populate("department","departmentName departmentCode")

      if (!myProfile) {
        throw new apiErrors(404, "Technician not found");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            "Profile fetched successfully",myProfile
        )
    );
})



const updateMyProfile = asyncHandler(async (req, res) => {

    const { name, profilePic } = req.body;

    const technician = await Technician.findByIdAndUpdate(
        req.user.id,
        {
            name,
            profilePic
        },
        {
            new: true,
            runValidators: true
        }
    ).select("-passWord");

    if (!technician) {
        throw new apiErrors(404, "Technician not found");
    }

    return res.status(200).json(
        new apiResponse(
            200,
            technician,
            "Profile updated successfully"
        )
    );
});

const getMyComplaints = asyncHandler(async(req,res)=>{
    const getComplaints = await Complaint.find({
        assignedTechnician:req.user.id}
    ).select("-password").populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email");
      return res.status(200).json(
        new apiResponse(
            200,
            
            "Your complaints fetched successfully",getComplaints)
    );
})

const getPendingComplaints = asyncHandler(async(req,res)=>{
 const complaints = await Complaint.find({
    assignedTechnician :req.user.id,
    status:"pending",
    currentLevel:"Technician"
 }).select("-password").populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email");
    
if(!complaints){
    throw new apiErrors(404,"complaints not found")
}
    return res.status(200).json(
        new apiResponse(
            200,
            
            "Pending complaints fetched successfully",complaints
        )
    );


})
const getReolvedComplaints = asyncHandler(async(req,res)=>{
 const complaints = await Complaint.find({
    assignedTechnician :req.user.id,
    status:"Resolved",
 }).select("-password").populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email");
    
if(!complaints){
    throw new apiErrors(404,"complaints not found")
}
    return res.status(200).json(
        new apiResponse(
            200,
            
            "Pending complaints fetched successfully",complaints
        )
    );


})


const getComplaintById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  const complaint = await Complaint.findOne({
    _id: id,
    assignedTechnician: req.user.id,
  })
    .populate("assetId", "assetName assetCode")
    .populate("labId", "labName labNumber")
    .populate("studentId", "name email")
    .populate("assignedAssistant", "name email")
    .populate("assignedTechnician", "name email");

  if (!complaint) {
    throw new apiErrors(404, "Complaint not found");
  }

  return res.status(200).json(
    new apiResponse(
      200,
      complaint,
      "Complaint details fetched successfully"
    )
  );
});


const startComplaint = asyncHandler(async (req, res) => {
const {id} = req.params;
if(!mongoose.Types.ObjectId.isValid(id)){
throw new apiErrors(400, "Invalid complaint ID");
}
const complaint = await Complaint.find({
    _id:id,
    assignedTechnician:req.user.id,
    status:"Assigned",
    currentLevel:"Technician"

},
{
    $set:{
        status:"inProgress"
    }
},{
    new:true
}

)
 if (!complaint) {
    throw new apiErrors(
      404,
      "Complaint not found or not assigned to you"
    );
  }

  return res.status(200).json(
    new apiResponse(
      200,
      
      "Complaint work started successfully"
    ,complaint)
  );

});

const resolveComplaint = asyncHandler(async(req,res)=>{
    const {id} = req.params
    const {technicianRemark,resolution} = req.body
    if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new apiErrors(400, "Invalid complaint ID");
  }

  if (!technicianRemark||!resolution || !resolution.trim()) {
    throw new apiErrors(400, "Resolution is required");
  }
    const complaint = await Complaint.findOneAndUpdate({
        _id:id,
        assignedAssistant:req.user.id,
        status:"inProgress",
        currentLevel:"Technician"
    },{
        $set:{
         status:"Resolved",
         resolution:resolution.trim(),
         technicianRemark:technicianRemark.trim(),
         resolvedAt:new Date()
        }
    },{
        new :true
    }

)
 if (!complaint) {
    throw new apiErrors(
      404,
      "Complaint not found or not assigned to you"
    );
  }

  return res.status(200).json(
    new apiResponse(
      200,
      "Complaint resolved successfully",complaint)
  );
})


