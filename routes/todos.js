const express = require("express")
const router = express.Router()
const alltodos = require("../controllers/todos")
const postTodo = require("../controllers/postTodo")
const singleTodo = require("../controllers/todoId")
const deleteMe = require("../controllers/deleteTodo")
const patchMe = require("../controllers/patchTodo")
const queryMe = require("../controllers/completed")

router.get("/query", queryMe)
router.get('/', alltodos)
router.post("/", postTodo)
router.get("/:id", singleTodo)
router.delete("/:id",deleteMe)
router.patch("/:id", patchMe)


module.exports = router
