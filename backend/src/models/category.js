import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    category_name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    // 🔗 Danh sách sản phẩm thuộc category này
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product", // Liên kết tới bảng Product
      },
    ],

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
