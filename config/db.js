const { Pool } = require("pg");
require("dotenv").config();
const pool = new Pool({
  host: "localhost",
  user: "postgres",
  database: process.env.DB_NAME,
  port: 5432,
  password: process.env.DB_PASSWORD,
});

pool.on("connect", () => {
  console.log("Connected to DB");
});

pool.on("error", () => {
  console.log("error connection");
});

module.exports = pool;
