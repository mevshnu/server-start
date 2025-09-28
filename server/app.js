const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('./models/User');
const app = express();
const bcrypt = require('bcrypt');
require('dotenv').config(); // Load environment variables from .env file

app.use(cors({
  origin: true, // Allow requests from any origin
}));

app.use(express.json()); // Middleware to parse JSON request bodies,to import above function to below code
app.use("/auth", require("./routes/auth")); //importing auth.js file to app.js
app.use("/admin", require("./routes/admin")); //importing admin.js file to app.js


// app.get('/', (req, res) => {
//   res.send('Welcome to the server');  //show result on web page
// });


mongoose.connect(process.env.MONGO) //connecting to mongodb database using mongoose
  .then(() => {
    console.log("Connected to MongoDB successfully");
  }).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
app.listen(3000, () => {
  console.log("Server is running on port 3000"); //show result on terminal
});
