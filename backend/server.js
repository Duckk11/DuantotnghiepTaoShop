const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); 

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

//connect data từ env
const uri = process.env.MONGO_URI;

// Kết nối MongoDB
mongoose.connect(uri)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Route test
app.get("/", (req, res) => {
  res.send("Backend connected to MongoDB!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
