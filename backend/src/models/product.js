


// models/product.js
import mongoose from "mongoose";

// ===================================
// VARIANT SCHEMA (DÙNG CHUNG CHO MỌI LOẠI SP)
// ===================================
const VariantSchema = new mongoose.Schema({
  attributes: {
    // ===== PHONE / TABLET / MAC =====
    color: { type: String, trim: true },
    storage: { type: String, trim: true },

    // ===== APPLE WATCH =====
    watchCaseSize: { type: String, trim: true },   // 41mm, 45mm
    watchBandSize: { type: String, trim: true },   // S / M / L
    watchBandMaterial: { type: String, trim: true }, // dây Silicon / Nylon / Milanese

    // ===== MONITOR =====
    monitorSize: { type: String, trim: true },

    // ===== AIRPODS =====
    airpodsColor: { type: String, trim: true },
  },

  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },

  discountPercent: { type: Number, default: 0, min: 0, max: 100 },
  finalPrice: { type: Number },

  images: [{ type: String }],
  isActive: { type: Boolean, default: true }
});

// Auto calculate final price
VariantSchema.pre("save", function (next) {
  this.finalPrice = Math.round(
    this.price * (1 - this.discountPercent / 100)
  );
  next();
});


// ===================================
// SPECIFICATIONS (THÔNG SỐ KỸ THUẬT)
// ===================================
const SpecificationSchema = new mongoose.Schema({
  // ===== PHONE / TABLET / MAC =====
  screen: String,
  chipset: String,
  battery: String,
  camera: String,
  Colors: [{ type: String }],
  Storages: [{ type: String }],

  // ==========================
  // ===== APPLE WATCH ========
  // ==========================
  watchCaseSize: [{ type: String }],       // [41mm, 45mm]
  watchBandSize: [{ type: String }],       // [S, M, L]
  watchBandMaterial: [{ type: String }],   // [Silicon, Nylon, Milanese]
  watchCaseMaterial: [{ type: String }],   // Nhôm / Thép / Titan

  watchChipset: { type: String, trim: true }, // Apple S9, S8
  watchConnectivity: [{ type: String }],      // WiFi, Bluetooth 5.3, GPS

  // NEW: Màn hình đồng hồ
watchDisplay: { type: String, trim: true }, // LTPO OLED Retina,
watchColors: [{ type: String }],
  // ===== APPLE PENCIL =====
  pencilVersion: String,
  pencilCompatibility: [{ type: String }],
  pencilFeatures: [{ type: String }],

  // ===== MAC MINI =====
  macChip: String,
  macRAM: [{ type: String }],
  macSSD: [{ type: String }],
  macPorts: [{ type: String }],
  macGPU: String,

  // ===== MÀN HÌNH (MONITOR) =====
  monitorSize: [{ type: String }],         // 24", 27", 32"
  monitorResolution: [{ type: String }],   // 2K / 4K / 5K
  monitorRefreshRate: [{ type: String }],  // 60Hz / 120Hz
  monitorPanel: [{ type: String }],        // IPS / OLED
  monitorBrightness: String,
  monitorPorts: [{ type: String }],

  // ===== AIRPODS =====
  airpodsModel: String,
  airpodsChip: String,
  airpodsFeatures: [{ type: String }],
  airpodsColors: [{ type: String }],
  airpodsCaseType: [{ type: String }],
});


// ===================================
// PRODUCT SCHEMA
// ===================================
const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },

    description: String,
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

// SUM STOCK
ProductSchema.virtual("totalStock").get(function () {
  return this.variants.reduce((sum, v) => sum + v.stock, 0);
});

// AUTO-SET MIN/MAX PRICE
ProductSchema.pre("save", function (next) {
  if (this.variants?.length > 0) {
    const active = this.variants.filter(v => v.isActive !== false);
    const prices = active.map(v => v.finalPrice || v.price);
    this.minPrice = prices.length ? Math.min(...prices) : 0;
    this.maxPrice = prices.length ? Math.max(...prices) : 0;
  }
  next();
});

// INDEX
ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ category: 1 });
ProductSchema.index({ name: "text" });

export default mongoose.model("Product", ProductSchema);
