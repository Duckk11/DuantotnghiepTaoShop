// // src/models/admindonhang.js
// import mongoose from "mongoose";

// const chiTietSanPhamSchema = new mongoose.Schema({
//   product: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Product",
//     required: true,
//   },
//   variant: { type: mongoose.Schema.Types.ObjectId, required: true }, // có thể là variant hoặc product._id
//   tenSanPham: { type: String, required: true },
//   thuocTinh: { mauSac: String, kichThuoc: String },
//   hinhAnh: { type: String, required: false },
//   giaGoc: { type: Number, required: true },
//   giaKhuyenMai: { type: Number, default: 0 },
//   giaBan: { type: Number, required: true },
//   soLuong: { type: Number, required: true, min: 1 },
//   thanhTien: { type: Number, required: true },
// });

// const donHangSchema = new mongoose.Schema(
//   {
//     maDonHang: { type: String, unique: true },
//     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     items: [chiTietSanPhamSchema],
//     tongSoLuong: { type: Number, required: true },
//     tongTien: { type: Number, required: true },
//     phuongThucThanhToan: {
//       type: String,
//       enum: ["chuyen-khoan", "tien-mat", "momo", "zalopay", "cod"],
//       default: "chuyen-khoan",
//     },
//     // Thêm vào donHangSchema
//     trangThaiThanhToan: {
//       type: String,
//       enum: [
//         "chua-thanh-toan", // mặc định khi tạo đơn
//         "da-thanh-toan", // thành công (Momo, ZaloPay, chuyển khoản xác nhận, COD khi giao xong...)
//         "thanh-toan-that-bai", // thất bại
//         // "da-hoan-tien", // refund
//       ],
//       default: "chua-thanh-toan",
//     },

//     anhChungTu: [String],
//     ghiChu: String,
//     trangThai: {
//       type: String,
//       enum: [
//         "cho-xac-nhan",
//         "da-xac-nhan",
//         "dang-chuan-bi",
//         "dang-giao",
//         "hoan-thanh",
//         "da-huy",
//         // "tra-hang",
//       ],
//       default: "cho-xac-nhan",
//     },
//     diaChiGiaoHang: {
//       hoTen: String,
//       soDienThoai: String,
//       diaChiChiTiet: String,
//       phuongXa: String,
//       quanHuyen: String,
//       tinhThanh: String,
//     },
//     voucher: String,
//   },
//   { timestamps: true }
// );

// // TỰ ĐỘNG TẠO MÃ ĐƠN HÀNG – CHỈ CẦN CÁI NÀY THÔI!
// donHangSchema.pre("save", async function (next) {
//   if (!this.maDonHang) {
//     const count = await this.constructor.countDocuments({});
//     this.maDonHang = `DH${String(count + 1).padStart(6, "0")}`;
//   }
//   next();
// });

// export default mongoose.model("DonHang", donHangSchema);


import mongoose from "mongoose";

/* ================== CHI TIẾT SẢN PHẨM ================== */
const chiTietSanPhamSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    // có thể là variant hoặc product._id
    variant: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    tenSanPham: {
      type: String,
      required: true,
    },

    thuocTinh: {
      mauSac: String,
      kichThuoc: String,
    },

    hinhAnh: {
      type: String,
    },

    giaGoc: {
      type: Number,
      required: true,
    },

    giaKhuyenMai: {
      type: Number,
      default: 0,
    },

    // giá bán tại thời điểm mua
    giaBan: {
      type: Number,
      required: true,
    },

    soLuong: {
      type: Number,
      required: true,
      min: 1,
    },

    thanhTien: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

/* ================== ĐƠN HÀNG ================== */
const donHangSchema = new mongoose.Schema(
  {
    /* ---------- THÔNG TIN CƠ BẢN ---------- */
    maDonHang: {
      type: String,
      unique: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [chiTietSanPhamSchema],

    tongSoLuong: {
      type: Number,
      required: true,
    },

    tongTien: {
      type: Number,
      required: true,
    },

    /* ---------- THANH TOÁN ---------- */
    phuongThucThanhToan: {
      type: String,
      enum: [
        "chuyen-khoan",
        "tien-mat",
        "momo",
        "zalopay",
        "paypal",
        "cod",
        "vnpay"
      ],
      default: "chuyen-khoan",
    },

    // trạng thái thanh toán
    trangThaiThanhToan: {
      type: String,
      enum: [
        "chua-thanh-toan",
        "da-thanh-toan",
        "thanh-toan-that-bai",
      ],
      default: "chua-thanh-toan",
    },

    // cổng thanh toán online
    congThanhToan: {
      type: String,
      enum: ["momo", "zalopay", "paypal", "vnpay"],
    },

    // mã giao dịch / orderId trả về từ cổng thanh toán
    maGiaoDichThanhToan: {
      type: String,
    },

    // thời điểm thanh toán thành công
    thoiDiemThanhToan: {
      type: Date,
    },

    /* ---------- XỬ LÝ ĐƠN HÀNG ---------- */
    trangThai: {
      type: String,
      enum: [
        "cho-xac-nhan",
        "da-xac-nhan",
        "dang-chuan-bi",
        "dang-giao",
        "hoan-thanh",
        "da-huy",
        "cho-thanh-toan-online"
      ],
      default: "cho-xac-nhan",
    },

    /* ---------- GIAO HÀNG ---------- */
    diaChiGiaoHang: {
      hoTen: String,
      soDienThoai: String,
      diaChiChiTiet: String,
      phuongXa: String,
      quanHuyen: String,
      tinhThanh: String,
    },

    /* ---------- KHÁC ---------- */
    anhChungTu: [String],
    ghiChu: String,
    voucher: String,
  },
  { timestamps: true }
);

/* ================== TỰ ĐỘNG TẠO MÃ ĐƠN HÀNG ================== */
donHangSchema.pre("save", async function (next) {
  if (!this.maDonHang) {
    const count = await this.constructor.countDocuments({});
    this.maDonHang = `DH${String(count + 1).padStart(6, "0")}`;
  }
  next();
});

/* ================== EXPORT MODEL ================== */
export default mongoose.model("DonHang", donHangSchema);
