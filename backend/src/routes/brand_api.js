import express from "express";
import { getAllBrands } from "../controllers/brand_controller.js";

const router = express.Router();

// API: GET /api/brands
router.get("/", getAllBrands);

export default router;
