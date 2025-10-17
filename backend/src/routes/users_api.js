import express from "express";
import { createUser, deleteUserById, getAllUsers } from "../controllers/users_controllers.js";

const router = express.Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.delete("/:_id", deleteUserById);

export default router;
