const Joi = require("joi")
const Todo = require("../database/todomodel")

const getTodo = async (req,res)=>{
    const Todos = await Todo.find({})
    res.status(200).json(Todos)
    console.log("done")
}

module.exports = getTodo 