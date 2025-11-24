import multer from "multer";
import fs from "fs";
import path from "path";
import Category from "../models/category.js";

// Cấu hình lưu file
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      // Lấy category từ req.body
      const categoryId = req.body.category;
      const category = await Category.findById(categoryId);
      const categorySlug = category ? category.slug : "uncategorized";

      // Tạo folder uploads/<categorySlug>
      const uploadPath = path.join("uploads", categorySlug);
      fs.mkdirSync(uploadPath, { recursive: true });

      cb(null, uploadPath);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    // Tạo tên file: timestamp + tên file gốc
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`;
    cb(null, name);
  }
});

// Export middleware
export const upload = multer({ storage });
