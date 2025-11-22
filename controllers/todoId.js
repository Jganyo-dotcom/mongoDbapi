const mongoose = require("mongoose")
const Todo = require("../database/todomodel")

const getTodo =async (req,res)=>{

    try{

    } catch(error){
        res.status(500).send("something went wrong")
    }
    const id = req.params.id
    const todo = await Todo.findById(id)
    if(!todo) return res.status(404).json({message:"todo not found"})

    return res.status(200).json(todo)
    console.log("hi")
}

module.exports = getTodo