import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./src/routes/users_api.js"; // user routes
import productRoutes from "./src/routes/products_api.js"; // product routes
import categoryRoutes from "./src/routes/category_api.js"; // category routes
import brandRoutes from "./src/routes/brand_api.js"; // brand routes
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// 🔗 Kết nối MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// user router
app.use("/api/users", userRoutes);

// Kiểm tra route test
app.get("/", (req, res) => {
  res.send("✅ Backend connected to MongoDB!");
});

// product router
app.use("/api/products", productRoutes);
// category router
app.use("/api/categories", categoryRoutes);
// brand router
app.use("/api/brands", brandRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
