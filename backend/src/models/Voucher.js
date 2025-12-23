import mongoose from "mongoose";

const voucherSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true, // vẫn giữ unique để tránh trùng code
      trim: true,
      uppercase: true, // khuyến khích uppercase để dễ kiểm tra
    },

    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },

    discountValue: {
      type: Number,
      required: true,
    },

    usageLimit: {
      type: Number,
      default: 1, // số lần tối đa được dùng (per user hoặc total tùy loại)
    },

    usedCount: {
      type: Number,
      default: 0, // tổng số lần đã dùng (chỉ dùng cho voucher chung)
    },

    // THÊM TRƯỜNG NÀY ĐỂ PHÂN BIỆT LOẠI VOUCHER
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // null = voucher chung (public), có giá trị = voucher cá nhân
    },

    // Nếu là voucher cá nhân, theo dõi số lần user đó đã dùng
    usedByUserCount: {
      type: Number,
      default: 0,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    minOrderValue: {
      type: Number,
      default: 0,
    },

    applicableProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    applicableCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

const Voucher = mongoose.model("Voucher", voucherSchema);

export default Voucher;