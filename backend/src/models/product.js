// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     sku: { type: String, required: true, unique: true },
//     price: { type: Number, required: true },
//     stock: { type: Number, default: 0 },
//     description: { type: String },
//     imageUrl: { type: [String] },

//     // map tới Category
//     category: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       required: true,
//     },

//     // Bật/tắt Flash Sale
//     isFlashSale: {
//       type: Boolean,
//       default: false,
//     },
//     flashSalePrice: { type: Number },
    
//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { versionKey: false }
// );

// const Product = mongoose.model("Product", productSchema);
// export default Product;


import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    description: { type: String },
    imageUrl: { type: [String] },

    // map tới Category
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // Bật/tắt Flash Sale
    isFlashSale: {
      type: Boolean,
      default: false,
    },
    flashSalePrice: { type: Number },

    // ✅ Thông số kỹ thuật thiết bị Apple
    specifications: {
      screen: { type: String },       // màn hình
      resolution: { type: String },   // độ phân giải
      chip: { type: String },         // Apple Axx / M series
      ram: { type: String },          // 4GB / 8GB / 16GB...
      storage: { type: String },      // 64GB / 128GB / 256GB...
      battery: { type: String },      // dung lượng / thời gian sử dụng
      camera: { type: String },       // 48MP / 12MP (Ultra wide)
      frontCamera: { type: String },  // camera selfie
      refreshRate: { type: String },  // 60Hz / 120Hz ProMotion
      material: { type: String },     // Nhôm / Titan / Kính
      waterproof: { type: String },   // IP68 / IPX7
      weight: { type: String },       // 171g, 1.4kg...
      size: { type: String },         // kích thước tổng thể
      connectivity: { type: String }, // WiFi 6E, 5G, Bluetooth 5.3
      os: { type: String },           // iOS / macOS / watchOS
      color: { type: [String] },      // danh sách màu
      year: { type: Number },         // năm phát hành
      airpods: {
        driver: { type: String },       // driver âm thanh
        noiseCancel: { type: String },  // ANC
        batteryLife: { type: String },  // thời lượng pin
        charging: { type: String },     // sạc MagSafe/Lightning/USB-C
      },
      macbook: {
        gpu: { type: String },
        ports: { type: [String] },      // Thunderbolt 4, HDMI…
      },
      watch: {
        size: { type: String },         // 40mm / 44mm
        features: { type: [String] },   // SpO2, ECG...
      }
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
