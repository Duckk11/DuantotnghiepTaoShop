import express from "express";
import { getAllCategories, createCategory, deleteCategoryById,editCategoryById,getCategoryById } from "../controllers/category_controller.js";

const router = express.Router();

router.get("/", getAllCategories);
router.post("/", createCategory);
router.delete("/:id", deleteCategoryById);
router.put("/:id", editCategoryById);
router.get("/:id", getCategoryById);
export default router;
