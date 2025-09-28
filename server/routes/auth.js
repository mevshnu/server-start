const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cors = require('cors');


router.post('/login', (req, res) => { // all request from frontend 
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
                            jwt.sign({ email: user.email }, process.env.JWT_SECRET, (err, token) => { //secret key is used to generate token,like a encryption key,here we are combaining email and scret key to generate token
                                console.log("Generated JWT token:", token);
                                if (err) {
                                    console.error("Error generating token:", err);
                                }
                                else {
                                    res.json({ token: token, user: user, msg: "login success" }); //sending token to frontend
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

router.post('/signup', (req, res) => {
    const { name, email, password, role } = req.body; //data from axions recieve here...req means request..data recived  from client
    console.log({ name, email, password, role });

    User.findOne({ email: email }) //checking if user exists
        .then((existingUser) => {
            if (existingUser) {
                return res.send('User already exists');  //if user exists show this message: sendinf data to front end :res.send
            } else {
                bcrypt
                    .hash(password, 10) //hashing password,10 is salt rounds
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



module.exports = router;