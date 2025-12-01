// import express from "express";
// import { getAllBaiviet, createBaiviet, deleteBaivietById, editBaivietById, getBaivietById } from "../controllers/baiviet.controller.js";

// const router = express.Router();

// router.get("/", getAllBaiviet);
// router.post("/", createBaiviet);
// router.delete("/:id", deleteBaivietById);
// router.put("/:id", editBaivietById);
// router.get("/:id", getBaivietById);

// export default router;

// src/routes/baiviet_api.js
import express from "express";
import multer from "multer";
import path from "path";
import { 
  getAllBaiviet, 
  createBaiviet, 
  deleteBaivietById,
  getBaivietById ,
  updateBaiviet
} from "../controllers/baiviet.controller.js"; // ĐÚNG TÊN + ĐÚNG ĐƯỜNG DẪN

const router = express.Router();

// Cấu hình multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads/temp"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Upload nhiều field
const uploadFields = upload.fields([
  { name: "thumbnail", maxCount: 1 },
  { name: "images", maxCount: 2 }
]);

router.get("/", getAllBaiviet);
router.get("/:id", getBaivietById);
router.post("/", uploadFields, createBaiviet);
router.delete("/:id", deleteBaivietById);
router.put("/:id", uploadFields, updateBaiviet);
export default router;