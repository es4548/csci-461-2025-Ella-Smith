import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pkg;
const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: process.env.PGPORT,
});

// Create table if not exists
pool.query(`
  CREATE TABLE IF NOT EXISTS signups (
    id SERIAL PRIMARY KEY,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

// API route for signup
app.post("/api/signup", async (req, res) => {
  const { firstName, lastName, email } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO signups (first_name, last_name, email) VALUES ($1, $2, $3) RETURNING *",
      [firstName, lastName, email]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error("Error inserting data:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`✅ Server running on http://localhost:${process.env.PORT}`)
);
