// import express

const express = require("express");

// import mongoose

const mongoose = require("mongoose");

// app
const app = express();

const dotenv = require("dotenv");

dotenv.config();

app.use(express.json());
// import user routes

const userRoutes = require("./routes/user.routes");

// home route   
app.use("/api", userRoutes);

// database connection

mongoose
    .connect(
        process.env.MONGO_URL
    )
    .then(() => {
        console.log("Database connected");
    });

// home route

app.get("/hello", (req, res) => {
    return res.send("<h1>Hello World</h1>");
});

app.get("/users", (req, res) => {
    //logic

    return res.json({
        users: [
            {
                id: 1,
                name: "a",
            },

            {
                id: 2,
                name: "b",
            },

            {
                id: 3,
                name: "c",
            },

            {
                id: 4,
                name: "d",
            },
        ],
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
