// // import express from "express";
// // import { getAllProducts, createProduct, deleteProductById, getProductsByCategory, getProductById, editProductById,getFlashSaleProducts } from "../controllers/products_controllers.js";

// // const router = express.Router();

// // router.get("/", getAllProducts);
// // router.post("/", createProduct);
// // router.delete("/:_id", deleteProductById);
// // router.get("/category/:categoryId", getProductsByCategory);
// // router.get("/:_id", getProductById);
// // router.put("/:_id", editProductById);
// // router.get("/flash-sale", getFlashSaleProducts);

// // export default router;

// import express from "express";
// import { 
//   getAllProducts, 
//   createProduct, 
//   deleteProductById, 
//   getProductsByCategory, 
//   getProductById, 
//   editProductById,
//   getFlashSaleProducts 
// } from "../controllers/products_controllers.js";
// import { upload } from "../middleware/upload.js"
// const router = express.Router();

// // ✅ Route Flash Sale phải đặt TRƯỚC route có "/:_id"
// router.get("/flash-sale", getFlashSaleProducts);

// router.get("/", getAllProducts);
// router.post("/", createProduct);

// // upload.array("images", 10) => nhận tối đa 10 file, key là "images"
// router.post("/products", upload.array("images", 10), createProduct);
// router.get("/category/:categoryId", getProductsByCategory);

// router.get("/:_id", getProductById);
// router.put("/:_id", editProductById);
// router.delete("/:_id", deleteProductById);

// export default router;

import express from "express";
import {
  getAllProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  editProductById,
  deleteProductById,
  getProductsByCategory,
  getFlashSaleProducts,
  getRelatedProductsByCategory
} from "../controllers/products_controllers.js";

const router = express.Router();

// Flash sale phải đứng trước các route động
router.get("/flash-sale", getFlashSaleProducts);

// Các route chính
router.get("/", getAllProducts);
router.get("/category/:categoryId", getProductsByCategory);
router.get("/slug/:slug", getProductBySlug);
router.get("/:_id", getProductById);

router.post("/", createProduct);        // formidable xử lý trong controller
router.put("/:_id", editProductById);
router.delete("/:_id", deleteProductById);
router.get("/:id/related", getRelatedProductsByCategory);

export default router;