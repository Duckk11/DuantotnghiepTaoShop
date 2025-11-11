// import express from "express";
// import { getAllProducts, createProduct, deleteProductById, getProductsByCategory, getProductById, editProductById,getFlashSaleProducts } from "../controllers/products_controllers.js";

// const router = express.Router();

// router.get("/", getAllProducts);
// router.post("/", createProduct);
// router.delete("/:_id", deleteProductById);
// router.get("/category/:categoryId", getProductsByCategory);
// router.get("/:_id", getProductById);
// router.put("/:_id", editProductById);
// router.get("/flash-sale", getFlashSaleProducts);

// export default router;

import express from "express";
import { 
  getAllProducts, 
  createProduct, 
  deleteProductById, 
  getProductsByCategory, 
  getProductById, 
  editProductById,
  getFlashSaleProducts 
} from "../controllers/products_controllers.js";

const router = express.Router();

// ✅ Route Flash Sale phải đặt TRƯỚC route có "/:_id"
router.get("/flash-sale", getFlashSaleProducts);

router.get("/", getAllProducts);
router.post("/", createProduct);

router.get("/category/:categoryId", getProductsByCategory);

router.get("/:_id", getProductById);
router.put("/:_id", editProductById);
router.delete("/:_id", deleteProductById);

export default router;
