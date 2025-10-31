const Task=require('../Models/Model.js')

const getAllTask=async(req,res)=>{
    try {
      const tasks=await Task.find()
      if(tasks.length===0){
       return res.status(200).json({message:"No Task Yet"})
      }
       return res.status(200).json(tasks)
    } catch (error) {
        console.log(error)
    }
}

const createTask=async(req,res)=>{
    try {
        const {taskName,taskDescription} =req.body;
        const task=new Task({taskName,taskDescription})
        await task.save()
        if(!task){
           return res.status(500).json({message:"Internal server error"})
        }
       return res.status(201).json("Task Created",task)
    } catch (error) {
        console.log(error)
    }
}

const getSingletask=async(req,res)=>{
    try {
        const {id}=req.params
        const task=await Task.findById(id)
        if(!task){
           return res.status(404).json({message:"No Task Found in this ID"})  
        }
        return res.status(200).json(task)
    } catch (error) {
        console.log(error)
    }
}

const UpdateTask=async(req,res)=>{
    try {
        const {id}=req.params;
        const {taskName,taskDescription} =req.body;
        const task=await Task.findByIdAndUpdate(id,{taskName,taskDescription})
        if(!task){
            return res.status(404).json({message:"No Task Found in this ID"})  
        }
        return res.status(200).json("Task Updated")
    } catch (error) {
        console.log(error)
    }
}

const DeleteTask=async(req,res)=>{
      try {
        const {id}=req.params
        const task=await Task.findByIdAndDelete(id)
        if(!task){
           return res.status(404).json({message:"No Task Found in this ID"})  
        }
        return res.status(200).json("Task Delete")
    } catch (error) {
        console.log(error)
    }
}

module.exports={getAllTask,createTask,getSingletask,DeleteTask,UpdateTask}