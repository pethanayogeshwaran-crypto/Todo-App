const express=require("express")
const mongoose=require("mongoose")
require('dotenv').config()
const Cors=require("cors")
const taskroutes=require("./Routes/Route.js")

const app=express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(Cors())

mongoose.connect(process.env.MONGODB_URI)
.then(()=>{console.log("Database connected...")})
.then(()=>{app.listen(process.env.PORT,()=>{console.log("Server starts...")})})
.catch((err)=>{console.log(err)})

app.use("/api",taskroutes)