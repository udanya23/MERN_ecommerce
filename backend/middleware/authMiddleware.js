const jwt = require("jsonwebtoken")
const seller = require("../models/Seller.js")

const protect = async(req,res,next) =>{
    let token
    if(req.header.authorization && req.headers.authorization.startsWith("Bearer")){
        try{
            token = req.headers.authorization.split(" ")[1]
            const decoded = jwt.verify(token, JWT_SECRET)
            req.user = await seller.findById(decoded.id).select("-password -refreshToken")// we are asking to get seller collection (findOne) but without password and refreshToken that is why we use '-'
            next()
        }
        catch(err){
            return res.Status(401).json({message:`Access denied ${err}`})
        }
    }
    if(!token){
        return res.status(401).json({message:"No token in the request"})
    }
}

const authorizeRole = (...roles)=>{//we don't know how we get the roles so here we are using spread operator as the roles may come in array format
    return(req,res,next) =>{
        if(!roles.includes(req.user.role)){ //if the role is not right then we are stopic them to access the operation
            return res.status(403).json({message:"Access denied for this operation"})
        }
        next()
    }
}


module.exports={protect,authorizeRole}