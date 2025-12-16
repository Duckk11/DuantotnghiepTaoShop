

// // controllers/admindonhang_controller.js
// import mongoose from "mongoose";
// import DonHang from "../models/admindonhang.js";
// import Product from "../models/product.js";
// import User from "../models/users.js";
// import { VNPay } from "vnpay";

// // Hàm lấy giá từ variant hoặc product
// const getPriceFromProductOrVariant = (variant, product) => {
//   const giaGocVariant = Number(variant?.giaGoc || variant?.price || 0);
//   const discountVariant = Number(
//     variant?.giaKhuyenMai || variant?.discountPercent || variant?.discount || 0
//   );

//   if (giaGocVariant > 0) {
//     const giaBan =
//       discountVariant > 0
//         ? Math.round(giaGocVariant * (1 - discountVariant / 100))
//         : giaGocVariant;
//     return {
//       giaGoc: giaGocVariant,
//       giaKhuyenMai: discountVariant,
//       giaBan,
//       source: "variant",
//     };
//   }

//   const giaGocProduct = Number(product.giaGoc || product.price || 0);
//   const discountProduct = Number(
//     product.giaKhuyenMai || product.discountPercent || 0
//   );
//   const giaBan =
//     discountProduct > 0
//       ? Math.round(giaGocProduct * (1 - discountProduct / 100))
//       : giaGocProduct;

//   return {
//     giaGoc: giaGocProduct,
//     giaKhuyenMai: discountProduct,
//     giaBan,
//     source: "product",
//   };
// };
// const frontendReturnUrl = "https://sandbox.vnpayment.vn/return";

// // ==================== CẤU HÌNH VNPAY ====================



// const vnpay = new VNPay({
//   tmnCode: "D915BB2Y", // Chính xác từ email VNPAY gửi bạn
//   secureSecret: "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE", // Chính xác từ email
//   vnpayHost: "https://sandbox.vnpayment.vn",
//   testMode: true, // Tự động dùng môi trường sandbox
// });

// // Debug để chắc chắn
// console.log("VNPAY HARDCODED - READY TO TEST!");
// console.log("tmnCode: D915BB2Y");
// console.log("secret length:", "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE".length);

// // ==================== 1. TẠO ĐƠN HÀNG (COD HOẶC VNPAY) ====================
// export const taoDonHang = async (req, res) => {
//   try {
//     if (!req.user?._id) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Vui lòng đăng nhập!" });
//     }

//     const user = await User.findById(req.user._id)
//       .select("name email phoneNumber")
//       .lean();
//     if (!user)
//       return res
//         .status(401)
//         .json({ success: false, message: "Tài khoản không tồn tại!" });

//     let itemsRaw =
//       typeof req.body.items === "string"
//         ? JSON.parse(req.body.items)
//         : req.body.items;
//     if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Giỏ hàng trống!" });
//     }

//     const phuongThuc = req.body.phuongThucThanhToan || "cod";
//     if (!["cod", "vnpay"].includes(phuongThuc)) {
//       return res
//         .status(400)
//         .json({
//           success: false,
//           message:
//             "Phương thức thanh toán không được hỗ trợ! Hiện chỉ hỗ trợ COD và VNPAY.",
//         });
//     }

//     const items = [];
//     let tongTien = 0;
//     let tongSoLuong = 0;

//     for (let item of itemsRaw) {
//       const rawId = item.product?.toString().trim();
//       const soLuong = Number(item.soLuong) || 1;

//       if (!rawId || !mongoose.Types.ObjectId.isValid(rawId)) {
//         return res
//           .status(400)
//           .json({ success: false, message: "ID sản phẩm không hợp lệ!" });
//       }

//       const productId = new mongoose.Types.ObjectId(rawId);
//       const product = await Product.findById(productId).lean();
//       if (!product)
//         return res
//           .status(400)
//           .json({
//             success: false,
//             message: `Không tìm thấy sản phẩm ID: ${rawId}`,
//           });

