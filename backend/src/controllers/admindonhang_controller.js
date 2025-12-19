
// // controllers/admindonhang_controller.js
// import mongoose from "mongoose";
// import DonHang from "../models/admindonhang.js";
// import Product from "../models/product.js";
// import User from "../models/users.js";
// import { VNPay } from "vnpay";
// import { sendOrderConfirmationEmail } from "../utils/sendEmail.js";
// // ==================== HÀM GENERATE MÃ ĐƠN HÀNG RANDOM ====================
// const generateRandomMaDonHang = () => {
//   const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//   const length = 8;
//   let randomPart = "";
//   for (let i = 0; i < length; i++) {
//     randomPart += characters.charAt(Math.floor(Math.random() * characters.length));
//   }
//   return `DH${randomPart}`;
// };


// // ==================== HÀM TẠO ĐƠN HÀNG TỪ FRONTEND (CHỐNG DUPLICATE BẰNG txnRef) ====================
// const createDonHangFromFrontend = async (donHangData, txnRef) => {
//   // Ưu tiên kiểm tra bằng txnRef (tempTxnRef) - duy nhất mỗi lần gọi taoDonHang
//   const txnKey = txnRef.substring(0, 12); // lấy phần đầu để tìm (đề phòng dài ngắn khác nhau)

//   const existingByTxn = await DonHang.findOne({
//     maGiaoDichThanhToan: { $regex: txnKey, $options: 'i' },
//     phuongThucThanhToan: "vnpay",
//     trangThaiThanhToan: "da-thanh-toan",
//   });

//   if (existingByTxn) {
//     console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI THEO txnRef (${txnKey}) → KHÔNG TẠO MỚI - MÃ: ${existingByTxn.maDonHang}`);
//     return existingByTxn;
//   }

//   // Dự phòng: kiểm tra giỏ hàng giống hệt (nếu người dùng dùng cùng giỏ nhưng txnRef khác)
//   const cartKey = donHangData.items
//     .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
//     .sort()
//     .join('|');

//   const existingByCart = await DonHang.findOne({
//     user: donHangData.user,
//     phuongThucThanhToan: "vnpay",
//     trangThaiThanhToan: "da-thanh-toan",
//   }).sort({ createdAt: -1 });

//   if (existingByCart) {
//     const existingCartKey = existingByCart.items
//       .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
//       .sort()
//       .join('|');

//     if (existingCartKey === cartKey) {
//       console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI (CÙNG GIỎ HÀNG) → KHÔNG TẠO MỚI - MÃ: ${existingByCart.maDonHang}`);
//       return existingByCart;
//     }
//   }

//   // Tạo mới
//   let attempts = 0;
//   const maxAttempts = 10;

//   while (attempts < maxAttempts) {
//     donHangData.maDonHang = generateRandomMaDonHang();

//     try {
//       const donHang = new DonHang(donHangData);
//       await donHang.save();
//       console.log(`TẠO ĐƠN HÀNG THÀNH CÔNG TỪ FRONTEND - MÃ: ${donHang.maDonHang} (txnRef: ${txnKey})`);
//       return donHang;
//     } catch (error) {
//       if (error.code === 11000 && error.keyPattern?.maDonHang) {
//         attempts++;
//         console.warn(`Trùng mã đơn hàng → thử lại lần ${attempts}`);
//         continue;
//       }
//       throw error;
//     }
//   }

//   throw new Error("Không thể tạo đơn hàng do trùng mã liên tục");
// };

// // Hàm lấy giá (giữ nguyên)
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

// // ==================== CẤU HÌNH VNPAY ====================
// const vnpay = new VNPay({
//   tmnCode: "D915BB2Y",
//   secureSecret: "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE",
//   vnpayHost: "https://sandbox.vnpayment.vn",
//   testMode: true,
// });

// console.log("\nVNPAY ĐÃ KHỞI TẠO THÀNH CÔNG (SANDBOX MODE)");

// // ==================== 1. ĐẶT HÀNG ====================
// export const taoDonHang = async (req, res) => {
//   try {
//     if (!req.user?._id) {
//       return res.status(401).json({ success: false, message: "Vui lòng đăng nhập!" });
//     }

//     const user = await User.findById(req.user._id).select("name email phoneNumber").lean();
//     if (!user) {
//       return res.status(401).json({ success: false, message: "Tài khoản không tồn tại!" });
//     }

//     let itemsRaw = typeof req.body.items === "string" ? JSON.parse(req.body.items) : req.body.items;
//     if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
//       return res.status(400).json({ success: false, message: "Giỏ hàng trống!" });
//     }

//     const phuongThuc = req.body.phuongThucThanhToan || "cod";

//     const items = [];
//     let tongTien = 0;
//     let tongSoLuong = 0;

//     for (let item of itemsRaw) {
//       // xử lý sản phẩm giữ nguyên
//       const rawId = item.product?.toString().trim();
//       const soLuong = Number(item.soLuong) || 1;

