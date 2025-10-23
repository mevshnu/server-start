const express = require('express');
const router = express.Router();
const User = require('../models/User');
const cors = require('cors');
const { verify } = require('jsonwebtoken');


router.get("/getusers", (req, res) => {
    User.find() //fetching all users from mongodb
        .then((users) => { //this user name is not used anywhere else..its just a variable name
            console.log("Fetched users:", users);
            res.send(users); //[{vishnu},{abc}]
            // res.json(users);
        })
        .catch((err) => {
            console.error("Error fetching users:", err);
            res.status(500).send("Internal Server Error");
        });
});
router.post("/deleteuser", (req, res) => {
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
//verify user
router.post("/verifyuser", (req, res) => {
    const { id, verified } = req.body; //data from axions recieve here.the id from front end resives here
    // const id = req.body.id; // --- IGNORE ---
    User.findByIdAndUpdate(id, { verified: !verified }) //updating user as verified in mongodb
        .then(() => {
            res.send(" successfully");
        })
        .catch((err) => {
            console.error("Error", err);
        });
});


module.exports = router;