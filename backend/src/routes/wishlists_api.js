import express from "express";
import { createWishlist, getAllWishlists,DELETE} from "../controllers/wishlists_controller.js";
const router = express.Router();

// Route to create a new wishlist
router.post("/", createWishlist);

// Route to get all wishlists for the authenticated user
router.get("/", getAllWishlists);

// Route to remove a product from the wishlist
router.delete("/remove/:productId", DELETE);

export default router;