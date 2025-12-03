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

// DELETE: /wishlist/remove/:productId
export const DELETE = async (req, res) => {
  const userId = req.user.id;           // lấy từ token
  const { productId } = req.params;     // id sản phẩm cần xóa

  try {
    const wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      return res.status(404).json({ message: "Wishlist not found" });
    }

    // Lọc để giữ lại các sản phẩm khác
    wishlist.products = wishlist.products.filter(
      (p) => p.toString() !== productId
    );

    await wishlist.save();

    res.status(200).json({
      message: "Removed product from wishlist",
      data: wishlist,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
