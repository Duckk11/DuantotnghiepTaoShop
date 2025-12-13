// controllers/danhgiasanpham_controller.js
import Review from "../models/danhgiasanpham.js";
import Product from "../models/product.js";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
// [PUBLIC] LẤY ĐÁNH GIÁ CỦA 1 SẢN PHẨM – HOÀN HẢO, HIỆN ĐÁNH GIÁ NGAY!

export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId || !productId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "productId không hợp lệ!",
      });
    }

    // LẤY TẤT CẢ ĐÁNH GIÁ CỦA SẢN PHẨM (không lọc status nữa)
    const reviews = await Review.find({
      product: productId,
    })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 })
      .lean();

    const safeReviews = Array.isArray(reviews) ? reviews : [];

    const total = safeReviews.length;
    const sum = safeReviews.reduce(
      (acc, r) => acc + (Number(r.rating) || 0),
      0
    );
    const avgRating = total > 0 ? (sum / total).toFixed(1) : "0.0";
res.status(200).json({
  success: true,
  count: total,
  avgRating,
  data: safeReviews,
});

  } catch (err) {
    console.error("Lỗi getProductReviews:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server: " + err.message,
    });
  }
};
// [USER] Tạo đánh giá – HOÀN HẢO, TEST POSTMAN OK!
// export const createReview = async (req, res) => {
//   try {
//     const { productId, product, rating, comment, images, userId } = req.body;
//     const finalProductId = productId || product;

//     // ✅ 1. CHECK THIẾU
//     if (!userId) {
//       return res.status(400).json({
//         success: false,
//         message: "Thiếu userId!",
//       });
//     }

//     if (!finalProductId) {
//       return res.status(400).json({
//         success: false,
//         message: "Thiếu productId!",
//       });
//     }

//     // ✅ 2. CHECK ĐỊNH DẠNG ObjectId
//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({
//         success: false,
//         message: "userId không hợp lệ!",
//       });
//     }

//     if (!mongoose.Types.ObjectId.isValid(finalProductId)) {
//       return res.status(400).json({
//         success: false,
//         message: "productId không hợp lệ!",
//       });
//     }

//     // ✅ 3. CHECK TRÙNG REVIEW
//     const existed = await Review.findOne({
//       user: userId,
//       product: finalProductId,
//     });

//     if (existed) {
//       return res.status(400).json({
//         success: false,
//         message: "Bạn đã đánh giá rồi!",
//       });
//     }

//     // ✅ 4. TẠO REVIEW
//     const review = await Review.create({
//       user: userId,
//       product: finalProductId,
//       rating: Number(rating) || 5,
//       comment: comment || "",
//       images: Array.isArray(images) ? images : [],
//     });

//     // ✅ 5. TÍNH LẠI ĐIỂM TRUNG BÌNH (FIX LỖI REDUCE)
//     const allReviews = await Review.find({ product: finalProductId });

//     const avgRating =
//       allReviews.length > 0
//         ? allReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
//           allReviews.length
//         : 0;

//     await Product.findByIdAndUpdate(finalProductId, {
//       rating: avgRating,
//       reviewCount: allReviews.length,
//     });

//     // ✅ 6. POPULATE
//     await review.populate("user", "name avatar");
//     await review.populate("product", "name thumbnail images");

//     return res.status(201).json({
//       success: true,
//       message: "Đánh giá thành công!",
//       data: review,
//     });
//   } catch (err) {
//     console.error("❌ Lỗi tạo đánh giá:", err);
//     return res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

