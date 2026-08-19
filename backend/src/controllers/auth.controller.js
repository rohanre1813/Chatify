
import sendEmail from "../lib/email.js";
import { generateToken } from "../lib/util.js";
import generatewelcome from "../lib/welcome.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs'

export const signup=async (req,res)=>{
  try{
  const {fullname,email,password}=req.body;
  if(!fullname || !email || !password){
    return res.status(400).json({message:"must enter all details"});
  }
  if(password.length<8){
    return res.status(400).json({message:"password must be of atleast 8 characters"});
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({ message: "Invalid email" });
}
const normalizedEmail = email.toLowerCase();
 const user=await User.findOne({email:normalizedEmail});
 if(user){
  return res.status(400).json({message:"email already exists"});
 }
    const salt=await bcrypt.genSalt(10)
   const hashedpassword= await bcrypt.hash(password,salt);
  
   const newuser=new User({
    email:normalizedEmail,
    fullname:fullname,
    password:hashedpassword,
    profilepic:""
   })
  if(newuser){
    generateToken(newuser._id,res);
    await newuser.save();
     
    // send a welcome email to user
    try{
    const html = await generatewelcome(newuser.fullname,process.env.CLIENT_URL);
      await sendEmail(newuser.email,"Welcome Email",html);
    }
    catch(e){
      console.log("failed to send email",e);
      
    }
    return res.status(201).json({
      _id:newuser._id,
      fullname:newuser.fullname,
      email:newuser.email,
    });
  }
  else {
   return  res.status(400).json({message:"Invalid user details"});
  }
  
 
  }
catch(e){
   res.status(500).json({message:"internal server error"})
  }

}


//login controller