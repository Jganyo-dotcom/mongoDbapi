const Todo = require("../database/todomodel")

const deleteTodo = async (req,res)=>{

   try{
        const id = req.params.id

    const singleTodo = await Todo.findByIdAndDelete(id)
    if(!singleTodo) return res.status(404).json({message:"todo not found"})

    res.status(200).json("deleted")

   }catch(error){
    res.status(500).send("something went wrong")
   }
    }

module.exports = deleteTodo


