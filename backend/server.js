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
app.use(express.json())

app.use("/api/users", userRoutes);
app.use(errormiddleware)

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})