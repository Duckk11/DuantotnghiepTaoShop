// models/Post.js
import mongoose from "mongoose";

const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },

    content: {
      type: String,
      required: true,
    },

    thumbnail: {
      // Ảnh đại diện bài viết
      type: String, // Lưu URL hoặc tên file
      required: false,
    },

    images: [
      {
        // Danh sách ảnh trong bài viết
        type: String, // URL hoặc tên file
      },
    ],

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: false,
    },

    status: {
      type: String,
      enum: ["published", "draft"], // đăng hoặc nháp
      default: "draft",
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true, // tự tạo createdAt + updatedAt
  }
);

export default mongoose.model("Post", PostSchema);
