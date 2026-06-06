import mongoose, { model } from "mongoose";

const userschema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    createdAt:Date
})

const User=mongoose.model("User",userschema)

export default User;