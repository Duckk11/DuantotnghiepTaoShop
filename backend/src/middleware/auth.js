// middleware/auth.js
import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  // Cách 1: đọc từ header (Postman)
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith("Bearer ") 
    ? authHeader.split(" ")[1] 
    : null;

  // Cách 2: đọc từ cookie (nếu bạn dùng cookie)
  // const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Không có token!"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // ← quan trọng
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Token không hợp lệ hoặc đã hết hạn!"
    });
  }
};