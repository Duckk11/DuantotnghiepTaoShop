
// src/controllers/donhangController.js
import mongoose from "mongoose";
import DonHang from "../models/admindonhang.js"; 
import Product from "../models/product.js";
import User from "../models/users.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const donhangDir = path.join(__dirname, "../../public/uploads/donhang");

if (!fs.existsSync(donhangDir)) {
  fs.mkdirSync(donhangDir, { recursive: true });
}

const generateFileName = (originalName) => {
  const ext = path.extname(originalName).toLowerCase();
  const name = path.basename(originalName, ext).replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-");
  return `${name}-${Date.now()}-${Math.floor(Math.random() * 10000)}${ext}`;
};

const getPriceFromProductOrVariant = (variant, product) => {
  const giaGocVariant = Number(variant?.giaGoc || variant?.price || 0);
  const discountVariant = Number(variant?.giaKhuyenMai || variant?.discountPercent || variant?.discount || 0);

  if (giaGocVariant > 0) {
    const giaBan = discountVariant > 0
      ? Math.round(giaGocVariant * (1 - discountVariant / 100))
      : giaGocVariant;
    return { giaGoc: giaGocVariant, giaKhuyenMai: discountVariant, giaBan, source: "variant" };
  }

  const giaGocProduct = Number(product.giaGoc || product.price || 0);
  const discountProduct = Number(product.giaKhuyenMai || product.discountPercent || 0);
  const giaBan = discountProduct > 0
    ? Math.round(giaGocProduct * (1 - discountProduct / 100))
    : giaGocProduct;

  return { giaGoc: giaGocProduct, giaKhuyenMai: discountProduct, giaBan, source: "product" };
};

