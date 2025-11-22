const Todo = require("../database/todomodel")

const updateTodo = async (req,res)=>{

    try {

         const id = req.params.id
    
    if(!req.body) return res.status(400).json({message:"not allowed"})
    const updateMe = await Todo.findByIdAndUpdate(id,req.body,{
        new:true,
    })

    if(!updateMe) return res.status(404).json({message:"not found"})
    res.status(200).json(updateMe)

    } catch (error){
         res.status(500).send("something went wrong")
    }
   
}

module.exports = updateTodo