import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register=async(req,res)=>{
    try{
        console.log("this is started");
        
const {name,email,password}=req.body;
if(!name||!email||!password){
    return res.status(401).json({message:"Please provide all details."});
}
const existing=await User.findOne({email});
if(existing){
   return res.status(400).json({ message: "already exists, Login" });
}
const hashed=await bcrypt.hash(password,10);
const user=await User.create({name,email,password:hashed,role:"participant"});
 res.status(201).json({message:"user created",user});
    }
    catch(err){
       res.status(500).json({ message: err.message });
    }
}


export const login=async(req,res)=>{
    try{const {email,password}=req.body;
    if(!email||!password){
        return res.status(401).json({message:"email & password required correctly"});
    }
    const user=await User.findOne({email});
    if(!user){return res.status(401).json({message:"user not exitsted"});}
  const isMatch= await bcrypt.compare(password,user.password);
  if(!isMatch){
    return res.status(400).json({message:"Invalid credentials"});
  }
  const payload={userId: user._id, email: user.email,role:user.role};
  const secretKey = process.env.JWT_SECRET;
  const token = jwt.sign(payload, secretKey, { expiresIn: '7d' });
return res.status(200).json({token:token,message:"login successfull"});}
 catch(err){
         res.status(500).json({ message: err.message });
    }

}