//       let selectedVariant = null;
//       if (item.variant && mongoose.Types.ObjectId.isValid(item.variant)) {
//         const variantId = new mongoose.Types.ObjectId(item.variant);
//         selectedVariant = product.variants?.find(
//           (v) => v._id.toString() === variantId.toString()
//         );
//       } else if (product.variants?.length > 0) {
//         selectedVariant =
//           product.variants.find((v) => (v.tonKho || 0) > 0) ||
//           product.variants[0];
//       }

//       const priceInfo = getPriceFromProductOrVariant(selectedVariant, product);
//       const giaBanHienTai = priceInfo.giaBan;

//       const hinhAnh = (() => {
//         const arr = selectedVariant?.hinhAnh || product.hinhAnh || [];
//         return Array.isArray(arr)
//           ? arr[0]
//           : typeof arr === "string"
//           ? arr
//           : "/images/no-image.jpg";
//       })();

//       const variantId = selectedVariant?._id
//         ? new mongoose.Types.ObjectId(selectedVariant._id)
//         : productId;
//       const thanhTien = giaBanHienTai * soLuong;

//       items.push({
//         product: productId,
//         variant: variantId,
//         tenSanPham: product.tenSanPham || product.name || "Sản phẩm",
//         hinhAnh,
//         thuocTinh: {
//           mauSac: selectedVariant?.mauSac || null,
//           kichThuoc: selectedVariant?.kichThuoc || null,
//         },
//         giaGoc: priceInfo.giaGoc,
//         giaKhuyenMai: priceInfo.giaKhuyenMai,
//         giaBan: giaBanHienTai,
//         soLuong,
//         thanhTien,
//       });

//       tongSoLuong += soLuong;
//       tongTien += thanhTien;
//     }

//     // Voucher mẫu
//     if (req.body.voucher === "SALE10") {
//       tongTien = Math.round(tongTien * 0.9);
//     }

//     const trangThai =
//       phuongThuc === "vnpay" ? "cho-thanh-toan-online" : "cho-xac-nhan";

//     const donHang = new DonHang({
//       user: req.user._id,
//       items,
//       tongSoLuong,
//       tongTien,
//       phuongThucThanhToan: phuongThuc,
//       ghiChu: req.body.ghiChu || null,
//       diaChiGiaoHang:
//         typeof req.body.diaChiGiaoHang === "string"
//           ? JSON.parse(req.body.diaChiGiaoHang)
//           : req.body.diaChiGiaoHang || {},
//       voucher: req.body.voucher || null,
//       trangThai,
//       trangThaiThanhToan: "chua-thanh-toan",
//       congThanhToan: phuongThuc === "vnpay" ? "vnpay" : null,
//     });

//     await donHang.save();

//     const populated = await DonHang.findById(donHang._id)
//       .populate("user", "name email phoneNumber avatar")
//       .lean();

//     res.status(201).json({
//       success: true,
//       message:
//         phuongThuc === "cod"
//           ? "Đặt hàng COD thành công!"
//           : "Tạo đơn hàng thành công!",
//       data: populated,
//       requiresOnlinePayment: phuongThuc === "vnpay",
//       orderId: donHang._id.toString(),
//       maDonHang: donHang.maDonHang,
//     });
//   } catch (error) {
//     console.error("LỖI TẠO ĐƠN HÀNG:", error);
//     res
//       .status(500)
//       .json({ success: false, message: "Lỗi server: " + error.message });
//   }
// };
// // ==================== 2. KHỞI TẠO THANH TOÁN ONLINE VNPAY ====================

// export const khoiTaoThanhToanOnline = async (req, res) => {
//   try {
//     const { orderId } = req.body;

//     if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Order ID không hợp lệ" });
//     }

//     const donHang = await DonHang.findById(orderId);
//     if (!donHang) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Không tìm thấy đơn hàng" });
//     }

//     if (donHang.user.toString() !== req.user._id.toString()) {
//       return res
//         .status(403)
//         .json({
//           success: false,
//           message: "Không có quyền truy cập đơn hàng này",
//         });
//     }

