
import express from "express";
import { getAllDonHang,taoDonHang,getDonHangCuaToi,capNhatTrangThai,xoaDonHang } from "../controllers/admindonhang_controller.js";
import { auth } from "../middleware/auth.js"
const router = express.Router();

router.get("/", getAllDonHang);
router.post("/", auth, taoDonHang);  // → /api/donhang
router.get("/me", getDonHangCuaToi);
router.put("/:id", capNhatTrangThai);
router.delete("/:id", xoaDonHang);

export default router;
