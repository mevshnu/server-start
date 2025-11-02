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

app.use(express.json()); // Middleware to parse JSON request bodies,to import permission below.json file from everywhere should come here
app.use("/uploads",express.static('uploads')); // Serve static files from the 'uploads' directory
app.use("/auth", require("./routes/auth")); //importing auth.js file to app.js
app.use("/admin", require("./routes/admin")); //importing admin.js file to app.js
app.use("/supplier",require("./routes/supplierRoutes")); //importing supplier.js file to app.js
const createAdmin = () => {
  const email = "admin@gmail.com";
  const password = "admin";
  const name = "admin";
  const role = "admin";

  User.findOne({ email: email }) //checking if user exists
        .then((existingUser) => { //existingUser contains the user data if found, else null. its just a variable name.Data from previous line is recieved here
            if (existingUser) {
              console.log("Admin user already exists");
            } else {
                bcrypt
                    .hash(password, 10) //hashing password,10 is salt rounds
                    .then((hashedPassword) => { //after hashing password. data from previous line is recieved here
                        console.log("Hashed password:", hashedPassword);

                        const newUser = new User({ name, email, password: hashedPassword, role : role, verified : true });  //temporary object 
                         return newUser.save()                                  //save to mongodb
                            .then(() => {
                                console.log("admin created")
                            })
                            .catch((err) => {
                                console.error("Error saving admin:", err);
                            });

                    })
                    .catch((err) => {
                        console.error("Error hashing password:", err);
                    });

            }
        })
        .catch((err) => {
            console.error("Error finding admin:", err);
        });
};
createAdmin(); //calling the function to create admin user if not exists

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
