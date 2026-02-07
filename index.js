const express = require("express");
const bodyParser = require("body-parser");
const env = require("dotenv");
const mongoose = require("mongoose");

const app = express(); // express object
env.config();

app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.get('/home', (req, res) => {
    console.log("Hitting /home");
    return res.json({
        success: true,
        message : "Reached Home"
    })
})

app.listen(process.env.PORT, async() => {
    console.log(`Server started on Port ${process.env.PORT}`);

    await mongoose.connect(process.env.DB_URL)
        .then(() => {
            app.listen(process.env.PORT, () => {
                console.log("Successfully connected to mongo");
            });
        })
    .catch(err => console.error(err));
})

