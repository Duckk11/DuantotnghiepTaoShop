import express from "express";
import { createWishlist, getAllWishlists} from "../controllers/wishlists_controller.js";
const router = express.Router();

// Route to create a new wishlist
router.post("/", createWishlist);

// Route to get all wishlists for the authenticated user
router.get("/", getAllWishlists);
export default router;