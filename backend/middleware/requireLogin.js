const jwt=require('jsonwebtoken');
const User=require('../models/User.js');


const authenticateUser= async (req,res,next)=>{
    const authHeader=req.headers.authorization;

    console.log(authHeader);
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({error:"Authorization denied.No token"});
    }

    const token=authHeader.split(" ")[1];

    try{
        const decorded=jwt.verify(token,process.env.JWT_SECRET);

        req.user=await User.findById(decorded.id).select("-password");

        if(!req.user){
            return res.status(401).json({error:"User Not found"});
        }
        next();

    }
    catch(err){
        console.log(err);
        return res.status(401).json({error:'Token is invalid  or expired'});
    }
}

module.exports=authenticateUser;   
