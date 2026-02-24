require("dotenv").config()
const express = require("express")
const cors = require("cors")
const connectDB= require("./config/db.js")
const mongoose = require("mongoose")
const cookieParser = require("cookie-parser")
const app = express()
const sellerRoutes=require("./routes/sellerRoutes")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
connectDB()
app.get("/",(req,res)=>{
    res.json({message:"Testing route"})
})

app.use("/api/seller",sellerRoutes)

app.use(cookieParser())
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.log("MongoDB connection error:", err))

    
PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})