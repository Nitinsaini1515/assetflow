import cors from "cors"
import express from "express"
import cookieParser from "cookie-parser"
const app = express()
app.use(cors({
  origin:process.env.CORS_ORIGIN,
  credentials:true
}))
app.use(express.json({limit:"20kb"}))
app.use(express.urlencoded({extended:true,limit:"20kb"}))
app.use(express.static("public"))
app.use(cookieParser())

// app.get("/",((req,res)=>{
// res.send("hey how are you")
// }))

export default app