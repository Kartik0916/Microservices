const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI || "mongodb://mongo:27017/mydb";

mongoose.connect(DB_URI).then(() => console.log("Connected to MongoDB"));

app.get("/", (req, res) => {
  res.send("Hello from Node.js Backend!");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