// ==================== TẠO ĐƠN HÀNG (CẬP NHẬT ĐẦY ĐỦ THANH TOÁN) ====================
export const taoDonHang = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({ success: false, message: "Vui lòng đăng nhập!" });
    }

    const user = await User.findById(req.user._id).select("name email phoneNumber").lean();
    if (!user) return res.status(401).json({ success: false, message: "Tài khoản không tồn tại!" });

    let itemsRaw = typeof req.body.items === "string" ? JSON.parse(req.body.items) : req.body.items;
    if (!Array.isArray(itemsRaw) || itemsRaw.length === 0) {
      return res.status(400).json({ success: false, message: "Giỏ hàng trống!" });
    }

    const anhChungTu = [];
    if (req.files?.anhChungTu) {
      const files = Array.isArray(req.files.anhChungTu) ? req.files.anhChungTu : [req.files.anhChungTu];
      for (const file of files) {
        const fileName = generateFileName(file.originalname);
        const filePath = path.join(donhangDir, fileName);
        fs.renameSync(file.path, filePath);
        anhChungTu.push(`/uploads/donhang/${fileName}`);
      }
    }

    const items = [];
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
      if (product.variants?.length > 0) {
        selectedVariant = product.variants.find(v => (v.tonKho || 0) > 0) || product.variants[0];
      }

      const priceInfo = getPriceFromProductOrVariant(selectedVariant, product);

      const hinhAnh = (() => {
        const arr = selectedVariant?.hinhAnh || product.hinhAnh || [];
        return Array.isArray(arr) ? arr[0] : (typeof arr === "string" ? arr : "/images/no-image.jpg");
      })();

      const variantId = selectedVariant?._id ? new mongoose.Types.ObjectId(selectedVariant._id) : productId;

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
        giaBan: priceInfo.giaBan,
        soLuong,
        thanhTien: priceInfo.giaBan * soLuong,
      });
    }

    const tongSoLuong = items.reduce((s, i) => s + i.soLuong, 0);
    let tongTien = items.reduce((s, i) => s + i.thanhTien, 0);

    // Áp dụng voucher (ví dụ)
    if (req.body.voucher === "SALE10") {
      tongTien = Math.round(tongTien * 0.9);
    }

    // Xác định trạng thái thanh toán mặc định theo phương thức
    const phuongThuc = req.body.phuongThucThanhToan || "chuyen-khoan";
    let trangThaiThanhToan = "chua-thanh-toan";

    // TỰ ĐỘNG xác định nếu là thanh toán trước (Momo, ZaloPay...) thì chờ xác nhận từ cổng
    // Còn COD thì vẫn là chưa thanh toán (chỉ thu khi nhận hàng)
    if (["momo", "zalopay", "vnpay", "shopeepay", "stripe"].includes(phuongThuc)) {
      trangThaiThanhToan = "chua-thanh-toan"; // chờ webhook callback
    } else if (phuongThuc === "cod") {
      trangThaiThanhToan = "chua-thanh-toan"; 
    }

    const donHang = new DonHang({
      user: req.user._id,
      items,
      tongSoLuong,
      tongTien,
      phuongThucThanhToan: phuongThuc,
      ghiChu: req.body.ghiChu || null,
      diaChiGiaoHang: typeof req.body.diaChiGiaoHang === "string"
        ? JSON.parse(req.body.diaChiGiaoHang)
        : req.body.diaChiGiaoHang || {},
      anhChungTu,
      voucher: req.body.voucher || null,

      // TRẠNG THÁI MỚI
      trangThai: "cho-xac-nhan",
      trangThaiThanhToan,
      thongTinThanhToan: {
        phuongThuc,
        maGiaoDich: null,
        thoiGianThanhToan: null,
      },
    });

    await donHang.save();

    const populated = await DonHang.findById(donHang._id)
      .populate("user", "name email phoneNumber avatar")
      .lean();

    return res.status(201).json({
      success: true,
      message: "Đặt hàng thành công!",
      data: populated,
    });

  } catch (error) {
    console.error("LỖI TẠO ĐƠN HÀNG:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== API MỚI: XÁC NHẬN THANH TOÁN (Admin hoặc Webhook) ====================
export const xacNhanThanhToan = async (req, res) => {
  try {
    const { id } = req.params;
    const { maGiaoDich, thoiGianThanhToan, ketQuaTuCong } = req.body; // dùng cho webhook

    const updateData = {
      trangThaiThanhToan: "da-thanh-toan",
      "thongTinThanhToan.maGiaoDich": maGiaoDich || null,
      "thongTinThanhToan.thoiGianThanhToan": thoiGianThanhToan ? new Date(thoiGianThanhToan) : new Date(),
      "thongTinThanhToan.ketQuaTuCong": ketQuaTuCong || null,
      "thongTinThanhToan.soTienDaThanhToan": null, // có thể thêm sau
    };

    const donHang = await DonHang.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    ).populate("user", "name email phoneNumber");

    if (!donHang) {
      return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });
    }

    // Tự động chuyển trạng thái đơn hàng nếu đã thanh toán
    if (donHang.trangThai === "cho-xac-nhan") {
      donHang.trangThai = "da-xac-nhan";
      await donHang.save();
    }

    res.status(200).json({
      success: true,
      message: "Xác nhận thanh toán thành công!",
      data: donHang,
    });
  } catch (err) {
    console.error("Lỗi xác nhận thanh toán:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ==================== CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG (Admin) ====================
export const capNhatTrangThai = async (req, res) => {
  try {
    const { id } = req.params;
    const { trangThai, trangThaiThanhToan } = req.body;

    const validTrangThai = ["cho-xac-nhan","da-xac-nhan","dang-chuan-bi","dang-giao","hoan-thanh","da-huy","tra-hang","hoan-tien"];
    const validThanhToan = ["chua-thanh-toan","da-thanh-toan","thanh-toan-that-bai","da-hoan-tien", "cho-xac-nhan-chuyen-khoan"];

    const update = {};
    if (trangThai && validTrangThai.includes(trangThai)) update.trangThai = trangThai;
    if (trangThaiThanhToan && validThanhToan.includes(trangThaiThanhToan)) {
      update.trangThaiThanhToan = trangThaiThanhToan;
      if (trangThaiThanhToan === "da-thanh-toan") {
        update["thongTinThanhToan.thoiGianThanhToan"] = new Date();
      }
    }

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ success: false, message: "Không có dữ liệu hợp lệ để cập nhật" });
    }

    const donHang = await DonHang.findByIdAndUpdate(id, update, { new: true })
      .populate("user", "name email phoneNumber");

    if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy đơn hàng" });

    res.status(200).json({ success: true, message: "Cập nhật thành công", data: donHang });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Các API còn lại giữ nguyên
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

    res.status(200).json({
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
    res.status(200).json({ success: true, data: donHangs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const xoaDonHang = async (req, res) => {
  try {
    const donHang = await DonHang.findById(req.params.id);
    if (!donHang) return res.status(404).json({ success: false, message: "Không tìm thấy" });

    if (donHang.anhChungTu?.length > 0) {
      donHang.anhChungTu.forEach(url => {
        const filePath = path.join(__dirname, "../../public", url);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      });
    }

    await DonHang.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