//     if (donHang.phuongThucThanhToan !== "vnpay") {
//       return res
//         .status(400)
//         .json({ success: false, message: "Đơn hàng không dùng VNPAY" });
//     }

//     if (donHang.trangThaiThanhToan === "da-thanh-toan") {
//       return res.json({
//         success: true,
//         message: "Đơn hàng đã được thanh toán",
//         alreadyPaid: true,
//       });
//     }

//     if (donHang.trangThai !== "cho-thanh-toan-online") {
//       return res
//         .status(400)
//         .json({
//           success: false,
//           message: "Đơn hàng không ở trạng thái chờ thanh toán",
//         });
//     }

//     /* ==================== DEBUG CONFIG ==================== */
//     console.log("\n========== VNPAY CONFIG ==========");
//     console.log("VNP_URL:", process.env.VNP_URL);
//     console.log("VNP_TMNCODE:", process.env.VNP_TMNCODE);
//     console.log(
//       "VNP_HASHSECRET:",
//       process.env.VNP_HASHSECRET ? "ĐÃ CÓ" : "❌ CHƯA CÓ"
//     );
//     console.log("FRONTEND_URL:", process.env.FRONTEND_URL);
//     console.log("=================================\n");

//     /* ==================== DEBUG SỐ TIỀN ==================== */
//     const amount = Number(donHang.tongTien);
//     // const amountForVNPay = Math.round(amount) * 100;

//   const amountForVNPay = Math.round(amount) ;

//     console.log("========== DEBUG AMOUNT ==========");
//     console.log("Tổng tiền (VND):", amount);
//     console.log("Is number:", typeof amount);
//     console.log(">= 5000:", amount >= 5000);
//     console.log("VNPay amount (x100):", amountForVNPay);
//     console.log(">= 500000:", amountForVNPay >= 500000);
//     console.log("=================================\n");

//     if (amount < 5000) {
//       return res.status(400).json({
//         success: false,
//         message: "Giá trị đơn hàng phải >= 5.000 VNĐ",
//       });
//     }

//     /* ==================== RETURN URL ==================== */
//     const frontendReturnUrl =`http://localhost:5173/don-hang/${orderId}/ket-qua`;
//     console.log("Return URL:", frontendReturnUrl);

//     /* ==================== IP ==================== */
//     const clientIp =
//       req.headers["x-forwarded-for"]?.split(",")[0] ||
//       req.socket?.remoteAddress ||
//       "127.0.0.1";

//     console.log("Client IP:", clientIp);

//     /* ==================== BUILD PAYMENT URL ==================== */
//     const paymentParams = {
//       // vnp_Amount: amountForVNPay,
//       vnp_Amount: Math.round(amount),
//       vnp_TxnRef: orderId.toString(),
//       vnp_OrderInfo: `Thanh toán đơn hàng ${donHang.maDonHang || orderId}`,
//       vnp_OrderType: "250000",
//       vnp_ReturnUrl: frontendReturnUrl,
//       vnp_IpAddr: clientIp,
//       vnp_Locale: "vn",
//     };

//     console.log("\n========== PARAM GỬI VNPAY ==========");
//     Object.entries(paymentParams).forEach(([k, v]) => {
//       console.log(`${k}:`, v);
//     });
//     console.log("===================================\n");

//     const paymentUrl = vnpay.buildPaymentUrl(paymentParams);

//     console.log("========== PAYMENT URL ==========");
//     console.log(paymentUrl);
//     console.log("=================================\n");

//     res.json({
//       success: true,
//       paymentUrl,
//       orderId,
//       maDonHang: donHang.maDonHang,
//     });
//   } catch (error) {
//     console.error("❌ LỖI KHỞI TẠO THANH TOÁN VNPAY:", error);
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// // ==================== 3. WEBHOOK VNPAY ====================
// export const webhookThanhToan = async (req, res) => {
//   try {
//     const data = { ...req.body, ...req.query };

