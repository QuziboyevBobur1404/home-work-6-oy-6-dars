const { Router } = require("express");
const auth = require("../middleware/auth");
const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
} = require("../controller/task.controller");

const router = Router();

router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.patch("/:id", auth, updateTaskStatus);
router.delete("/:id", auth, deleteTask);

module.exports = router;
