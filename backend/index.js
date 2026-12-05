import connection from "./src/db/server";
import 'dotenv/config'
import app from "./app"
connection()
.then(()=>{
app.listen(process.env.PORT,()=>{
console.log(`app is listening on the port ${process.env.PORT}`)
})
})
.catch((error)=>{
  console.log("Error in the listening of app ",error)
})

// const port = 3000
// app.get("/",(req,res)=>{
// res.send("hey you are on home page")
// })

// app.get("/new",(req,res)=>{
// res.send("hey what is this")
// })
// app.listen(3000,()=>{
//   console.log(`app is listening on the port ${3000}`)
// })


