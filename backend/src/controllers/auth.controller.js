
import { generateToken } from "../lib/util.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs'

export const signup=async (req,res)=>{
  try{
  const {fullname,email,password}=req.body;
  if(!fullname || !email || !password){
    return res.status(400).json({message:"must enter all details"});
  }
  if(!password.length<8){
    return res.status(400).json({message:"password must be of atleast 8 characters"});
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({ message: "Invalid email" });
}
 const user=await User.find({email:email});
 if(user){
  res.status(400).json({message:"email already exists"});
 }
    const salt=await bcrypt.genSalt(10)
   const hashedpassword= await bcrypt.hash(password,salt);
   const newuser=new User({
    email:email,
    fullname:fullname,
    password:hashedpassword,
    profilepic:""
   })
  if(newuser){
    generateToken(newuser._id,res);
    await User.save();
    res.status(201).json({
      _id:newuser._id,
      fullname:newuser.fullname,
      email:newuser.email,
      password:newuser.password
    });
    // send a welcome email to user
  }
  else {
    res.status(400).json({message:"Invalid user details"});
  }
  
 
  }
catch(e){
   res.status(500).json({message:"internal server error"})
  }

}