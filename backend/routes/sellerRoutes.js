const express = require("express")
const router = express.Router()
const transporter = require("../utils/sendEmail.js")
const SellerSchema = require("../models/Seller.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

router.post("/send-otp", async(req,res)=>{
    const {email,password} = req.body
    try{
        let seller = await SellerSchema.findOne({email})
        let otp = Math.floor(Math.random()*9000+10000).toString()
        if(!seller){
            seller = new SellerSchema({email})
        }
        seller.otp = otp
        seller.otpExpiry = new Date.now()+5*60*1000
        await seller.save()
        await transporter.sendEmail({
            from: process.env.EMAIL_USERNAME,
            to:email,
            subject: "OTP for email verification",
            html:`The otp is ${otp}`
        })
        return res.status(200).json({"message":"Otp send to email"})
    }
    catch(err){
        console.log("Error while sending otp",err)
        res.status(500).json({"message":"failed to send otp"})
    }
})

router.post("/verify-email",async(req,res)=>{
    const {email,otp} = req.body
    try{
        const seller = await SellerSchema.findOne({email})
        if(!seller){
            return res.status(400).json({message:"Email not found"})
        }
        if(seller.otp!=otp || seller.otp<Date.now()){
            return res.status(400).json({message:"Invalid or otp expired"})
        }
        seller.isEmailverified = true,
        seller.otp=null
        seller.otpExpiry = null
        await seller.save()
        return res.status(200).json({message:"Email verified"})
    }
    catch(err){
        console.log("verify endpoint",err)
        return res.status(500).json({message:err.message})
    }
})

router.post("/register",async(req,res)=>{
    const {name,email,password} = req.body
    try{
        const seller = await SellerSchema.fondOne({email})
        if(!seller.isEmailVerified){
            return res.status(400).json({message:"Email not verified"})
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        seller.name = name
        seller.password = hashedPassword
        await seller.save()
        return res.status(201).json({message:"Seller registration successful"})
    }
    catch(err){
        console.log("seller register endpoint",err)
        return res.status(500).json({message:err.message})
    }
})

module.exports = router