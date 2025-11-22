const express = require("express")
const app = express()
const database = require("./database/db")
const allTodoRoutes = require("./routes/todos")
const postMe = require("./routes/todos")
const singleTodo = require("./routes/todos")
const deleteMe = require("./routes/todos")
const port = process.env.PORT 

database()

app.use(express.json())
app.get("/", (req,res)=>{
    res.status(200).send("Hello, world!")
})

app.use("/todos", allTodoRoutes)


app.listen(port,()=>{
    console.log(`server listening on port ${port}`)
})