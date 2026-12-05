import mongoose from "mongoose";

const assetSchema = new mongoose.schema({
assetName:{

},
assetType:{

},
description:{

},
// ye asset code ky hai 
// assetCode:{

// },
// handle it ki kya pta asset konsa choose kia hai jarurui thodi pc
// pcNumber:{

// }
labId:{

}

// pc_number string
// lab_id objectid
// assigned_to objectid
// assigned_to_role string
// assigned_by object_id
// assigned_by_role string 
// department string
// location string
// purchase_Date date
// condition string



},{timeStamp:true})

export const Asset = mongoose.model("Asset",assetSchema)