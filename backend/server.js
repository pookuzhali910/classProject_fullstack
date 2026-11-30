const express=require("express")
const cors=require("cors")
const connectDB=require("./config/db")
const dotenv=require("dotenv")
const userRoutes=require("./routes/userRoutes")
const app=express()
app.use(cors())
app.use(express.json())

dotenv.config()
connectDB()

app.use("/api/user",userRoutes)

app.listen(5000,()=>{
    console.log("server is running on port 5000")
    console.log("success")
})