// import mongoose from "mongoose";

// const reviewSchema = new mongoose.Schema(
//   {
//     // Người đánh giá
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },

//     // Sản phẩm được đánh giá
//     product: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Product",
//       required: true,
//     },

//     // Số sao (1 - 5)
//     rating: {
//       type: Number,
//       required: true,
//       min: 1,
//       max: 5,
//     },

//     // Nội dung đánh giá
//     comment: {
//       type: String,
//       trim: true,
//     },

//     // Ảnh đánh giá (nếu có)
//     images: [
//       {
//         type: String, // URL ảnh
//       },
//     ],

//     // Trạng thái hiển thị cho Admin quản lý
//     status: {
//       type: String,
//       enum: ["pending", "approved", "hidden"],
//       default: "pending",
//     },

//     // Admin nào duyệt
//     approvedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       default: null,
//     },
//   },
//   {
//     timestamps: true, // createdAt, updatedAt
//   }
// );

// // Mỗi user chỉ được đánh giá 1 lần / 1 sản phẩm
// reviewSchema.index({ user: 1, product: 1 }, { unique: true });

// export default mongoose.model("Review", reviewSchema);


// models/Review.js

import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
    },
    images: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ["pending", "approved", "hidden"],
      default: "pending", // hoặc "approved" nếu muốn hiện ngay
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

/* 
  TỐI ƯU HOÁN HẢO CHO "ĐÁNH GIÁ NHIỀU LẦN"
  → Bỏ unique → Thêm index cực nhanh
*/
reviewSchema.index({ product: 1, createdAt: -1 });     // Review mới nhất lên đầu
reviewSchema.index({ user: 1, createdAt: -1 });         // Lịch sử đánh giá user
reviewSchema.index({ user: 1, product: 1 });            // Tìm nhanh (không unique)

// BỎ HOÀN TOÀN DÒNG GÂY LỖI E11000:
// reviewSchema.index({ user: 1, product: 1 }, { unique: true });

export default mongoose.model("Review", reviewSchema);