//       if (!rawId || !mongoose.Types.ObjectId.isValid(rawId)) {
//         return res.status(400).json({ success: false, message: "ID sản phẩm không hợp lệ!" });
//       }

//       const productId = new mongoose.Types.ObjectId(rawId);
//       const product = await Product.findById(productId).lean();
//       if (!product) {
//         return res.status(400).json({ success: false, message: `Không tìm thấy sản phẩm ID: ${rawId}` });
//       }

//       let selectedVariant = null;
//       if (item.variant && mongoose.Types.ObjectId.isValid(item.variant)) {
//         const variantId = new mongoose.Types.ObjectId(item.variant);
//         selectedVariant = product.variants?.find((v) => v._id.toString() === variantId.toString());
//       } else if (product.variants?.length > 0) {
//         selectedVariant = product.variants.find((v) => (v.tonKho || 0) > 0) || product.variants[0];
//       }

//       const priceInfo = getPriceFromProductOrVariant(selectedVariant, product);
//       const giaBanHienTai = priceInfo.giaBan;

//       const hinhAnh = (() => {
//         const arr = selectedVariant?.hinhAnh || product.hinhAnh || [];
//         return Array.isArray(arr) ? arr[0] : typeof arr === "string" ? arr : "/images/no-image.jpg";
//       })();

//       const variantId = selectedVariant?._id ? new mongoose.Types.ObjectId(selectedVariant._id) : productId;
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

//     if (req.body.voucher === "SALE10") {
//       tongTien = Math.round(tongTien * 0.9);
//     }

//     if (phuongThuc === "cod") {
//       const donHangData = {
//         user: req.user._id,
//         items,
//         tongSoLuong,
//         tongTien,
//         phuongThucThanhToan: "cod",
//         ghiChu: req.body.ghiChu || null,
//         diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
//         voucher: req.body.voucher || null,
//         trangThai: "cho-xac-nhan",
//         trangThaiThanhToan: "chua-thanh-toan",
//         congThanhToan: null,
//       };

//       const donHang = await createDonHangFromFrontend(donHangData, "COD");

//       const populated = await DonHang.findById(donHang._id)
//         .populate("user", "name email phoneNumber avatar")
//         .lean();

//       return res.status(201).json({
//         success: true,
//         message: "Đặt hàng COD thành công!",
//         data: populated,
//         requiresOnlinePayment: false,
//         clearTempOrder: true,
//       });
//     }

//     if (phuongThuc === "vnpay") {
//       const tempTxnRef = new mongoose.Types.ObjectId().toString();

//       const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket?.remoteAddress || "127.0.0.1";

//       const frontendReturnUrl = `http://localhost:5173/vnpay-ketqua?txnRef=${tempTxnRef}`;

//       const vnpAmount = Math.round(tongTien ); // ĐÃ SỬA: NHÂN 100

//       if (tongTien < 5000) {
//         return res.status(400).json({ success: false, message: "Giá trị đơn hàng phải >= 5.000 VNĐ" });
//       }

//       const paymentParams = {
//         vnp_Amount: vnpAmount,
//         vnp_TxnRef: tempTxnRef,
//         vnp_OrderInfo: "Thanh toan don hang online",
//         vnp_OrderType: "250000",
//         vnp_ReturnUrl: frontendReturnUrl,
//         vnp_IpAddr: clientIp,
//         vnp_Locale: "vn",
//       };

//       const paymentUrl = vnpay.buildPaymentUrl(paymentParams);

//       return res.json({
//         success: true,
//         message: "Chuẩn bị thanh toán VNPAY thành công!",
//         requiresOnlinePayment: true,
//         paymentUrl,
//         tempOrderInfo: {
//           tempTxnRef,
//           userId: req.user._id.toString(),
//           items,
//           tongSoLuong,
//           tongTien,
//           ghiChu: req.body.ghiChu || null,
//           diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
//           voucher: req.body.voucher || null,
//         },
//       });
//     }
//   } catch (error) {
//     console.error("LỖI ĐẶT HÀNG:", error);
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// // ==================== BỎ WEBHOOK ====================
// export const webhookThanhToan = async (req, res) => {
//   res.json({ message: "Webhook không được sử dụng." });
// };

// // ==================== 3. XÁC NHẬN TỪ FRONTEND (TẠO ĐƠN HÀNG) ====================
// // export const xacNhanThanhToanVNPay = async (req, res) => {
// //   try {
// //     const { txnRef, tempOrderInfo } = req.body;

// //     if (!txnRef || !tempOrderInfo) {
// //       return res.status(400).json({ success: false, message: "Thiếu thông tin xác nhận" });
// //     }

