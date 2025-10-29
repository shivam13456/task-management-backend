const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const bodyParser = require("body-parser");

connectDB();

const authRoutes = require('./routes/AuthRoutes');
const userRoutes = require('./routes/UserRoutes');
const aiDescription = require('./routes/AiRoutes');

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/openai', aiDescription);

module.exports = app;
