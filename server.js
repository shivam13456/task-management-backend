// const express = require('express')
// const http = require('http')
// const cors = require('cors')
// require('dotenv').config()

// const connectDB = require('./config/db');
// const bodyParser = require("body-parser");
// connectDB()

// const authRoutes = require('./routes/AuthRoutes')
// const userRoutes = require('./routes/UserRoutes')
// const aiDescription = require('./routes/AiRoutes')
// const app = express()
// const server = http.createServer(app)

// app.use(cors({
//   origin: "*",
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));
// app.use(bodyParser.json())
// app.use('/auth', authRoutes)
// app.use('/user', userRoutes)
// app.use('/openai', aiDescription)


// server.listen(process.env.PORT || 5000, () => {
//     console.log(`SERVER LISTENING ON PORT ${process.env.PORT || 5000}`)
// })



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
