import express from "express";
import { getAllCategories, createCategory, deleteCategoryById, } from "../controllers/category_controller.js";

const router = express.Router();

router.get("/", getAllCategories);
router.post("/", createCategory);
router.delete("/:id", deleteCategoryById);

export default router;
