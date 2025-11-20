

// import mongoose from "mongoose";

// /* -----------------------------------------------------------
//    Variant Schema
//    → Đây là mô tả cho từng phiên bản sản phẩm (màu / dung lượng / RAM...)
//    → Mỗi variant có giá, stock và SKU riêng
// ----------------------------------------------------------- */
// const variantSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true }, // Tên hiển thị: "128GB - Black"
//     price: { type: Number, required: true }, // Giá riêng cho variant
//     stock: { type: Number, default: 0 }, // Số lượng tồn kho riêng
//     sku: { type: String }, // SKU riêng (không bắt buộc)
//     color: { type: String }, // Ví dụ: Black, White
//     storage: { type: String }, // Ví dụ: 64GB, 128GB
//     ram: { type: String }, // Ví dụ: 4GB, 8GB
//   },
//   { _id: true } // Mỗi variant tự sinh ID riêng
// );

// /* -----------------------------------------------------------
//    Product Schema
//    → Mô tả sản phẩm chính
//    → Bao gồm thông tin cơ bản, flash sale và specifications
// ----------------------------------------------------------- */
// const productSchema = new mongoose.Schema(
//   {
//     // Tên sản phẩm
//     name: { type: String, required: true },

//     // SKU mặc định của sản phẩm (không trùng nhau)
//     sku: { type: String, required: true, unique: true },

//     // Giá mặc định nếu không chọn variant
//     price: { type: Number, required: true },

//     // Tồn kho tổng (nếu không dùng variant)
//     stock: { type: Number, default: 0 },

//     // Mô tả sản phẩm
//     description: { type: String },

//     // Danh sách ảnh sản phẩm
//     imageUrl: { type: [String] },

//     /* -------------------------------------------------------
//        Liên kết Category bằng ObjectId
//        → Mỗi sản phẩm phải thuộc 1 danh mục
//     --------------------------------------------------------- */
//     category: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Category",
//       required: true,
//     },

//     /* -------------------------------------------------------
//        Flash Sale
//        → Cho phép bật/tắt flash sale và đặt giá sale
//     --------------------------------------------------------- */
//     isFlashSale: {
//       type: Boolean,
//       default: false,
//     },
//     flashSalePrice: { type: Number },

//     /* -------------------------------------------------------
//        Variants - BIẾN THỂ SẢN PHẨM
//        → Danh sách các phiên bản của sản phẩm
//        → Khi frontend chọn variant → giá & stock thay đổi
//     --------------------------------------------------------- */
//     variants: [variantSchema],

//     /* -------------------------------------------------------
//        Specifications - thông số kỹ thuật
//        → Dùng cho sản phẩm thuộc hệ sinh thái Apple
//        → Ổn định và có thể mở rộng thêm
//     --------------------------------------------------------- */
//     specifications: {
//       screen: { type: String },
//       resolution: { type: String },
//       chip: { type: String },
//       ram: { type: String },
//       storage: { type: String },
//       battery: { type: String },
//       camera: { type: String },
//       frontCamera: { type: String },
//       refreshRate: { type: String },
//       material: { type: String },
//       waterproof: { type: String },
//       weight: { type: String },
//       size: { type: String },
//       connectivity: { type: String },
//       os: { type: String },
//       color: { type: [String] }, // danh sách màu
//       year: { type: Number },    // năm ra mắt

//       // Thông số riêng cho AirPods
//       airpods: {
//         driver: { type: String },
//         noiseCancel: { type: String },
//         batteryLife: { type: String },
//         charging: { type: String },
//       },

//       // Thông số riêng cho Macbook
//       macbook: {
//         gpu: { type: String },
//         ports: { type: [String] },
//       },

//       // Thông số riêng cho Apple Watch
//       watch: {
//         size: { type: String },
//         features: { type: [String] },
//       }
//     },

//     /* -------------------------------------------------------
//        createdAt - thời gian sản phẩm được tạo
//     --------------------------------------------------------- */
//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { versionKey: false }
// );

// // Xuất model Product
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