// //     const donHangData = {
// //       user: tempOrderInfo.userId,
// //       items: tempOrderInfo.items,
// //       tongSoLuong: tempOrderInfo.tongSoLuong,
// //       tongTien: tempOrderInfo.tongTien,
// //       phuongThucThanhToan: "vnpay",
// //       ghiChu: tempOrderInfo.ghiChu,
// //       diaChiGiaoHang: tempOrderInfo.diaChiGiaoHang,
// //       voucher: tempOrderInfo.voucher,
// //       trangThai: "da-xac-nhan",
// //       trangThaiThanhToan: "da-thanh-toan",
// //       maGiaoDichThanhToan: `VNPAY-${txnRef.substring(0, 12)}`,
// //       thoiDiemThanhToan: new Date(),
// //       congThanhToan: "vnpay",
// //     };

// //     const donHang = await createDonHangFromFrontend(donHangData, txnRef);

// //     const populated = await DonHang.findById(donHang._id)
// //       .populate("user", "name email phoneNumber avatar")
// //       .lean();

// //     return res.json({
// //       success: true,
// //       message: "Thanh toán VNPAY thành công! Đơn hàng đã được tạo.",
// //       orderId: populated._id,
// //       maDonHang: populated.maDonHang,
// //       clearTempOrder: true,
// //     });
// //   } catch (error) {
// //     console.error("LỖI XÁC NHẬN TỪ FRONTEND:", error);
// //     res.status(500).json({ success: false, message: "Lỗi server khi tạo đơn hàng" });
// //   }
// // };

// export const xacNhanThanhToanVNPay = async (req, res) => {
//   try {
//     const { txnRef, tempOrderInfo } = req.body;

//     if (!txnRef || !tempOrderInfo) {
//       return res.status(400).json({ success: false, message: "Thiếu thông tin xác nhận" });
//     }

//     const donHangData = {
//       user: tempOrderInfo.userId,
//       items: tempOrderInfo.items,
//       tongSoLuong: tempOrderInfo.tongSoLuong,
//       tongTien: tempOrderInfo.tongTien,
//       phuongThucThanhToan: "vnpay",
//       ghiChu: tempOrderInfo.ghiChu,
//       diaChiGiaoHang: tempOrderInfo.diaChiGiaoHang,
//       voucher: tempOrderInfo.voucher,
//       trangThai: "da-xac-nhan", // hoặc "dang-chuan-bi" tùy flow của bạn
//       trangThaiThanhToan: "da-thanh-toan",
//       maGiaoDichThanhToan: `VNPAY-${txnRef.substring(0, 12)}`,
//       thoiDiemThanhToan: new Date(),
//       congThanhToan: "vnpay",
//     };

//     const donHang = await createDonHangFromFrontend(donHangData, txnRef);

//     const populated = await DonHang.findById(donHang._id)
//       .populate("user", "name email phoneNumber avatar")
//       .lean();

//     // ==================== GỬI EMAIL XÁC NHẬN ====================
//     if (populated && populated.user) {
//       await sendOrderConfirmationEmail(populated.user, populated);
//     }

//     return res.json({
//       success: true,
//       message: "Thanh toán VNPAY thành công! Đơn hàng đã được tạo.",
//       orderId: populated._id,
//       maDonHang: populated.maDonHang,
//       clearTempOrder: true,
//     });
//   } catch (error) {
//     console.error("LỖI XÁC NHẬN TỪ FRONTEND:", error);
//     res.status(500).json({ success: false, message: "Lỗi server khi tạo đơn hàng" });
//   }
// };

// // ==================== CÁC API KHÁC (GIỮ NGUYÊN) ====================
// export const capNhatTrangThai = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { trangThai, trangThaiThanhToan } = req.body;

//     const validTrangThai = [
//       "cho-xac-nhan", "da-xac-nhan", "dang-chuan-bi", "dang-giao",
//       "hoan-thanh", "da-huy", "cho-thanh-toan-online"
//     ];
//     const validThanhToan = ["chua-thanh-toan", "da-thanh-toan", "thanh-toan-that-bai"];

//     const update = {};
//     if (trangThai && validTrangThai.includes(trangThai)) update.trangThai = trangThai;
//     if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
//       update.trangThaiThanhToan = trangThaiThanhToan;
//       if (trangThaiThanhToan === "da-thanh-toan") update.thoiDiemThanhToan = new Date();
//     }

//     if (Object.keys(update).length === 0) {
//       return res.status(400).json({ success: false, message: "Không có dữ liệu hợp lệ để cập nhật" });
//     }

//     const donHang = await DonHang.findByIdAndUpdate(id, update, { new: true })
//       .populate("user", "name email phoneNumber");

//     if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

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
//       pagination: { total, page: +page, pages: Math.ceil(total / limit), limit: +limit },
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
//     if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

//     await DonHang.findByIdAndDelete(req.params.id);
//     res.status(204).send();
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };


// // controllers/admindonhang_controller.js
// import mongoose from "mongoose";
// import DonHang from "../models/admindonhang.js";
// import Product from "../models/product.js";
// import User from "../models/users.js";
// import { VNPay } from "vnpay";
// import { sendOrderConfirmationEmail,sendOrderStatusUpdateEmail } from "../utils/sendEmail.js";

