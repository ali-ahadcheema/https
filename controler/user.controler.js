import User from "../models/user.js";
import express from "express"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";


dotenv.config()

export const  sign=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const hash=await bcrypt.hash(password,10)
        const usersign=await User.create({email,password:hash,createdAt:Date.now()});
        if(!usersign){
            return res.json({message:"sign error"})
        }
        const token=jwt.sign({id:usersign._id},process.env.Jwt_secret,{expiresIn:"30d"})
        await usersign.save()
        res.json({
            token:token,
            user:usersign
        })
    }
    catch(error){
        return res.json({message:error.message})
    }
}

export const login=async(req,res)=>{
    try{
        const {email,password}=req.body
        const find=await User.findOne({email});
        if(!find){
            return res.json({message:"user emial error"})
        }
const paswordcheck=await bcrypt.compare(password,find.password);
if(!paswordcheck){
    return res.json("passord is inccorect")
}
const token=jwt.sign({id:find._id},process.env.Jwt_secret,{expiresIn:"30d"});
res.json({
    token:token,
    user:find.email
})
    }
    catch(error){
        return res.json({message:error.message})
    }
}