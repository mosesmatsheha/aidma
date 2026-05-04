require("dotenv").config();

const express = require("express");
const app = express();
const sentimentRouter = require("./routes/sentiment");

app.get("/", (req, res) => {
    res.send("Server OK");
});

app.use("/sentiment", sentimentRouter);


app.listen(3000, () => {
    console.log("Server running on port 3000");
});

console.log(sentimentRouter);


