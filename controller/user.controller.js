// const pool = require("../config/db");

// const getAllUsers = async (req, res) => {
//   try {
//     const users = await pool.query("select * from users order by id asc");
//     res.status(200).json(users.rows);
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// const getOneUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const user = await pool.query("select * from users where id = $1", [id]);

//     if (user.rowCount === 0) {
//       res.status(404).json({
//         message: "User not found",
//       });
//     }

//     res.status(200).json(user.rows);
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// const addUser = async (req, res) => {
//   try {
//     const { name, email, age } = req.body;
//     await pool.query(
//       "insert into users(name, email, age) values($1, $2, $3) returning*",
//       [name, email, age],
//     );

//     res.status(200).json({
//       message: "Added new User",
//     });
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// const search = async (req, res) => {
//   try {
//     const { name } = req.query;
//     const result = await pool.query(
//       "select * from users where name ilike $1 order by name asc",
//       ["%${name.trim()}%"],
//     );
//     res.status(200).json(result.rows);
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// const updateUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, email, age } = req.body;
//     const users = await pool.query(
//       "update users set name = $1, email = $2, age = $3 where id = $4 returning *",
//       [name, email, age, id],
//     );

//     res.status(200).json({
//       message: "Succsess",
//       data: users.rows,
//     });
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// const deleteUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     await pool.query("delete from users where id = $1", [id]);

//     res.status(200).json({
//       message: "User deleted",
//     });
//   } catch {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   getAllUsers,
//   getOneUser,
//   addUser,
//   search,
//   updateUser,
//   deleteUser,
// };
