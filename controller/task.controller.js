const pool = require("../config/db");

const createTask = async (req, res) => {
  try {
    const { board_id, title, description } = req.body;

    const task = await pool.query(
      "insert into tasks(board_id,title,description) values($1,$2,$3) returning *",
      [board_id, title, description],
    );

    res.status(201).json(task.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const { board_id } = req.query;

    const tasks = await pool.query(
      "select * from tasks where board_id=$1 order by id",
      [board_id],
    );

    res.json(tasks.rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task = await pool.query(
      "update tasks set status=$1 where id=$2 returning *",
      [status, id],
    );

    res.json(task.rows[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("delete from tasks where id=$1", [id]);

    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
};
