const { Router } = require("express");
const auth = require("../middleware/auth");
const {
  createBoard,
  getBoards,
  deleteBoard,
} = require("../controller/board.controller");

const router = Router();

router.post("/", auth, createBoard);
router.get("/", auth, getBoards);
router.delete("/:id", auth, deleteBoard);

module.exports = router;
