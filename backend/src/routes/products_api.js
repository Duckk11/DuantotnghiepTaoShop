import express from "express";
import { getAllProducts, createProduct, deleteProductById } from "../controllers/products_controllers.js";

const router = express.Router();

router.get("/", getAllProducts);
router.post("/", createProduct);
router.delete("/:_id", deleteProductById);

export default router;