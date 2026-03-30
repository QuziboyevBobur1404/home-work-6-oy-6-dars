const express = require("express");
require("dotenv").config();
const cors = require("cors");
// const userRouter = require("./router/user.routes");

const authRouter = require("./router/auth.routes");
const boardRouter = require("./router/board.routes");
const taskRouter = require("./router/task.routes");

const app = express();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;

// app.use(userRouter);

app.use("/auth", authRouter);
app.use("/boards", boardRouter);
app.use("/tasks", taskRouter);

app.listen(PORT, () => {
  console.log(PORT);
});
