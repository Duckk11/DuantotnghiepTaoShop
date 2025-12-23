
import express from "express";
import {
  getVouchers,
  createVoucher,
  updateVoucher,
  deleteVoucher,
  searchUsersForVoucher,
  getVoucherById
} from "../controllers/vocher_controller.js"; 

const router = express.Router();


router.get("/", getVouchers);
router.post("/", createVoucher);
router.get("/:id", getVoucherById);
// PUT: Cập nhật voucher theo ID
router.put("/:id", updateVoucher);
router.delete("/:id", deleteVoucher);
router.get("/search", searchUsersForVoucher);

export default router;