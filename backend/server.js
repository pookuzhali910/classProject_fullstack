const dns = require("dns")
dns.setServers(["8.8.8.8", "1.1.1.1"])

const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
dotenv.config()
const connectDB = require("./config/db")

dotenv.config()
connectDB()

const authRoutes=require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")

//const User = require("./models/user");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app = express()

//app.use(cors())

const allowedorigins=[
    "http://localhost:5174",
    "https://class-project-fullstack-mwiz.vercel.app"
]
const corsOption={
    origin:function(origin,callback){
        if(!origin){

            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);

        }else{
            callback(new Error("not allowed by cors"))
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
        allowedHeader:["content-type","Authorization"]
    
}
app.use(cors(corsOption))
app.use(express.json())

app.use(limiter)
app.use("/api/auth", authRoutes);
app.use("/api/users",limiter, userRoutes)
//app.use("/api/auth",limiter, authRoutes)

app.use(errormiddleware)

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})