// // ==================== HÀM GENERATE MÃ ĐƠN HÀNG RANDOM ====================
// const generateRandomMaDonHang = () => {
//   const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//   const length = 8;
//   let randomPart = "";
//   for (let i = 0; i < length; i++) {
//     randomPart += characters.charAt(Math.floor(Math.random() * characters.length));
//   }
//   return `DH${randomPart}`;
// };

// // ==================== HÀM TẠO ĐƠN HÀNG TỪ FRONTEND (CHỐNG DUPLICATE) ====================
// const createDonHangFromFrontend = async (donHangData, txnRef) => {
//   const txnKey = txnRef.substring(0, 12);

//   const existingByTxn = await DonHang.findOne({
//     maGiaoDichThanhToan: { $regex: txnKey, $options: 'i' },
//     phuongThucThanhToan: "vnpay",
//     trangThaiThanhToan: "da-thanh-toan",
//   });

//   if (existingByTxn) {
//     console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI THEO txnRef (${txnKey}) → KHÔNG TẠO MỚI - MÃ: ${existingByTxn.maDonHang}`);
//     return existingByTxn;
//   }

//   const cartKey = donHangData.items
//     .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
//     .sort()
//     .join('|');

//   const existingByCart = await DonHang.findOne({
//     user: donHangData.user,
//     phuongThucThanhToan: "vnpay",
//     trangThaiThanhToan: "da-thanh-toan",
//   }).sort({ createdAt: -1 });

//   if (existingByCart) {
//     const existingCartKey = existingByCart.items
//       .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
//       .sort()
//       .join('|');

//     if (existingCartKey === cartKey) {
//       console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI (CÙNG GIỎ HÀNG) → KHÔNG TẠO MỚI - MÃ: ${existingByCart.maDonHang}`);
//       return existingByCart;
//     }
//   }

//   let attempts = 0;
//   const maxAttempts = 10;

//   while (attempts < maxAttempts) {
//     donHangData.maDonHang = generateRandomMaDonHang();

//     try {
//       const donHang = new DonHang(donHangData);
//       await donHang.save();
//       console.log(`TẠO ĐƠN HÀNG THÀNH CÔNG - MÃ: ${donHang.maDonHang}`);
//       return donHang;
//     } catch (error) {
//       if (error.code === 11000 && error.keyPattern?.maDonHang) {
//         attempts++;
//         console.warn(`Trùng mã đơn hàng → thử lại lần ${attempts}`);
//         continue;
//       }
//       throw error;
//     }
//   }

//   throw new Error("Không thể tạo đơn hàng do trùng mã liên tục");
// };

// // Hàm lấy giá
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

// // ==================== CẤU HÌNH VNPAY ====================
// const vnpay = new VNPay({
//   tmnCode: "D915BB2Y",
//   secureSecret: "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE",
//   vnpayHost: "https://sandbox.vnpayment.vn",
//   testMode: true,
// });

// console.log("\nVNPAY ĐÃ KHỞI TẠO THÀNH CÔNG (SANDBOX MODE)");

// // ==================== 1. ĐẶT HÀNG ====================
// export const taoDonHang = async (req, res) => {
//   try {
//     if (!req.user?._id) {
//       return res.status(401).json({ success: false, message: "Vui lòng đăng nhập!" });
//     }

//     const user = await User.findById(req.user._id).select("name email phoneNumber").lean();
//     if (!user) {
//       return res.status(401).json({ success: false, message: "Tài khoản không tồn tại!" });
//     }

//     let itemsRaw = typeof req.body.items === "string" ? JSON.parse(req.body.items) : req.body.items;
//     if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
//       return res.status(400).json({ success: false, message: "Giỏ hàng trống!" });
//     }

//     const phuongThuc = req.body.phuongThucThanhToan || "cod";

//     const items = [];
//     let tongTien = 0;
//     let tongSoLuong = 0;

//     for (let item of itemsRaw) {
//       const rawId = item.product?.toString().trim();
//       const soLuong = Number(item.soLuong) || 1;

//       if (!rawId || !mongoose.Types.ObjectId.isValid(rawId)) {
//         return res.status(400).json({ success: false, message: "ID sản phẩm không hợp lệ!" });
//       }

//       const productId = new mongoose.Types.ObjectId(rawId);
//       const product = await Product.findById(productId).lean();
//       if (!product) {
//         return res.status(400).json({ success: false, message: `Không tìm thấy sản phẩm ID: ${rawId}` });
//       }

//       let selectedVariant = null;
//       if (item.variant && mongoose.Types.ObjectId.isValid(item.variant)) {
//         const variantId = new mongoose.Types.ObjectId(item.variant);
//         selectedVariant = product.variants?.find((v) => v._id.toString() === variantId.toString());
//       } else if (product.variants?.length > 0) {
//         selectedVariant = product.variants.find((v) => (v.tonKho || 0) > 0) || product.variants[0];
//       }

//       const priceInfo = getPriceFromProductOrVariant(selectedVariant, product);
//       const giaBanHienTai = priceInfo.giaBan;

