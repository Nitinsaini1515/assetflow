import connection from "./src/db/server.js";
import dotenv from "dotenv";
dotenv.config();
import app from "./app.js"
connection()
.then(()=>{
app.listen(3000,()=>{
console.log(`app is listening on the port 3000`)
})
})
.catch((error)=>{
  console.log("Error in the listening of app ",error)
})
