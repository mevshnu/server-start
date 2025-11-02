const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken'); //jwt is th etoken name which is used to generate token
const bcrypt = require('bcrypt');
const cors = require('cors');
const { signupMiddleware } = require('../middleares/authMiddleware');
const multer = require('multer');
const path = require('path');
const uploadFile = require('../middleares/uploadFile');
const loginMiddleware = (req, res, next) => { //middleware function
    const { email, password } = req.body;
    console.log(email)
    next(); //next middleware function

}
router.post('/login', (req, res, next) => { //middleware function
    const { email, password } = req.body;
    console.log(email)
    next(); //next middleware function

}, loginMiddleware,
    (req, res) => { // all request from frontend 
        console.log("login request received");
        console.log(req.body.email); // all console.log is for vscode terminal to show the data received from the client
        const { email, password } = req.body; //data from axions recieve here...req means request 

        User.findOne({ email }) //checking if user exists
            .then((user) => {
                if (user) {
                    console.log("User found:", user);
                    bcrypt
                        .compare(password, user.password) //comparing hashed .password is from frontend. 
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

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Specify the destination directory for uploaded files
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); // Specify the filename for the uploaded file
    }
});
const upload = multer({ storage: storage }); //storage which is used to store file

// router.post('/signup', upload.single("image"), signupMiddleware, (req, res) => {
router.post('/signup', upload.array("images"), signupMiddleware, (req, res) => {

    const { name, email, password, role } = req.body; //data from axions recieve here...req means request..data recived  from client

    // console.log(req.file)
    console.log(req.files)
    const images = req.files.map(file => file.path);
    // console.log("Image paths:", images); //insted of for loop

    console.log({ name, email, password, role, });

    User.findOne({ email: email }) //checking if user exists
        .then((existingUser) => { //existingUser contains the user data if found, else null. its just a variable name.Data from previous line is recieved here
            if (existingUser) {
                return res.send('User already exists');  //if user exists show this message: send in data to front end :res.send
            } else {
                bcrypt
                    .hash(password, 10) //hashing password,10 is salt rounds
                    .then((hashedPassword) => { //after hashing password. data from previous line is recieved here
                        console.log("Hashed password:", hashedPassword);

                        // const newUser = new User({ name, email, password: hashedPassword, role, profileimg: req.file && req.file.path, });  //temporary object 
                         const newUser = new User({ name, email, password: hashedPassword, role, profileimg: images, });  //temporary object 

                        return newUser.save()                                  //save to mongodb
                            .then(() => {
                                res.send('User created successfully');  /// only one api can have res.send in an single api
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