//       const hinhAnh = (() => {
//         const arr = selectedVariant?.hinhAnh || product.hinhAnh || [];
//         return Array.isArray(arr) ? arr[0] : typeof arr === "string" ? arr : "/images/no-image.jpg";
//       })();

//       const variantId = selectedVariant?._id ? new mongoose.Types.ObjectId(selectedVariant._id) : productId;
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

//     if (req.body.voucher === "SALE10") {
//       tongTien = Math.round(tongTien * 0.9);
//     }

//     // === XỬ LÝ COD ===
//     if (phuongThuc === "cod") {
//       const donHangData = {
//         user: req.user._id,
//         items,
//         tongSoLuong,
//         tongTien,
//         phuongThucThanhToan: "cod",
//         ghiChu: req.body.ghiChu || null,
//         diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
//         voucher: req.body.voucher || null,
//         trangThai: "cho-xac-nhan",
//         trangThaiThanhToan: "chua-thanh-toan",
//         congThanhToan: null,
//       };

//       const donHang = await createDonHangFromFrontend(donHangData, "COD");

//       const populated = await DonHang.findById(donHang._id)
//         .populate("user", "name email phoneNumber avatar")
//         .lean();

//       // === GỬI EMAIL XÁC NHẬN CHO COD ===
//       if (populated && populated.user?.email) {
//         try {
//           await sendOrderConfirmationEmail(populated.user, populated);
//           console.log(`ĐÃ GỬI EMAIL XÁC NHẬN CHO COD - MÃ ĐƠN: ${populated.maDonHang}`);
//         } catch (emailErr) {
//           console.error("LỖI GỬI EMAIL COD:", emailErr);
//           // Không fail response vì đơn hàng đã tạo thành công
//         }
//       }

//       return res.status(201).json({
//         success: true,
//         message: "Đặt hàng COD thành công!",
//         data: populated,
//         requiresOnlinePayment: false,
//         clearTempOrder: true,
//       });
//     }

//     // === XỬ LÝ VNPAY ===
//     if (phuongThuc === "vnpay") {
//       const tempTxnRef = new mongoose.Types.ObjectId().toString();

//       const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket?.remoteAddress || "127.0.0.1";

//       const frontendReturnUrl = `http://localhost:5173/vnpay-ketqua?txnRef=${tempTxnRef}`;

//       const vnpAmount = tongTien ; // VNPAY tính bằng đồng (không có chữ số lẻ)

//       if (tongTien < 5000) {
//         return res.status(400).json({ success: false, message: "Giá trị đơn hàng phải >= 5.000 VNĐ" });
//       }

//       const paymentParams = {
//         vnp_Amount: vnpAmount,
//         vnp_TxnRef: tempTxnRef,
//         vnp_OrderInfo: "Thanh toan don hang online",
//         vnp_OrderType: "250000",
//         vnp_ReturnUrl: frontendReturnUrl,
//         vnp_IpAddr: clientIp,
//         vnp_Locale: "vn",
//       };

//       const paymentUrl = vnpay.buildPaymentUrl(paymentParams);

//       return res.json({
//         success: true,
//         message: "Chuẩn bị thanh toán VNPAY thành công!",
//         requiresOnlinePayment: true,
//         paymentUrl,
//         tempOrderInfo: {
//           tempTxnRef,
//           userId: req.user._id.toString(),
//           items,
//           tongSoLuong,
//           tongTien,
//           ghiChu: req.body.ghiChu || null,
//           diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
//           voucher: req.body.voucher || null,
//         },
//       });
//     }
//   } catch (error) {
//     console.error("LỖI ĐẶT HÀNG:", error);
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// // ==================== XÁC NHẬN THANH TOÁN VNPAY TỪ FRONTEND ====================
// export const xacNhanThanhToanVNPay = async (req, res) => {
//   try {
//     const { txnRef, tempOrderInfo } = req.body;

//     if (!txnRef || !tempOrderInfo) {
//       return res.status(400).json({ success: false, message: "Thiếu thông tin xác nhận" });
//     }

//     const donHangData = {
//       user: tempOrderInfo.userId,
//       items: tempOrderInfo.items,
//       tongSoLuong: tempOrderInfo.tongSoLuong,
//       tongTien: tempOrderInfo.tongTien,
//       phuongThucThanhToan: "vnpay",
//       ghiChu: tempOrderInfo.ghiChu,
//       diaChiGiaoHang: tempOrderInfo.diaChiGiaoHang,
//       voucher: tempOrderInfo.voucher,
//       trangThai: "da-xac-nhan",
//       trangThaiThanhToan: "da-thanh-toan",
//       maGiaoDichThanhToan: `VNPAY-${txnRef.substring(0, 12)}`,
//       thoiDiemThanhToan: new Date(),
//       congThanhToan: "vnpay",
//     };

//     const donHang = await createDonHangFromFrontend(donHangData, txnRef);

//     const populated = await DonHang.findById(donHang._id)
//       .populate("user", "name email phoneNumber avatar")
//       .lean();