//     if (data.vnp_TxnRef) {
//       // Log toàn bộ dữ liệu nhận từ VNPay
//       console.log("\n=== VNPAY WEBHOOK NHẬN VỀ ===");
//       console.log("TxnRef (Order ID):", data.vnp_TxnRef);
//       console.log("Số tiền VNPay trả về (x100):", data.vnp_Amount);
//       console.log("Mã giao dịch:", data.vnp_TransactionNo);
//       console.log("Ngân hàng:", data.vnp_BankCode);
//       console.log("Thời gian thanh toán:", data.vnp_PayDate);
//       console.log("Mã phản hồi:", data.vnp_ResponseCode);
//       console.log("===================================\n");

//       const verify = vnpay.verifyIpnCall(data);

//       console.log("Checksum hợp lệ:", verify.isVerified);
//       console.log("Thanh toán thành công theo VNPay:", verify.isSuccess);

//       if (!verify.isVerified) {
//         console.warn("CHECKSUM KHÔNG HỢP LỆ - CÓ THỂ BỊ TẤN CÔNG!");
//         return res.status(400).json({ message: "Checksum failed" });
//       }

//       // Kiểm tra số tiền có khớp không
//       const orderId = data.vnp_TxnRef;
//       const donHang = await DonHang.findById(orderId);

//       if (donHang) {
//         const expectedAmount = donHang.tongTien * 100;
//         const receivedAmount = Number(data.vnp_Amount);

//         console.log("=== SO SÁNH SỐ TIỀN ===");
//         console.log("Số tiền đơn hàng mong đợi (x100):", expectedAmount);
//         console.log("Số tiền VNPay gửi về:", receivedAmount);
//         console.log(
//           "Khớp số tiền:",
//           expectedAmount === receivedAmount ? "YES" : "NO"
//         );

//         if (expectedAmount !== receivedAmount) {
//           console.error("CẢNH BÁO: SỐ TIỀN KHÔNG KHỚP! Từ chối xử lý.");
//           // Có thể return lỗi ở đây nếu muốn nghiêm ngặt
//           // return res.json({ RspCode: "04", Message: "Invalid amount" });
//         }
//         console.log("============================\n");
//       }

//       if (verify.isSuccess) {
//         await DonHang.findByIdAndUpdate(data.vnp_TxnRef, {
//           trangThaiThanhToan: "da-thanh-toan",
//           maGiaoDichThanhToan: data.vnp_TransactionNo,
//           thoiDiemThanhToan: new Date(),
//           trangThai: "da-xac-nhan",
//         });
//         console.log(
//           `[VNPAY] Thanh toán thành công đơn hàng: ${data.vnp_TxnRef} | GD: ${data.vnp_TransactionNo}`
//         );
//       } else {
//         console.log(
//           `[VNPAY] Thanh toán thất bại - Mã lỗi: ${data.vnp_ResponseCode}`
//         );
//       }

//       return res.json({ RspCode: "00", Message: "Confirm Success" });
//     }

//     res.status(400).json({ message: "Không phải webhook VNPAY" });
//   } catch (error) {
//     console.error("WEBHOOK LỖI:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ==================== CÁC API KHÁC (ADMIN & USER) ====================
// export const capNhatTrangThai = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { trangThai, trangThaiThanhToan } = req.body;

//     const validTrangThai = [
//       "cho-xac-nhan",
//       "da-xac-nhan",
//       "dang-chuan-bi",
//       "dang-giao",
//       "hoan-thanh",
//       "da-huy",
//       "cho-thanh-toan-online",
//     ];
//     const validThanhToan = [
//       "chua-thanh-toan",
//       "da-thanh-toan",
//       "thanh-toan-that-bai",
//     ];

//     const update = {};
//     if (trangThai && validTrangThai.includes(trangThai))
//       update.trangThai = trangThai;
//     if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
//       update.trangThaiThanhToan = trangThaiThanhToan;
//       if (trangThaiThanhToan === "da-thanh-toan") {
//         update.thoiDiemThanhToan = new Date();
//       }
//     }

//     if (Object.keys(update).length === 0) {
//       return res
//         .status(400)
//         .json({
//           success: false,
//           message: "Không có dữ liệu hợp lệ để cập nhật",
//         });
//     }

