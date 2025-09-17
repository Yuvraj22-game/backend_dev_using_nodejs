const express = require("express");
const User = require("../model/user.model");

// router -> to create apis
const router = express.Router();
router.post("/store-user", async (req, res) => {
    try {
        //whatever

        //store user
        const users = await User.find();


        return res.json({ message: "User fetched successfully", users });
    } catch (error) {
        console.log(error);
    }
});
router.get("/users", async (req, res) => {
    try {
        //whatever

        //store user
        const users = await User.find();


        return res.json({ message: "User fetched successfully", users });
    } catch (error) {
        console.log(error);
    }
});
module.exports = router;