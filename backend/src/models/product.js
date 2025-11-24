


// // models/product.js
// import mongoose from "mongoose";

// const VariantSchema = new mongoose.Schema({
//   attributes: {
//     color: { type: String, required: true, trim: true },
//     storage: { type: String, required: true, trim: true },
//     // Dễ mở rộng: ram, size, etc.
//   },
//   // sku: { type: String, required: false, unique: true, trim: true },
//   price: { type: Number, required: true, min: 0 },
//   stock: { type: Number, required: true, min: 0, default: 0 },

//   discountPercent: { type: Number, default: 0, min: 0, max: 100 },
//   finalPrice: { type: Number }, // Sẽ tính tự động

//   images: [{ type: String }], // Ảnh riêng của variant (màu khác nhau)
//   isActive: { type: Boolean, default: true }
// });

// // Tự động tính finalPrice
// VariantSchema.pre("save", function (next) {
//   this.finalPrice = Math.round(this.price * (1 - this.discountPercent / 100));
//   next();
// });

// const SpecificationSchema = new mongoose.Schema({
//   screen: String,
//   chipset: String,
//   battery: String,
//   camera: String,
//   Colors: [{ type: String }],
//   Storages: [{ type: String }]
// });

// const ProductSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     slug: { type: String, required: true, unique: true, trim: true },
//     description: { type: String },
//     shortDescription: String,

//     // Giá sản phẩm chính (có thể dùng làm giá khởi điểm)
//     basePrice: { type: Number, default: 0 },

//     // Danh mục
//     category: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       required: true
//     },

//     // Hình ảnh chung
//     images: [{ type: String }],

//     // Flash Sale cho toàn sản phẩm (nếu có)
//     flashSale: {
//       isActive: { type: Boolean, default: false },
//       discountPercent: { type: Number, min: 0, max: 100 },
//       endTime: Date
//     },

//     specifications: SpecificationSchema,

//     // Tất cả variant
//     variants: [VariantSchema],

//     // SEO
//     metaTitle: String,
//     metaDescription: String,

//     isActive: { type: Boolean, default: true },
//     isFeatured: { type: Boolean, default: false }
//   },
//   {
//     timestamps: true,
//     toJSON: { virtuals: true },
//     toObject: { virtuals: true }
//   }
// );

// // Virtual: tổng stock
// ProductSchema.virtual("totalStock").get(function () {
//   return this.variants.reduce((sum, v) => sum + v.stock, 0);
// });

// // Tự động cập nhật giá min/max từ các variant
// ProductSchema.pre("save", function (next) {
//   if (this.variants?.length > 0) {
//     const activeVariants = this.variants.filter(v => v.isActive !== false);
//     const prices = activeVariants.map(v => v.finalPrice || v.price);
//     this.minPrice = prices.length ? Math.min(...prices) : 0;
//     this.maxPrice = prices.length ? Math.max(...prices) : 0;
//   }
//   next();
// });

// // Index tìm kiếm nhanh
// ProductSchema.index({ slug: 1 }, { unique: true });
// ProductSchema.index({ category: 1 });
// // ProductSchema.index({ "variants.sku": 1 }, { unique: true, sparse: true });
// ProductSchema.index(
//   { "variants.sku": 1 },
//   { unique: true, sparse: true, background: true }
// );
// ProductSchema.index({ name: "text" });

// export default mongoose.model("Product", ProductSchema);

// models/product.js
import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  attributes: {
    color: { type: String, required: true, trim: true },
    storage: { type: String, required: true, trim: true }
  },

  // ❌ Không còn sku — variant không cần SKU
  // sku: { type: String, required: false, unique: true, trim: true },

  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },

  discountPercent: { type: Number, default: 0, min: 0, max: 100 },
  finalPrice: { type: Number }, // auto calculate

  images: [{ type: String }],
  isActive: { type: Boolean, default: true }
});

// Auto calculate final price
VariantSchema.pre("save", function (next) {
  this.finalPrice = Math.round(this.price * (1 - this.discountPercent / 100));
  next();
});

// Specifications
const SpecificationSchema = new mongoose.Schema({
  screen: String,
  chipset: String,
  battery: String,
  camera: String,
  Colors: [{ type: String }],
  Storages: [{ type: String }]
});

// Product Schema
const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String },
    shortDescription: String,

    basePrice: { type: Number, default: 0 },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    images: [{ type: String }],

    flashSale: {
      isActive: { type: Boolean, default: false },
      discountPercent: { type: Number, min: 0, max: 100 },
      endTime: Date
    },

    specifications: SpecificationSchema,

    variants: [VariantSchema],

    metaTitle: String,
    metaDescription: String,

    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Virtual stock sum
ProductSchema.virtual("totalStock").get(function () {
  return this.variants.reduce((sum, v) => sum + v.stock, 0);
});

// Auto update min/max price
ProductSchema.pre("save", function (next) {
  if (this.variants?.length > 0) {
    const activeVariants = this.variants.filter(v => v.isActive !== false);
    const prices = activeVariants.map(v => v.finalPrice || v.price);
    this.minPrice = prices.length ? Math.min(...prices) : 0;
    this.maxPrice = prices.length ? Math.max(...prices) : 0;
  }
  next();
});

// Indexes
ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ category: 1 });
ProductSchema.index({ name: "text" });

// ❌ Bỏ index unique sku để tránh duplicate key
// ProductSchema.index({ "variants.sku": 1 }, { unique: true, sparse: true });

export default mongoose.model("Product", ProductSchema);
