const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../../.env"),
});

const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || undefined,
});

pool.on("connect", () => {
  console.log("PostgreSQL Database Connected");
});

pool.on("error", (error) => {
  console.error("Unexpected Database Error:", error.message);
});

module.exports = pool;
