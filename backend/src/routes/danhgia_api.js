import express from "express";
import {
  approveReview,
  hideReview,
  deleteReview,
  createReview,
  getProductReviews,
  getAllReviewsForAdmin
} from "../controllers/danhgiasanpham_controller.js";

const router = express.Router();

// PUBLIC: Xem đánh giá sản phẩm (khách truy cập trang chi tiết)
router.get("/product/:productId", getProductReviews);

// USER: Tạo đánh giá mới
router.post("/", createReview);

// ADMIN: Quản lý toàn bộ đánh giá
router.patch("/:id/approve", approveReview);
router.patch("/:id/hide", hideReview);
router.delete("/:id", deleteReview);

// ADMIN: Xem tất cả đánh giá
router.get("/", getAllReviewsForAdmin);

export default router;