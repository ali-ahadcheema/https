import { sign,login } from "../controler/user.controler.js";
import express from "express"

const route=express.Router()

route.post("/sign",sign)
route.post("/login",login)



export default route