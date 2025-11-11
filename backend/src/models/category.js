// import mongoose from "mongoose";

// const categorySchema = new mongoose.Schema(
//   {
//     category_name: {
//       type: String,
//       required: true,
//       trim: true,
//       unique: true,
//     },
//     description: {
//       type: String,
//       default: "",
//       trim: true,
//     },
//     slug: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//     },

//     products: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Product", // map bảng Product
//       },
//     ],

//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { versionKey: false }
// );

// const Category = mongoose.model("Category", categorySchema);
// export default Category;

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
    img: {
      type: String, // lưu URL hoặc đường dẫn ảnh
      default: "https://via.placeholder.com/180", // ảnh mặc định nếu chưa có
      trim: true,
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product", // map bảng Product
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
