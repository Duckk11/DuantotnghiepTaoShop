import express from "express";
import { getAllProducts, createProduct, deleteProductById, getProductsByCategory, getProductById, editProductById } from "../controllers/products_controllers.js";

const router = express.Router();

router.get("/", getAllProducts);
router.post("/", createProduct);
router.delete("/:_id", deleteProductById);
router.get("/category/:categoryId", getProductsByCategory);
router.get("/:_id", getProductById);
router.put("/:_id", editProductById);

export default router;