//     // === GỬI EMAIL XÁC NHẬN CHO VNPAY ===
//     if (populated && populated.user?.email) {
//       try {
//         await sendOrderConfirmationEmail(populated.user, populated);
//         console.log(`ĐÃ GỬI EMAIL XÁC NHẬN CHO VNPAY - MÃ ĐƠN: ${populated.maDonHang}`);
//       } catch (emailErr) {
//         console.error("LỖI GỬI EMAIL VNPAY:", emailErr);
//         // Không fail response vì thanh toán đã thành công
//       }
//     }

//     return res.json({
//       success: true,
//       message: "Thanh toán VNPAY thành công! Đơn hàng đã được tạo.",
//       orderId: populated._id,
//       maDonHang: populated.maDonHang,
//       clearTempOrder: true,
//     });
//   } catch (error) {
//     console.error("LỖI XÁC NHẬN TỪ FRONTEND:", error);
//     res.status(500).json({ success: false, message: "Lỗi server khi tạo đơn hàng" });
//   }
// };

// // ==================== CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG (ADMIN) ====================
// export const capNhatTrangThai = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { trangThai, trangThaiThanhToan } = req.body;

//     const validTrangThai = [
//       "cho-xac-nhan", "da-xac-nhan", "dang-chuan-bi", "dang-giao",
//       "hoan-thanh", "da-huy", "cho-thanh-toan-online"
//     ];
//     const validThanhToan = ["chua-thanh-toan", "da-thanh-toan", "thanh-toan-that-bai"];

//     const update = {};
//     if (trangThai && validTrangThai.includes(trangThai)) update.trangThai = trangThai;
//     if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
//       update.trangThaiThanhToan = trangThaiThanhToan;
//       if (trangThaiThanhToan === "da-thanh-toan") update.thoiDiemThanhToan = new Date();
//     }

//     if (Object.keys(update).length === 0) {
//       return res.status(400).json({ success: false, message: "Không có dữ liệu hợp lệ để cập nhật" });
//     }

//     const donHang = await DonHang.findByIdAndUpdate(id, update, { new: true })
//       .populate("user", "name email phoneNumber");

//     if (!donHang) {
//       return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });
//     }

//     // === GỬI EMAIL THÔNG BÁO CẬP NHẬT TRẠNG THÁI ===
//     if (donHang.user?.email && update.trangThai) {
//       try {
//         await sendOrderStatusUpdateEmail(donHang.user, donHang, update.trangThai);
//       } catch (emailErr) {
//         console.error("LỖI GỬI EMAIL CẬP NHẬT TRẠNG THÁI:", emailErr);
//         // Không làm fail response, chỉ log lỗi
//       }
//     }

//     res.json({
//       success: true,
//       message: "Cập nhật trạng thái thành công",
//       data: donHang
//     });
//   } catch (err) {
//     console.error("LỖI CẬP NHẬT TRẠNG THÁI:", err);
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
//       pagination: { total, page: +page, pages: Math.ceil(total / limit), limit: +limit },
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
//     if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

//     await DonHang.findByIdAndDelete(req.params.id);
//     res.status(204).send();
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// // // ==================== BỎ WEBHOOK ====================
// export const webhookThanhToan = async (req, res) => {
//   res.json({ message: "Webhook không được sử dụng." });
// };


// controllers/admindonhang_controller.js
import mongoose from "mongoose";
import DonHang from "../models/admindonhang.js";
import Product from "../models/product.js";
import User from "../models/users.js";
import { VNPay } from "vnpay";
import { sendOrderConfirmationEmail,sendOrderStatusUpdateEmail } from "../utils/sendEmail.js";

// ==================== HÀM GENERATE MÃ ĐƠN HÀNG RANDOM ====================
const generateRandomMaDonHang = () => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const length = 8;
  let randomPart = "";
  for (let i = 0; i < length; i++) {
    randomPart += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return `DH${randomPart}`;
};

