const Joi = require("joi")
const Todo = require("../database/todomodel")

const Todoscheme = async (req,res)=>{
    const singleTodo = Joi.object({
        task:Joi.string().min(4).required(),
        completed:Joi.boolean().default(false).required()
    }) 

   
    const {error} = singleTodo.validate(req.body)
    if (error) return res.status(400).json({error:error.details[0].message})


    const {task,completed} = req.body
    console.log(task)
    console.log(completed)
    const NewTodo = Todo({
        task:task,
        completed:completed
})
    await NewTodo.save()

    res.status(200).json(NewTodo)
}

module.exports = Todoscheme