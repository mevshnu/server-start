const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('./models/User');
const app = express();
const bcrypt = require('bcrypt');


app.use(express.json());

app.use(cors({
  origin: true, // Allow requests from any origin
}));


app.post('/login', (req, res) => { // all request from frontend 
  console.log("login request received");
  console.log(req.body.email); // all console.log is for vscode terminal to show the data received from the client
  const { email, password } = req.body; //data from axions recieve here...req means request 

  User.findOne({ email }) //checking if user exists
    .then((user) => {
      if (user) {
        console.log("User found:", user);
        bcrypt.compare(password, user.password) //comparing hashed password
          .then((isMatch) => {
            if (isMatch) { //passwords match
              jwt.sign({ email: user.email }, "secretkey", (err, token) => {
                console.log("Generated JWT token:", token);
                if (err) {
                  console.error("Error generating token:", err);
                }
                else {
                  res.json({ token: token, user:user, msg: "login success" }); //sending token to frontend
                  console.log("Generated JWT token:", token);

                }
              });

            } else {
              res.json({ token: null, msg: "incorrect password" });
            }
          })
          .catch((err) => { //error during comparison for passwords
            console.error("Error comparing passwords:", err);
          });
      }
      else {
        res.json({ token: null, msg: 'Invalid email or password' });
      }
    });

});

app.post('/signup', (req, res) => {
  const { name, email, password, role } = req.body; //data from axions recieve here...req means request..data recived  from client
  console.log({ name, email, password, role });

  User.findOne({ email: email }) //checking if user exists
    .then((existingUser) => {
      if (existingUser) {
        return res.send('User already exists');  //if user exists show this message: sendinf data to front end :res.send
      } else {
        bcrypt
          .hash(password, 10)
          .then((hashedPassword) => {
            console.log("Hashed password:", hashedPassword);

            const newUser = new User({ name, email, password: hashedPassword, role });  //temporary object and to next line
            return newUser.save()                                  //save to mongodb
              .then(() => {
                res.send('User created successfully');
              })
              .catch((err) => {
                console.error("Error saving user:", err);
              });

          })
          .catch((err) => {
            console.error("Error hashing password:", err);
          });

      }
    })
    .catch((err) => {
      console.error("Error finding user:", err);
    });
});
app.get("/getusers", (req, res) => {
  User.find()
    .then((users) => { //this user name is not used anywhere else..its just a variable name
      console.log("Fetched users:", users);
      res.send(users);
      // res.json(users);
    })
    .catch((err) => {
      console.error("Error fetching users:", err);
      res.status(500).send("Internal Server Error");
    });
});

app.get('/', (req, res) => {
  res.send('Welcome to the server');  //show result on web page
});

app.post("/deleteuser", (req, res) => {
  const { id } = req.body; //data from axions recieve here.the id from front end resives here
  // const id = req.body.id; // --- IGNORE ---
  User.findByIdAndDelete(id) //deleting user from mongodb
    .then(() => {
      res.send("User deleted successfully");
    })
    .catch((err) => {
      console.error("Error deleting user:", err);
    });
});
mongoose.connect("mongodb+srv://vishnusivan1000:hjhyd8ynQEJdEswv@cluster0.xpzamh5.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => {
    console.log("Connected to MongoDB successfully");
  }).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
app.listen(3000, () => {
  console.log("Server is running on port 3000"); //show result on terminal
});
