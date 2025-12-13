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
    watchCaseSize: { type: String, trim: true },
    watchBandSize: { type: String, trim: true },
    watchBandMaterial: { type: String, trim: true },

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
  isActive: { type: Boolean, default: true },
});

// Auto calculate final price
VariantSchema.pre("save", function (next) {
  this.finalPrice = Math.round(this.price * (1 - this.discountPercent / 100));
  next();
});

// ===================================
// SPECIFICATIONS (THÔNG SỐ KỸ THUẬT) – ĐÃ BỔ SUNG ĐẦY ĐỦ PHỤ KIỆN
// ===================================
const SpecificationSchema = new mongoose.Schema({
  // ===== PHONE / iPAD / MAC =====
  screen: String,
  chipset: String,
  battery: String,
  camera: String,
  Colors: [{ type: String }],
  Storages: [{ type: String }],

  // ===== APPLE WATCH =====
  watchCaseSize: [{ type: String }],        // 41mm, 45mm, 49mm
  watchChipset: String,
  watchDisplay: String,
  watchWaterResistance: String,             // 50m, IP6X
  watchBandMaterial: [{ type: String }],    // Fluoroelastomer, Leather, Milanese...
  watchColors: [{ type: String }],

  // ===== AIRPODS =====
  airpodsChip: String,                      // H2, H1
  waterResistance: String,                  // IPX4, IP54
  batteryLife: String,                      // 6 giờ + 30 giờ với hộp
  spatialAudio: String,
  anc: String,                              // Có/Không
  airpodsColors: [{ type: String }],

  // ===== APPLE PENCIL =====
  pencilGeneration: String,                 // 2nd Gen, USB-C
  charging: String,                         // Không dây, USB-C
  pencilFeatures: [{ type: String }],       // Tilt, Pressure, Hover
  compatibility: [{ type: String }],

  // ===== MAC MINI / MAC STUDIO =====
  macChip: String,
  macRAM: [{ type: String }],
  macSSD: [{ type: String }],
  macPorts: [{ type: String }],
  macGPU: String,

  // ===== MÀN HÌNH (MONITOR) =====
  monitorSize: [{ type: String }],          
  resolution: [{ type: String }],           // 5K, 6K
  panelType: [{ type: String }],            // mini-LED, Retina
  refreshRate: [{ type: String }],          // 60Hz, 120Hz
  brightness: String,                       // 1000 nits, 1600 nits
  ports: [{ type: String }],

  // ===================================
  // ===== PHỤ KIỆN APPLE – MỚI THÊM ĐẦY ĐỦ =====
  // ===================================
  accessoryType: { type: String, trim: true },                    // Củ sạc, Dây sạc, Ốp lưng, Kính cường lực, Sạc dự phòng, MagSafe...
  
  // Sạc & Cáp
  power: { type: String, trim: true },                            // 20W, 35W, 70W, 140W, 240W
  chargingStandard: { type: String, trim: true },                 // PD 3.1, PD 3.0, GaN III, PPS
  ports: { type: String, trim: true },                            // USB-C x1, USB-C x2, USB-A + USB-C
  cableLength: { type: String, trim: true },                      // 1m, 2m, Không áp dụng
  cableType: { type: String, trim: true },                        // USB-C to USB-C, USB-C to Lightning, Thunderbolt 4

  // Chất liệu & Thiết kế
  material: { type: String, trim: true },                         // Dây bện nylon, Silicone, Nhôm anodized, Da thật
  certification: { type: String, trim: true },                   // MFi Certified, MagSafe chính hãng, Apple Chính hãng
  compatibleWith: { type: String, trim: true },                   // iPhone 15/14/13, iPad Pro, MacBook Pro/Air

  // Màu sắc phụ kiện
  accessoryColors: [{ type: String }],                            // Trắng, Đen, Trong suốt, Sierra Blue, Midnight...

  // Tính năng nổi bật
  fastCharging: { type: Boolean, default: false },               // Có hỗ trợ sạc nhanh không
  magnetic: { type: Boolean, default: false },                   // MagSafe / Tương thích MagSafe
  foldablePlug: { type: Boolean, default: false },               // Củ sạc gập được
  multiDeviceCharging: { type: Boolean, default: false },       // Sạc nhiều thiết bị cùng lúc
  overheatProtection: { type: Boolean, default: false },        // Bảo vệ quá nhiệt

  // Ghi chú thêm (hiển thị nổi bật)
  note: { type: String, trim: true },                            // Ví dụ: "Sạc 140W chính hãng", "Dây bện siêu bền", "Ốp trong suốt không ố vàng"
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
      required: true,
    },

    images: [{ type: String }],

    flashSale: {
      isActive: { type: Boolean, default: false },
      discountPercent: { type: Number, min: 0, max: 100 },
      endTime: Date,
    },

    specifications: SpecificationSchema,
    variants: [VariantSchema],

    metaTitle: String,
    metaDescription: String,

    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: Tổng tồn kho
// ProductSchema.virtual("totalStock").get(function () {
//   return this.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
// });

// Virtual: Giá thấp nhất & cao nhất (sau giảm giá)
ProductSchema.virtual("minPrice").get(function () {
  if (!this.variants?.length) return this.basePrice;
  const prices = this.variants
    .filter(v => v.isActive !== false)
    .map(v => v.finalPrice || v.price);
  return prices.length ? Math.min(...prices) : this.basePrice;
});

ProductSchema.virtual("maxPrice").get(function () {
  if (!this.variants?.length) return this.basePrice;
  const prices = this.variants
    .filter(v => v.isActive !== false)
    .map(v => v.finalPrice || v.price);
  return prices.length ? Math.max(...prices) : this.basePrice;
});

// Index tìm kiếm
ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ category: 1 });
ProductSchema.index({ name: "text", "specifications.note": "text" });

export default mongoose.model("Product", ProductSchema);