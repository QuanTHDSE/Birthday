const express = require("express");
const connectDB = require("./config/db"); // file bạn vừa gửi

const app = express();

// connect MongoDB
connectDB();

app.get("/", (req, res) => {
    res.send("Quiz app is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});