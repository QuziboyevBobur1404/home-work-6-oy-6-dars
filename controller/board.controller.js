const pool = require("../config/db");

const createBoard = async (req, res) => {
  try {
    const { name } = req.body;

    const board = await pool.query(
      "insert into boards(user_id, name) values($1,$2) returning *",
      [req.user.id, name],
    );

    res.status(201).json(board.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBoards = async (req, res) => {
  try {
    const boards = await pool.query("select * from boards where user_id=$1", [
      req.user.id,
    ]);

    res.json(boards.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("delete from boards where id=$1 and user_id=$2", [
      id,
      req.user.id,
    ]);

    res.json({ message: "Board deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBoard, getBoards, deleteBoard };
