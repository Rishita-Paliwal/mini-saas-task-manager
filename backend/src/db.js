const { Pool } = require('pg');
require('dotenv').config();


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false 
  }
});

const initDb = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      status VARCHAR(50) DEFAULT 'Pending',
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  try {
    const client = await pool.connect();
    await client.query(queryText);
    console.log("✅ Database Tables Initialized Successfully");
    client.release();
  } catch (err) {
    console.error("❌ Database connection error:", err.message);
  }
};

module.exports = { pool, initDb };