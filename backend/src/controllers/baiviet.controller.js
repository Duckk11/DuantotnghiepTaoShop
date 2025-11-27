


// D:\Datn\backend\src\controllers\baivietController.js
import Post from "../models/baiviet.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname trong ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === TỰ ĐỘNG TẠO THƯ MỤC NẾU CHƯA CÓ ===
const tempDir = path.join(__dirname, "../../public/uploads/temp");
const baivietDir = path.join(__dirname, "../../public/uploads/baiviet");

[tempDir, baivietDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("Đã tạo thư mục:", dir);
  }
});

// Helper: Tạo tên file an toàn
const generateFileName = (originalName) => {
  const ext = path.extname(originalName).toLowerCase();
  const name = path.basename(originalName, ext)
    .replace(/[^a-zA-Z0-9]/g, "-")
    .replace(/-+/g, "-");
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `${name}-${timestamp}-${random}${ext}`;
};

// === CONTROLLER ===
export const getAllBaiviet = async (req, res) => {
  try {
    const posts = await Post.find().populate("author category");
    res.status(200).json({ data: posts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createBaiviet = async (req, res) => {
  try {
    const { title, slug, content, category, status, author } = req.body;

    let thumbnailUrl = "";
    const imagesUrls = [];

    // Xử lý thumbnail
    if (req.files?.thumbnail?.[0]) {
      const file = req.files.thumbnail[0];
      const fileName = generateFileName(file.originalname);
      const filePath = path.join(baivietDir, fileName);

      fs.renameSync(file.path, filePath);
      thumbnailUrl = `/uploads/baiviet/${fileName}`;
    }

    // XỬ LÝ NHIỀU ẢNH – ĐÃ SỬA LỖI && && → CHỈ 1 DẤU!
    if (req.files?.images && Array.isArray(req.files.images)) {
      for (const file of req.files.images) {
        const fileName = generateFileName(file.originalname);
        const filePath = path.join(baivietDir, fileName);
        fs.renameSync(file.path, filePath);
        imagesUrls.push(`/uploads/baiviet/${fileName}`);
      }
    }

    // Tạo bài viết
    const post = new Post({
      title,
      slug: slug || title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
      content,
      thumbnail: thumbnailUrl,
      images: imagesUrls,
      category,
      status: status || "draft",
      author: author || req.user?._id,
    });

    await post.save();
    const populated = await Post.findById(post._id).populate("author category");

    res.status(201).json({ data: populated });
  } catch (err) {
    console.error("Lỗi tạo bài viết:", err);
    res.status(400).json({ message: err.message || "Lỗi server" });
  }
};

export const deleteBaivietById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Không tìm thấy bài viết" });

    // Xóa thumbnail
    if (post.thumbnail) {
      const thumbPath = path.join(__dirname, "../../public", post.thumbnail);
      if (fs.existsSync(thumbPath)) fs.unlinkSync(thumbPath);
    }

    // Xóa ảnh mô tả
    if (post.images && Array.isArray(post.images)) {
      post.images.forEach(imgUrl => {
        const imgPath = path.join(__dirname, "../../public", imgUrl);
        if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
      });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    console.error("Lỗi xóa:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getBaivietById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author category");
    if (!post) return res.status(404).json({ message: "Không tìm thấy" });
    res.status(200).json({ data: post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};