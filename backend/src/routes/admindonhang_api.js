
// import express from "express";
// import { getAllDonHang,taoDonHang,getDonHangCuaToi,capNhatTrangThai,xoaDonHang } from "../controllers/admindonhang_controller.js";
// import { auth } from "../middleware/auth.js"
// const router = express.Router();

// router.get("/", getAllDonHang);
// router.post("/", auth, taoDonHang);  // → /api/donhang
// router.get("/me", getDonHangCuaToi);
// router.put("/:id", capNhatTrangThai);
// router.delete("/:id", xoaDonHang);

// export default router;



import express from "express";
import { getAllDonHang,taoDonHang,getDonHangCuaToi,capNhatTrangThai,xoaDonHang,xacNhanThanhToanVNPay,
  webhookThanhToan, } from "../controllers/admindonhang_controller.js";
import { auth } from "../middleware/auth.js"
const router = express.Router();

router.get("/", getAllDonHang);
router.post("/", auth, taoDonHang);  // → /api/donhang
router.get("/me", getDonHangCuaToi);
router.put("/:id", capNhatTrangThai);
router.delete("/:id", xoaDonHang);
router.post("/xac-nhan-vnpay", xacNhanThanhToanVNPay);
// router.post("/khoitao", auth, (req, res, next) => {
//   console.log("🔥 API /khoitao được gọi!");
//   console.log("OrderId từ body:", req.body.orderId);
//   console.log("User ID từ token:", req.user?._id);
//   khoiTaoThanhToanOnline(req, res, next);
// });
router.post("/webhook", (req, res, next) => {
  console.log("🌐 Webhook được gọi từ:", req.ip);
  console.log("Query:", req.query);
  console.log("Body:", req.body);
  webhookThanhToan(req, res, next);
})
export default router;