//     const donHang = await DonHang.findByIdAndUpdate(id, update, {
//       new: true,
//     }).populate("user", "name email phoneNumber");

//     if (!donHang)
//       return res
//         .status(404)
//         .json({ success: false, message: "Không tìm thấy đơn hàng" });

//     res.json({ success: true, message: "Cập nhật thành công", data: donHang });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const getAllDonHang = async (req, res) => {
//   try {
//     const { trangThai, trangThaiThanhToan, page = 1, limit = 12 } = req.query;
//     const query = {};
//     if (trangThai) query.trangThai = trangThai;
//     if (trangThaiThanhToan) query.trangThaiThanhToan = trangThaiThanhToan;

//     const donHangs = await DonHang.find(query)
//       .populate("user", "name email phoneNumber")
//       .sort({ createdAt: -1 })
//       .limit(limit * 1)
//       .skip((page - 1) * limit)
//       .lean();

//     const total = await DonHang.countDocuments(query);

//     res.json({
//       success: true,
//       data: donHangs,
//       pagination: {
//         total,
//         page: +page,
//         pages: Math.ceil(total / limit),
//         limit: +limit,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const getDonHangCuaToi = async (req, res) => {
//   try {
//     const donHangs = await DonHang.find({ user: req.user._id })
//       .sort({ createdAt: -1 })
//       .populate("user", "name phoneNumber")
//       .lean();
//     res.json({ success: true, data: donHangs });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// export const xoaDonHang = async (req, res) => {
//   try {
//     const donHang = await DonHang.findById(req.params.id);
//     if (!donHang)
//       return res
//         .status(404)
//         .json({ success: false, message: "Không tìm thấy đơn hàng" });

//     await DonHang.findByIdAndDelete(req.params.id);
//     res.status(204).send();
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };



// controllers/admindonhang_controller.js
import mongoose from "mongoose";
import DonHang from "../models/admindonhang.js";
import Product from "../models/product.js";
import User from "../models/users.js";
import { VNPay } from "vnpay";

// Hàm lấy giá từ variant hoặc product
const getPriceFromProductOrVariant = (variant, product) => {
  const giaGocVariant = Number(variant?.giaGoc || variant?.price || 0);
  const discountVariant = Number(
    variant?.giaKhuyenMai || variant?.discountPercent || variant?.discount || 0
  );

  if (giaGocVariant > 0) {
    const giaBan =
      discountVariant > 0
        ? Math.round(giaGocVariant * (1 - discountVariant / 100))
        : giaGocVariant;
    return {
      giaGoc: giaGocVariant,
      giaKhuyenMai: discountVariant,
      giaBan,
      source: "variant",
    };
  }

  const giaGocProduct = Number(product.giaGoc || product.price || 0);
  const discountProduct = Number(
    product.giaKhuyenMai || product.discountPercent || 0
  );
  const giaBan =
    discountProduct > 0
      ? Math.round(giaGocProduct * (1 - discountProduct / 100))
      : giaGocProduct;

  return {
    giaGoc: giaGocProduct,
    giaKhuyenMai: discountProduct,
    giaBan,
    source: "product",
  };
};

// ==================== CẤU HÌNH VNPAY (HARDCODE ĐỂ TEST) ====================
const vnpay = new VNPay({
  tmnCode: "D915BB2Y",
  secureSecret: "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE",
  vnpayHost: "https://sandbox.vnpayment.vn",
  testMode: true,
});

console.log("=== VNPAY ĐÃ KHỞI TẠO THÀNH CÔNG (HARDCODE TEST) ===");
console.log("tmnCode: D915BB2Y");
console.log("secret length:", "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE".length);
console.log("====================================================\n");

