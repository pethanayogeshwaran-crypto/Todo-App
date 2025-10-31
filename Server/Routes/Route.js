const express=require("express")
const {getAllTask,createTask,getSingletask,DeleteTask,UpdateTask}=require("../Controllers/controller.js")
const taskroutes=express.Router()

taskroutes.get('/',getAllTask)
taskroutes.post('/',createTask)
taskroutes.get('/:id',getSingletask)
taskroutes.put("/:id",UpdateTask)
taskroutes.delete('/:id',DeleteTask)




module.exports=taskroutes
