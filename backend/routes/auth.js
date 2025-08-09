const express=require('express');
const router=express.Router();
const User=require("../models/User");
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken");

router.post("/register",async(req,res)=>{
    console.log(req.url);
    const {name,email,password}=req.body;
    try{
        const existingUser=await User.findOne({email});
        if(existingUser)return res.status(400).json({message:"User already exists"});
        
        const hashedpassword=await bcrypt.hash(password,10);
        const user=new User({name,email,password:hashedpassword});
        await user.save();

        
        console.log("successfull registration")
        res.status(201).json({message:"User Created Successfully"});
        
    }catch(err){
        res.status(500).json({error:err.message});
    }
    
});

router.post("/login",async (req,res)=>{
    console.log(req.url);
    console.log(req.body);
    const {email,password}=req.body;
    try{
        const user=await User.findOne({email});
        if(!user) return res.status(400).json({message:"Invalid Credentials"});
        
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){return res.status(400).json({message:"Invalid credentials"})};
        
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
        
        console.log("successfull login")
        res.json({
            token,user:{
                id : user._id,
                name : user.name,
                email : user.email,
            }
        });

    }catch(err){
        res.status(500).json({error:err.message,message:"no user"});
    }
});

module.exports=router;