// ==================== 1. TẠO ĐƠN HÀNG (COD HOẶC VNPAY) ====================
export const taoDonHang = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({ success: false, message: "Vui lòng đăng nhập!" });
    }

    const user = await User.findById(req.user._id).select("name email phoneNumber").lean();
    if (!user) {
      return res.status(401).json({ success: false, message: "Tài khoản không tồn tại!" });
    }

    let itemsRaw = typeof req.body.items === "string" ? JSON.parse(req.body.items) : req.body.items;
    if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
      return res.status(400).json({ success: false, message: "Giỏ hàng trống!" });
    }

    const phuongThuc = req.body.phuongThucThanhToan || "cod";
    if (!["cod", "vnpay"].includes(phuongThuc)) {
      return res.status(400).json({
        success: false,
        message: "Phương thức thanh toán không được hỗ trợ! Hiện chỉ hỗ trợ COD và VNPAY.",
      });
    }

    const items = [];
    let tongTien = 0;
    let tongSoLuong = 0;

    for (let item of itemsRaw) {
      const rawId = item.product?.toString().trim();
      const soLuong = Number(item.soLuong) || 1;

      if (!rawId || !mongoose.Types.ObjectId.isValid(rawId)) {
        return res.status(400).json({ success: false, message: "ID sản phẩm không hợp lệ!" });
      }

      const productId = new mongoose.Types.ObjectId(rawId);
      const product = await Product.findById(productId).lean();
      if (!product) {
        return res.status(400).json({ success: false, message: `Không tìm thấy sản phẩm ID: ${rawId}` });
      }

      let selectedVariant = null;
      if (item.variant && mongoose.Types.ObjectId.isValid(item.variant)) {
        const variantId = new mongoose.Types.ObjectId(item.variant);
        selectedVariant = product.variants?.find((v) => v._id.toString() === variantId.toString());
      } else if (product.variants?.length > 0) {
        selectedVariant = product.variants.find((v) => (v.tonKho || 0) > 0) || product.variants[0];
      }

      const priceInfo = getPriceFromProductOrVariant(selectedVariant, product);
      const giaBanHienTai = priceInfo.giaBan;

      const hinhAnh = (() => {
        const arr = selectedVariant?.hinhAnh || product.hinhAnh || [];
        return Array.isArray(arr) ? arr[0] : typeof arr === "string" ? arr : "/images/no-image.jpg";
      })();

      const variantId = selectedVariant?._id ? new mongoose.Types.ObjectId(selectedVariant._id) : productId;
      const thanhTien = giaBanHienTai * soLuong;

      items.push({
        product: productId,
        variant: variantId,
        tenSanPham: product.tenSanPham || product.name || "Sản phẩm",
        hinhAnh,
        thuocTinh: {
          mauSac: selectedVariant?.mauSac || null,
          kichThuoc: selectedVariant?.kichThuoc || null,
        },
        giaGoc: priceInfo.giaGoc,
        giaKhuyenMai: priceInfo.giaKhuyenMai,
        giaBan: giaBanHienTai,
        soLuong,
        thanhTien,
      });

      tongSoLuong += soLuong;
      tongTien += thanhTien;
    }

    if (req.body.voucher === "SALE10") {
      tongTien = Math.round(tongTien * 0.9);
    }

    const trangThai = phuongThuc === "vnpay" ? "cho-thanh-toan-online" : "cho-xac-nhan";

    const donHang = new DonHang({
      user: req.user._id,
      items,
      tongSoLuong,
      tongTien,
      phuongThucThanhToan: phuongThuc,
      ghiChu: req.body.ghiChu || null,
      diaChiGiaoHang:
        typeof req.body.diaChiGiaoHang === "string"
          ? JSON.parse(req.body.diaChiGiaoHang)
          : req.body.diaChiGiaoHang || {},
      voucher: req.body.voucher || null,
      trangThai,
      trangThaiThanhToan: "chua-thanh-toan",
      congThanhToan: phuongThuc === "vnpay" ? "vnpay" : null,
    });

    await donHang.save();

    const populated = await DonHang.findById(donHang._id)
      .populate("user", "name email phoneNumber avatar")
      .lean();

    console.log(`\n=== ĐƠN HÀNG ĐÃ TẠO THÀNH CÔNG ===`);
    console.log(`Phương thức: ${phuongThuc.toUpperCase()}`);
    console.log(`Order ID: ${donHang._id}`);
    console.log(`Tổng tiền: ${tongTien} VND`);
    console.log(`=================================\n`);

    res.status(201).json({
      success: true,
      message: phuongThuc === "cod" ? "Đặt hàng COD thành công!" : "Tạo đơn hàng thành công! (Chờ thanh toán VNPAY)",
      data: populated,
      requiresOnlinePayment: phuongThuc === "vnpay",
      orderId: donHang._id.toString(),
      maDonHang: donHang.maDonHang,
    });
  } catch (error) {
    console.error("LỖI TẠO ĐƠN HÀNG:", error);
    res.status(500).json({ success: false, message: "Lỗi server: " + error.message });
  }
};

