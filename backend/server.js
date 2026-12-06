const express = require("express")
const cors = require("cors")


const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userRoutes")
const User = require("./models/user");
const errormiddleware = require("./middleware/errorhandlingmiddleware")
const app = express()

app.use(cors())

const allowedorigins=[
    "http://localhost:5174"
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
        allowHeader:["content type","authorization"]
    
}
app.use(cors(corsOption))
app.use(express.json())


app.use("/api/users", userRoutes);
app.use(errormiddleware)

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})