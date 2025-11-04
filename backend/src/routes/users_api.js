import express from "express";
import { createUser, deleteUserById, getAllUsers, getUserById, loginUser, logoutUser, forgotPassword } from "../controllers/users_controllers.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.get("/:_id", getUserById);
router.delete("/:_id", deleteUserById);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/forgot-password", forgotPassword);

export default router;