// ==================== 2. KHỞI TẠO THANH TOÁN VNPAY ====================
export const khoiTaoThanhToanOnline = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({ success: false, message: "Order ID không hợp lệ" });
    }

    const donHang = await DonHang.findById(orderId);
    if (!donHang) {
      return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });
    }

    if (donHang.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Không có quyền truy cập đơn hàng này" });
    }

    if (donHang.phuongThucThanhToan !== "vnpay") {
      return res.status(400).json({ success: false, message: "Đơn hàng không dùng VNPAY" });
    }

    if (donHang.trangThaiThanhToan === "da-thanh-toan") {
      return res.json({ success: true, message: "Đơn hàng đã được thanh toán", alreadyPaid: true });
    }

    if (donHang.trangThai !== "cho-thanh-toan-online") {
      return res.status(400).json({ success: false, message: "Đơn hàng không ở trạng thái chờ thanh toán" });
    }

    const amount = Number(donHang.tongTien);
    const vnpAmount = Math.round(amount); // Thư viện tự nhân x100

    console.log("\n========== KHỞI TẠO THANH TOÁN VNPAY ==========");
    console.log("Order ID:", orderId);
    console.log("Tổng tiền (VND):", amount);
    console.log("Số tiền gửi VNPAY (thư viện tự x100):", vnpAmount);
    console.log("================================================\n");

    if (amount < 5000) {
      return res.status(400).json({ success: false, message: "Giá trị đơn hàng phải >= 5.000 VNĐ" });
    }

    // Return URL về frontend local (test trên cùng máy)
    const frontendReturnUrl = `http://localhost:5173/don-hang/${orderId}/ket-qua`;
    console.log("Return URL sẽ redirect về:", frontendReturnUrl);

    const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket?.remoteAddress || "127.0.0.1";

    const paymentParams = {
      vnp_Amount: vnpAmount,
      vnp_TxnRef: orderId.toString(),
      vnp_OrderInfo: `Thanh toan don hang ${donHang.maDonHang || orderId}`,
      vnp_OrderType: "250000",
      vnp_ReturnUrl: frontendReturnUrl,
      vnp_IpAddr: clientIp,
      vnp_Locale: "vn",
    };

    console.log("\n========== PARAMS GỬI ĐI VNPAY ==========");
    Object.entries(paymentParams).forEach(([k, v]) => console.log(`${k}: ${v}`));
    console.log("==========================================\n");

    const paymentUrl = vnpay.buildPaymentUrl(paymentParams);

    console.log("========== PAYMENT URL ĐÃ TẠO (DÁN VÀO BROWSER ĐỂ TEST) ==========");
    console.log(paymentUrl);
    console.log("====================================================================\n");

    res.json({
      success: true,
      paymentUrl,
      orderId,
      maDonHang: donHang.maDonHang,
    });
  } catch (error) {
    console.error("LỖI KHỞI TẠO THANH TOÁN VNPAY:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// ==================== 3. WEBHOOK VNPAY ====================
export const webhookThanhToan = async (req, res) => {
  try {
    const data = { ...req.body, ...req.query };

    if (!data.vnp_TxnRef) {
      return res.status(400).json({ message: "Không phải webhook VNPAY" });
    }

    console.log("\n=== WEBHOOK VNPAY NHẬN VỀ ===");
    console.log("Order ID:", data.vnp_TxnRef);
    console.log("Số tiền nhận (x100):", data.vnp_Amount);
    console.log("Mã GD:", data.vnp_TransactionNo);
    console.log("Mã phản hồi:", data.vnp_ResponseCode);
    console.log("Ngân hàng:", data.vnp_BankCode);
    console.log("==============================\n");

    const verify = vnpay.verifyIpnCall(data);

    console.log("Checksum hợp lệ:", verify.isVerified);
    console.log("Thanh toán thành công:", verify.isSuccess);

    if (!verify.isVerified) {
      console.warn("CHECKSUM KHÔNG HỢP LỆ - CÓ THỂ BỊ TẤN CÔNG!");
      return res.status(400).json({ message: "Checksum failed" });
    }

    const donHang = await DonHang.findById(data.vnp_TxnRef);
    if (donHang) {
      const expected = donHang.tongTien * 100;
      const received = Number(data.vnp_Amount);
      console.log(`So sánh tiền: Mong đợi ${expected} | Nhận ${received} → ${expected === received ? "KHỚP" : "KHÔNG KHỚP"}`);
    }

    if (verify.isSuccess) {
      await DonHang.findByIdAndUpdate(data.vnp_TxnRef, {
        trangThaiThanhToan: "da-thanh-toan",
        maGiaoDichThanhToan: data.vnp_TransactionNo,
        thoiDiemThanhToan: new Date(),
        trangThai: "da-xac-nhan",
      });
      console.log(`✅ [VNPAY] THANH TOÁN THÀNH CÔNG - Order: ${data.vnp_TxnRef}`);
    } else {
      console.log(`❌ [VNPAY] THANH TOÁN THẤT BẠI - Mã lỗi: ${data.vnp_ResponseCode}`);
    }

    res.json({ RspCode: "00", Message: "Confirm Success" });
  } catch (error) {
    console.error("WEBHOOK LỖI:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ==================== CÁC API KHÁC (GIỮ NGUYÊN) ====================
export const capNhatTrangThai = async (req, res) => {
  try {
    const { id } = req.params;
    const { trangThai, trangThaiThanhToan } = req.body;

    const validTrangThai = ["cho-xac-nhan","da-xac-nhan","dang-chuan-bi","dang-giao","hoan-thanh","da-huy","cho-thanh-toan-online"];
    const validThanhToan = ["chua-thanh-toan","da-thanh-toan","thanh-toan-that-bai"];

    const update = {};
    if (trangThai && validTrangThai.includes(trangThai)) update.trangThai = trangThai;
    if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
      update.trangThaiThanhToan = trangThaiThanhToan;
      if (trangThaiThanhToan === "da-thanh-toan") update.thoiDiemThanhToan = new Date();
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ success: false, message: "Không có dữ liệu hợp lệ để cập nhật" });
    }

    const donHang = await DonHang.findByIdAndUpdate(id, update, { new: true }).populate("user", "name email phoneNumber");
    if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

    res.json({ success: true, message: "Cập nhật thành công", data: donHang });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllDonHang = async (req, res) => {
  try {
    const { trangThai, trangThaiThanhToan, page = 1, limit = 12 } = req.query;
    const query = {};
    if (trangThai) query.trangThai = trangThai;
    if (trangThaiThanhToan) query.trangThaiThanhToan = trangThaiThanhToan;

    const donHangs = await DonHang.find(query)
      .populate("user", "name email phoneNumber")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await DonHang.countDocuments(query);

    res.json({
      success: true,
      data: donHangs,
      pagination: { total, page: +page, pages: Math.ceil(total / limit), limit: +limit },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getDonHangCuaToi = async (req, res) => {
  try {
    const donHangs = await DonHang.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate("user", "name phoneNumber")
      .lean();
    res.json({ success: true, data: donHangs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const xoaDonHang = async (req, res) => {
  try {
    const donHang = await DonHang.findById(req.params.id);
    if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

    await DonHang.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};