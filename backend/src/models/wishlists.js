import mongoose from "mongoose";

const WishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", //Map đến collection users
      required: true, // bắt buộc biết wishlist của user nào
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",// Map đến collection products
      }
    ],
  },
  {
    timestamps: true, // tự động tạo createdAt, updatedAt
  }
);

export default mongoose.model("Wishlist", WishlistSchema);
