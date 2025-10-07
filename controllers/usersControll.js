const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
//Register
exports.register=async(req,res)=>{
    console.log("Inside register");
    const {username,email,password}=req.body

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
                res.status(401).json("User already existing...please Login...")
        } 
        else{
            //Password encryption
            const encryptedPassword = await bcrypt.hash(password,10)

            const newUser = new users({
                username,email,password:encryptedPassword,profilePic:""
            })
            await newUser.save()
             res.status(200).json(newUser)
        }
    }
    catch(err){
        res.status(401).json("Error : "+err)
    }
    
}

exports.login=async(req,res)=>{
    console.log("Inside login");
    const {email,password}=req.body

    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
                let userPassword = await bcrypt.compare(password,existingUser.password)
                if(userPassword || password==existingUser.password){
                        const token = jwt.sign({userId:existingUser._id},process.env.jwtPassword)
                           res.status(200).json({user:existingUser,token})
                }
                else{
                res.status(401).json("Password missmatch")

                }
        } 
        else{
                res.status(402).json("Invalid User")
        }
    }
    catch(err){
        res.status(401).json("Error : "+err)
    }
    
}


exports.updateProfile=async(req,res)=>{
    console.log("Inside update");
    
    const {profilePic}=req.body
    const userId=req.payload.userId
    console.log(profilePic,userId);
    
   try{
     const existingUser = await users.findById({_id:userId})
    existingUser.profilePic=profilePic
    await existingUser.save()
    res.status(200).json(existingUser)

   }
   catch(err){
        res.status(401).json("Error : "+err)

   }
}


exports.getAllUsers=async(req,res)=>{
    console.log("Inside get all Users");
    try{
        
        const AllUsers = await users.find()
        res.status(200).json(AllUsers)
    }
    catch(err){
        res.status(402).json(err)
    }
    
}