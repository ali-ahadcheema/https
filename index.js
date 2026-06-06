import express from "express"
import dotenv from "dotenv"
import route from "./routes/user.routes.js"
import mongoose from "mongoose"
import fs from "fs"
import https from "https"

dotenv.config()

const app=express();
app.use(express.json());
app.use("/link",route)
mongoose.connect(process.env.Mongo_url).then(()=>console.log("mongose conect")).
catch((error)=>console.log(error))

const option={
     key: fs.readFileSync("localhost-key.pem"),
    cert: fs.readFileSync("localhost.pem")
}

https.createServer(option,app).listen(process.env.Port,()=>console.log("server start"))