export const createReview = async (req, res) => {
  try {
    const { productId, product, rating, comment, images, userId } = req.body;
    const finalProductId = productId || product;

    // Validate bắt buộc
    if (!userId || !finalProductId) {
      return res.status(400).json({
        success: false,
        message: "Thiếu userId hoặc productId!",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(finalProductId)) {
      return res.status(400).json({
        success: false,
        message: "ID không hợp lệ!",
      });
    }

    // TẠO ĐÁNH GIÁ MỚI – CHO PHÉP NHIỀU LẦN
    const review = await Review.create({
      user: userId,
      product: finalProductId,
      rating: Number(rating) || 5,
      comment: comment?.trim() || "",
      images: Array.isArray(images) ? images : [],
      status: "approved", // hiện ngay (hoặc "pending" nếu muốn duyệt)
    });

    // CẬP NHẬT LẠI ĐIỂM TRUNG BÌNH & SỐ LƯỢNG CHO SẢN PHẨM
    const stats = await Review.aggregate([
      { $match: { product: new mongoose.Types.ObjectId(finalProductId) } },
      {
        $group: {
          _id: null,
          avgRating: { $avg: "$rating" },
          total: { $sum: 1 },
        },
      },
    ]);

    const avgRating = stats[0]?.avgRating || 0;
    const totalReviews = stats[0]?.total || 0;

    await Product.findByIdAndUpdate(finalProductId, {
      rating: Number(avgRating.toFixed(1)),
      reviewCount: totalReviews,
    });

    // Populate thông tin
    await review.populate("user", "name avatar");
    await review.populate("product", "name slug thumbnail");

    return res.status(201).json({
      success: true,
      message: "Đánh giá thành công!",
      data: review,
    });
  } catch (err) {
    console.error("Lỗi tạo đánh giá:", err);
    // Nếu vẫn lỗi E11000 (rất hiếm) → do index cũ chưa drop
    if (err.code === 11000) {
      return res.status(500).json({
        success: false,
        message: "Lỗi hệ thống: Vui lòng thử lại sau vài giây!",
      });
    }
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// [ADMIN] Duyệt / Ẩn / Xóa – AN TOÀN
export const approveReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy" });
    res.status(200).json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const hideReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { status: "hidden" },
      { new: true }
    );
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy" });
    res.status(200).json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review)
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy" });
    res.status(200).json({ success: true, message: "Xóa thành công" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
// [ADMIN] Xem tất cả đánh giá

export const getAllReviewsForAdmin = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate({
        path: "product",
        select: "name thumbnail images",
        // Nếu product bị xóa thì vẫn trả về review nhưng product = null
      })
      .populate({
        path: "user",
        select: "name avatar",
      })
      .sort({ createdAt: -1 })
      .lean();

    const reviewsByProduct = {};
    let totalSum = 0;
    let totalCount = 0;

    reviews.forEach((r) => {
      // === PHẦN QUAN TRỌNG: Kiểm tra product có tồn tại không ===
      const product = r.product;
      const pid = product?._id?.toString(); // Dùng optional chaining

      // Nếu product bị null (đã xóa), gán vào một nhóm đặc biệt hoặc bỏ qua
      const key = pid || "deleted-product-" + r._id; // hoặc dùng r.product (ref) gốc nếu còn lưu

      if (!reviewsByProduct[key]) {
        reviewsByProduct[key] = {
          product: product || {
            _id: r.product || "deleted",
            name: product ? product.name : "Sản phẩm đã bị xóa",
            thumbnail: product?.thumbnail || "/images/deleted-product.jpg",
            images: product?.images || [],
          },
          reviews: [],
          totalReviews: 0,
          avgRating: "0.0",
        };
      }

      const reviewFormatted = {
        ...r,
        userName: r.user?.name || "Khách",
        userAvatar: r.user?.avatar
          ? `${
              process.env.BASE_URL || "http://localhost:5000"
            }/${r.user.avatar.replace(/^\/+/, "")}`
          : "https://via.placeholder.com/40",
      };

      reviewsByProduct[key].reviews.push(reviewFormatted);
      totalSum += Number(r.rating || 0);
      totalCount++;
    });

    // Tính avgRating cho từng nhóm
    Object.values(reviewsByProduct).forEach((item) => {
      const safeItemReviews = Array.isArray(item.reviews) ? item.reviews : [];

      const sum = safeItemReviews.reduce((s, r) => s + (r.rating || 0), 0);
      const count = safeItemReviews.length;

      item.totalReviews = count;
      item.avgRating = count > 0 ? (sum / count).toFixed(1) : "0.0";
    });

    res.status(200).json({
      success: true,
      data: Object.values(reviewsByProduct).sort((a, b) => {
        // Sắp xếp theo số lượng review giảm dần (tùy ý)
        return b.totalReviews - a.totalReviews;
      }),
    });
  } catch (err) {
    console.error("Error in getAllReviewsForAdmin:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server",
    });
  }
};
