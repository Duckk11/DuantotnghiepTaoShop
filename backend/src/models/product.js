import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    stock: { type: Number, default: 0 },
    imageUrl: { type: [String] },
    description: { type: String },
  },
  { versionKey: false }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
