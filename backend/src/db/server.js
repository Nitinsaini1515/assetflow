import { DB_NAME } from "../../constant.js"
import mongoose from "mongoose"
const connection = async ()=>{
  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    console.log(`Connection is established successfully and the host is ${connectionInstance.connection.host}`)
  } catch (error) {
    console.log("Error in connecton of mongodb",error)
    process.exit(1)
  }
}
export default connection;