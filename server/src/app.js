const dsaRoutes = require("./routes/dsaRoutes");
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Welcome to PrepTrack API 🚀");
});

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/dsa", dsaRoutes);

module.exports = app;