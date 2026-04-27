const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const { initDb } = require('./db'); 
const authRoutes = require('./routes/auth'); 
require('dotenv').config();

const app = express();

//middleware
app.use(express.json());
app.use(cors());



initDb();
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

//check if server is running
app.get('/', (req, res) => {
  res.send("TaskHub API is live and running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});