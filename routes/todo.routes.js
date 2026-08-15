const express = require("express");
const router = express.Router();
const todoController = require("../controllers/todo.controller");
const { requireAuth } = require("../middlewares/auth.middleware");

router.use(requireAuth); // semua route todo wajib login

router.get("/", todoController.getAllTodos);
router.post("/", todoController.createTodo);
router.put("/:id", todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);

module.exports = router;
