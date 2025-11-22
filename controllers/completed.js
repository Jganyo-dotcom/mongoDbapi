const Todo = require("../database/todomodel")

const getMe = async(req,res)=>{
    let completed = req.query.completed
    console.log(completed)
    if (completed === "true"){
        completed = true
    }
    if (completed === "false"){
        completed = false
    }

    const results = await Todo.find({completed:completed})
    if(!results) return res.status(404).json({message:"not found"})



    res.status(200).json(results)
}

module.exports = getMe