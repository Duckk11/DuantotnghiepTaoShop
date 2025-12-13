// import express from "express";
// import { createUser, deleteUserById, getAllUsers, getUserById, loginUser, logoutUser, forgotPassword,verifyOTP,resetPassword } from "../controllers/users_controllers.js";

// const router = express.Router();

// router.get("/", getAllUsers);
// router.post("/", createUser);
// router.get("/:_id", getUserById);
// router.delete("/:_id", deleteUserById);
// router.post("/login", loginUser);
// router.post("/logout", logoutUser);
// router.post("/forgot-password", forgotPassword);
// router.post("/verify-otp", verifyOTP);
// router.post("/reset-password", resetPassword);

// export default router;


import express from "express";
import {
  createUser,
  deleteUserById,
  getAllUsers,
  getUserById,
  loginUser,
  logoutUser,
  forgotPassword,
  verifyOTP,
  resetPassword,updateUserById ,
  changePassword,
  // refreshToken
} from "../controllers/users_controllers.js";

const router = express.Router();

// ✅ Các route cố định đặt trước
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOTP);
router.post("/reset-password", resetPassword);
router.get("/", getAllUsers);
router.post("/", createUser);

router.get("/:_id", getUserById);
// Cập nhật thông tin user
router.put("/update/:_id", updateUserById);
router.put("/change-password/:_id", changePassword);
router.delete("/:_id", deleteUserById);
// router.post("/refresh-token", refreshToken);

export default router;
