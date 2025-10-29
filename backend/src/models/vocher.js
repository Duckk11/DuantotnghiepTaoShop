import mongoose from "mongoose";

const voucherSchema = new mongoose.Schema(
  {
    // Mã voucher (ví dụ: SALE10, FREESHIP, BLACKFRIDAY)
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Loại giảm giá: theo phần trăm (%) hoặc theo tiền mặt (VNĐ)
    discountType: {
      type: String,
      enum: ["percentage", "fixed"], // "percentage" = giảm %, "fixed" = giảm số tiền cố định
      required: true,
    },

    // Giá trị giảm (VD: 10 = giảm 10% hoặc 50000 = giảm 50,000 VNĐ)
    discountValue: {
      type: Number,
      required: true,
    },

    // Giới hạn số lần sử dụng
    usageLimit: {
      type: Number,
      default: 1,
    },

    // Số lần đã sử dụng
    usedCount: {
      type: Number,
      default: 0,
    },

    // Ngày bắt đầu hiệu lực
    startDate: {
      type: Date,
      required: true,
    },

    // Ngày hết hạn
    endDate: {
      type: Date,
      required: true,
    },

    // Giới hạn đơn hàng tối thiểu để áp dụng (nếu có)
    minOrderValue: {
      type: Number,
      default: 0,
    },

    // Voucher áp dụng cho toàn bộ sản phẩm hay chỉ một vài sản phẩm
    applicableProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product", // Liên kết đến bảng Product
      },
    ],

    // Voucher áp dụng cho toàn bộ danh mục (nếu có)
    applicableCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    // Voucher có đang hoạt động hay không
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
