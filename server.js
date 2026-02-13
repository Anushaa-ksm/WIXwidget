require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

app.use("/api/notes", require("./routes/notes"));

app.listen(5000, () => console.log("Backend running on 5000"));

