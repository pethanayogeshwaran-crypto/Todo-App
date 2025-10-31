const mongoose=require("mongoose")

const todoschema=mongoose.Schema({
    taskName:String,
    taskDescription:String
})

const Task=mongoose.model("Task",todoschema)

module.exports=Task