// ==================== HÀM TẠO ĐƠN HÀNG TỪ FRONTEND (CHỐNG DUPLICATE - ĐÃ SỬA LỖI CHẶN COD NHẦM) ====================
const createDonHangFromFrontend = async (donHangData, txnRef = null) => {
  const { user, items, phuongThucThanhToan } = donHangData;

  // === 1. CHỐNG TRÙNG THEO txnRef (CHỈ ÁP DỤNG CHO VNPAY) - GIỮ NGUYÊN LOGIC CŨ ===
  if (txnRef) {
    const txnKey = txnRef.substring(0, 12);

    const existingByTxn = await DonHang.findOne({
      maGiaoDichThanhToan: { $regex: txnKey, $options: 'i' },
      phuongThucThanhToan: "vnpay",
      trangThaiThanhToan: "da-thanh-toan",
    });

    if (existingByTxn) {
      console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI THEO txnRef (${txnKey}) → KHÔNG TẠO MỚI - MÃ: ${existingByTxn.maDonHang}`);
      return existingByTxn;
    }
  }

  // === 2. CHỐNG TRÙNG THEO GIỎ HÀNG (GIỮ NGUYÊN LOGIC CŨ - CHỈ ÁP DỤNG CHO VNPAY) ===
  if (phuongThucThanhToan === "vnpay") {
    const cartKey = items
      .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
      .sort()
      .join('|');

    const existingByCart = await DonHang.findOne({
      user: donHangData.user,
      phuongThucThanhToan: "vnpay",
      trangThaiThanhToan: "da-thanh-toan",
    }).sort({ createdAt: -1 });

    if (existingByCart) {
      const existingCartKey = existingByCart.items
        .map(item => `${item.product.toString()}-${item.variant?.toString() || 'no-variant'}-${item.soLuong}`)
        .sort()
        .join('|');

      if (existingCartKey === cartKey) {
        console.log(`ĐƠN HÀNG ĐÃ TỒN TẠI (CÙNG GIỎ HÀNG) → KHÔNG TẠO MỚI - MÃ: ${existingByCart.maDonHang}`);
        return existingByCart;
      }
    }
  }

  // === LƯU Ý: Với COD → KHÔNG kiểm tra trùng giỏ hàng nữa
  // → Tránh trường hợp khách thử VNPAY → hủy → chuyển sang COD → bị chặn oan

  // === 3. TẠO ĐƠN HÀNG MỚI (GIỮ NGUYÊN LOGIC GENERATE MÃ NGẪU NHIÊN) ===
  let attempts = 0;
  const maxAttempts = 10;

  while (attempts < maxAttempts) {
    donHangData.maDonHang = generateRandomMaDonHang();

    try {
      const donHang = new DonHang(donHangData);
      await donHang.save();
      console.log(`TẠO ĐƠN HÀNG THÀNH CÔNG - MÃ: ${donHang.maDonHang}`);
      return donHang;
    } catch (error) {
      if (error.code === 11000 && error.keyPattern?.maDonHang) {
        attempts++;
        console.warn(`Trùng mã đơn hàng → thử lại lần ${attempts}`);
        continue;
      }
      throw error;
    }
  }

  throw new Error("Không thể tạo đơn hàng do trùng mã liên tục");
};

// Hàm lấy giá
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

// ==================== CẤU HÌNH VNPAY ====================
const vnpay = new VNPay({
  tmnCode: "D915BB2Y",
  secureSecret: "RNQ1GO52E6UL83GN0BMDCKT602LSSJDE",
  vnpayHost: "https://sandbox.vnpayment.vn",
  testMode: true,
});

console.log("\nVNPAY ĐÃ KHỞI TẠO THÀNH CÔNG (SANDBOX MODE)");

// ==================== 1. ĐẶT HÀNG ====================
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

    // === XỬ LÝ COD ===
    if (phuongThuc === "cod") {
      const donHangData = {
        user: req.user._id,
        items,
        tongSoLuong,
        tongTien,
        phuongThucThanhToan: "cod",
        ghiChu: req.body.ghiChu || null,
        diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
        voucher: req.body.voucher || null,
        trangThai: "cho-xac-nhan",
        trangThaiThanhToan: "chua-thanh-toan",
        congThanhToan: null,
      };

      const donHang = await createDonHangFromFrontend(donHangData, "COD");

      const populated = await DonHang.findById(donHang._id)
        .populate("user", "name email phoneNumber avatar")
        .lean();

      // === GỬI EMAIL XÁC NHẬN CHO COD ===
      if (populated && populated.user?.email) {
        try {
          await sendOrderConfirmationEmail(populated.user, populated);
          console.log(`ĐÃ GỬI EMAIL XÁC NHẬN CHO COD - MÃ ĐƠN: ${populated.maDonHang}`);
        } catch (emailErr) {
          console.error("LỖI GỬI EMAIL COD:", emailErr);
          // Không fail response vì đơn hàng đã tạo thành công
        }
      }

      return res.status(201).json({
        success: true,
        message: "Đặt hàng COD thành công!",
        data: populated,
        requiresOnlinePayment: false,
        clearTempOrder: true,
      });
    }

    // === XỬ LÝ VNPAY ===
    if (phuongThuc === "vnpay") {
      const tempTxnRef = new mongoose.Types.ObjectId().toString();

      const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket?.remoteAddress || "127.0.0.1";

      const frontendReturnUrl = `http://localhost:5173/vnpay-ketqua?txnRef=${tempTxnRef}`;

      const vnpAmount = tongTien ; // VNPAY tính bằng đồng (không có chữ số lẻ)

      if (tongTien < 5000) {
        return res.status(400).json({ success: false, message: "Giá trị đơn hàng phải >= 5.000 VNĐ" });
      }

      const paymentParams = {
        vnp_Amount: vnpAmount,
        vnp_TxnRef: tempTxnRef,
        vnp_OrderInfo: "Thanh toan don hang online",
        vnp_OrderType: "250000",
        vnp_ReturnUrl: frontendReturnUrl,
        vnp_IpAddr: clientIp,
        vnp_Locale: "vn",
      };

      const paymentUrl = vnpay.buildPaymentUrl(paymentParams);

      return res.json({
        success: true,
        message: "Chuẩn bị thanh toán VNPAY thành công!",
        requiresOnlinePayment: true,
        paymentUrl,
        tempOrderInfo: {
          tempTxnRef,
          userId: req.user._id.toString(),
          items,
          tongSoLuong,
          tongTien,
          ghiChu: req.body.ghiChu || null,
          diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string" ? JSON.parse(req.body.diaChiGiaoHang) : req.body.diaChiGiaoHang || {},
          voucher: req.body.voucher || null,
        },
      });
    }
  } catch (error) {
    console.error("LỖI ĐẶT HÀNG:", error);
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

// ==================== XÁC NHẬN THANH TOÁN VNPAY TỪ FRONTEND ====================
export const xacNhanThanhToanVNPay = async (req, res) => {
  try {
    const { txnRef, tempOrderInfo } = req.body;

    if (!txnRef || !tempOrderInfo) {
      return res.status(400).json({ success: false, message: "Thiếu thông tin xác nhận" });
    }

    const donHangData = {
      user: tempOrderInfo.userId,
      items: tempOrderInfo.items,
      tongSoLuong: tempOrderInfo.tongSoLuong,
      tongTien: tempOrderInfo.tongTien,
      phuongThucThanhToan: "vnpay",
      ghiChu: tempOrderInfo.ghiChu,
      diaChiGiaoHang: tempOrderInfo.diaChiGiaoHang,
      voucher: tempOrderInfo.voucher,
      trangThai: "da-xac-nhan",
      trangThaiThanhToan: "da-thanh-toan",
      maGiaoDichThanhToan: `VNPAY-${txnRef.substring(0, 12)}`,
      thoiDiemThanhToan: new Date(),
      congThanhToan: "vnpay",
    };

    const donHang = await createDonHangFromFrontend(donHangData, txnRef);

    const populated = await DonHang.findById(donHang._id)
      .populate("user", "name email phoneNumber avatar")
      .lean();

    // === GỬI EMAIL XÁC NHẬN CHO VNPAY ===
    if (populated && populated.user?.email) {
      try {
        await sendOrderConfirmationEmail(populated.user, populated);
        console.log(`ĐÃ GỬI EMAIL XÁC NHẬN CHO VNPAY - MÃ ĐƠN: ${populated.maDonHang}`);
      } catch (emailErr) {
        console.error("LỖI GỬI EMAIL VNPAY:", emailErr);
        // Không fail response vì thanh toán đã thành công
      }
    }

    return res.json({
      success: true,
      message: "Thanh toán VNPAY thành công! Đơn hàng đã được tạo.",
      orderId: populated._id,
      maDonHang: populated.maDonHang,
      clearTempOrder: true,
    });
  } catch (error) {
    console.error("LỖI XÁC NHẬN TỪ FRONTEND:", error);
    res.status(500).json({ success: false, message: "Lỗi server khi tạo đơn hàng" });
  }
};

// ==================== CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG (ADMIN) ====================
export const capNhatTrangThai = async (req, res) => {
  try {
    const { id } = req.params;
    const { trangThai, trangThaiThanhToan } = req.body;

    const validTrangThai = [
      "cho-xac-nhan", "da-xac-nhan", "dang-chuan-bi", "dang-giao",
      "hoan-thanh", "da-huy", "cho-thanh-toan-online"
    ];
    const validThanhToan = ["chua-thanh-toan", "da-thanh-toan", "thanh-toan-that-bai"];

    const update = {};
    if (trangThai && validTrangThai.includes(trangThai)) update.trangThai = trangThai;
    if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
      update.trangThaiThanhToan = trangThaiThanhToan;
      if (trangThaiThanhToan === "da-thanh-toan") update.thoiDiemThanhToan = new Date();
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ success: false, message: "Không có dữ liệu hợp lệ để cập nhật" });
    }

    const donHang = await DonHang.findByIdAndUpdate(id, update, { new: true })
      .populate("user", "name email phoneNumber");

    if (!donHang) {
      return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });
    }

    // === GỬI EMAIL THÔNG BÁO CẬP NHẬT TRẠNG THÁI ===
    if (donHang.user?.email && update.trangThai) {
      try {
        await sendOrderStatusUpdateEmail(donHang.user, donHang, update.trangThai);
      } catch (emailErr) {
        console.error("LỖI GỬI EMAIL CẬP NHẬT TRẠNG THÁI:", emailErr);
        // Không làm fail response, chỉ log lỗi
      }
    }

    res.json({
      success: true,
      message: "Cập nhật trạng thái thành công",
      data: donHang
    });
  } catch (err) {
    console.error("LỖI CẬP NHẬT TRẠNG THÁI:", err);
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

// // ==================== BỎ WEBHOOK ====================
export const webhookThanhToan = async (req, res) => {
  res.json({ message: "Webhook không được sử dụng." });
};