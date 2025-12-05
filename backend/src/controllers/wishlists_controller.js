import mongoose from "mongoose";
import Wishlist from "../models/wishlists.js";
import jwt from "jsonwebtoken";

// Middleware xác thực
export const authMiddleware = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
// Create a new wishlist
export const createWishlist = async (req, res) => {
  const { user, products } = req.body; // lấy user từ body
  try {
    const wishlist = new Wishlist({ user, products });
    await wishlist.save();
    res.status(201).json({ data: wishlist });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
// Get all wishlists for the authenticated user
export const getAllWishlists = async (req, res) => {
  try {
    // Nếu muốn lấy wishlist của tất cả user:
    const wishlists = await Wishlist.find()
      .populate("products") // lấy info đầy đủ của sản phẩm
      .populate("user", "name email"); // lấy info user nếu muốn (name, email)

    res.status(200).json({ data: wishlists });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// XÓA 1 sản phẩm khỏi wishlist theo productId (_id của Product)
export const DELETE = async (req, res) => {
  try {
    const userId = req.user.id; // từ authMiddleware (JWT)
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    // Xóa product có _id trùng với productId
    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== productId
    );

    await wishlist.save();

    // Populate lại để frontend nhận được thông tin sản phẩm đẹp
    await wishlist.populate("products");

    res.json({
      success: true,
      message: "Đã xóa khỏi danh sách yêu thích",
      data: wishlist,
    });
  } catch (error) {
    console.error("Lỗi xóa wishlist:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};