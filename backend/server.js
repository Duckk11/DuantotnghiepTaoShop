// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import userRoutes from "./src/routes/users_api.js"; // user routes
// import productRoutes from "./src/routes/products_api.js"; // product routes
// import categoryRoutes from "./src/routes/category_api.js"; // category routes
// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // 🔗 Kết nối MongoDB Atlas
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ Connected to MongoDB Atlas"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));

// // user router
// app.use("/api/users", userRoutes);

// // Kiểm tra route test
// app.get("/", (req, res) => {
//   res.send("✅ Backend connected to MongoDB!");
// });

// // product router
// app.use("/api/products", productRoutes);
// // category router
// app.use("/api/categories", categoryRoutes);


// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import path from "path";
import { fileURLToPath } from "url";


// Routes
import userRoutes from "./src/routes/users_api.js";
import productRoutes from "./src/routes/products_api.js";
import categoryRoutes from "./src/routes/category_api.js";
import baivietRoutes from "./src/routes/baiviet_api.js";
import wishlistsRoutes from "./src/routes/wishlists_api.js";
import admindonhangRoutes from "./src/routes/admindonhang_api.js";
import danhgiaRoutes from "./src/routes/danhgia_api.js";
import voucherAdminRoutes from "./src/routes/vocher_api.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;


// THIẾT LẬP CORS MẠNH MẼ (bắt buộc cho FormData + ảnh)
app.use(cors({
  origin: true,                    // <<< CHO PHÉP TẤT CẢ ORIGIN (kể cả localhost:3000, 3001, 5173...)
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"],
}));

// Chỉ parse JSON bình thường, KHÔNG parse urlencoded → tránh phá multipart
app.use(express.json({ limit: "20mb" }));

// ==================== PHỤC VỤ ẢNH (QUAN TRỌNG!!!) ====================
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// ==================== ROUTES ====================
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/baiviet", baivietRoutes);
app.use("/api/wishlists", wishlistsRoutes);
app.use("/api/admindonhang", admindonhangRoutes);
app.use("/api/danhgia", danhgiaRoutes);
app.use("/api/vocher",voucherAdminRoutes)
// Test route
app.get("/", (req, res) => {
  res.send(`
    <h1>Táo Shop Backend Đang Chạy Mượt!</h1>
    <p>API: <a href="/api/products">/api/products</a></p>
    <p>Categories: <a href="/api/categories">/api/categories</a></p>
  `);
});

// ==================== CONNECT DB & START SERVER ====================
mongoose.set("bufferCommands", false);
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB Atlas kết nối thành công"))
//   .catch(err => console.error("MongoDB lỗi:", err));
mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connect FAILED:", err.message);
    process.exit(1);
  });


app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}`);
  console.log(`Truy cập test: http://localhost:${PORT}/api/products`);
});

