

//   // src/controllers/products_controllers.js
// import path from "path";
// import { fileURLToPath } from "url";
// import fs from "fs";
// import mongoose from "mongoose";
// import Product from "../models/product.js";
// import formidable from "formidable";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const uploadDir = path.join(__dirname, "../../public/uploads/products");
// fs.mkdirSync(uploadDir, { recursive: true });

// const form = formidable({
//   uploadDir,
//   keepExtensions: true,
//   maxFileSize: 20 * 1024 * 1024,
//   multiples: true,
//   filename: (name, ext) =>
//     `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`,
// });

// // ==================== UTILS ====================
// const formatVND = (price) =>
//   (typeof price !== "number" || isNaN(price))
//     ? "0đ"
//     : Math.round(price).toLocaleString("vi-VN") + "đ";

// const calculateFinalPrice = (price, discountPercent = 0, flashDiscount = 0) => {
//   const totalDiscount = flashDiscount > 0 ? flashDiscount : discountPercent;
//   if (totalDiscount <= 0 || totalDiscount >= 100) return price;
//   return Math.round(price * (1 - totalDiscount / 100));
// };

// const formatVariant = (variant, flashDiscount = 0) => {
//   const effectiveDiscount = flashDiscount > 0 ? flashDiscount : variant.discountPercent || 0;
//   const finalPrice = calculateFinalPrice(variant.price, variant.discountPercent, flashDiscount);
//   return {
//     _id: variant._id.toString(),
//     color: variant.attributes?.color || "Default",
//     storage: variant.attributes?.storage || "Default",
//     sku: variant.sku || "",
//     price: formatVND(variant.price),
//     originalPrice: effectiveDiscount > 0 ? formatVND(variant.price) : null,
//     discountPercent: effectiveDiscount,
//     finalPrice: formatVND(finalPrice),
//     rawFinalPrice: finalPrice,
//     stock: variant.stock || 0,
//     images: variant.images || [],
//     isActive: variant.isActive !== false,
//   };
// };

// const formatProductResponse = (product) => {
//   const now = new Date();
//   const flashActive = product.flashSale?.isActive && product.flashSale.endTime > now;
//   const flashDiscount = flashActive ? product.flashSale.discountPercent || 0 : 0;
//   const activeVariants = (product.variants || []).filter(v => v.isActive !== false);
//   const formattedVariants = activeVariants.map(v => formatVariant(v, flashDiscount));
//   const hasDiscount = flashDiscount > 0 || activeVariants.some(v => (v.discountPercent || 0) > 0);

//   const prices = activeVariants.map(v => v.price);
//   const minPrice = prices.length ? Math.min(...prices) : 0;
//   const maxPrice = prices.length ? Math.max(...prices) : 0;

//   return {
//     _id: product._id.toString(),
//     name: product.name?.trim() || "Không tên",
//     slug: product.slug,
//     basePrice: formatVND(product.basePrice || 0),
//     minPrice: formatVND(minPrice),
//     maxPrice: formatVND(maxPrice),
//     priceRange: minPrice === maxPrice ? formatVND(minPrice) : `${formatVND(minPrice)} - ${formatVND(maxPrice)}`,
//     images: product.images || [],
//     description: product.description || "",
//     shortDescription: product.shortDescription || "",
//     category: product.category,
//     specifications: product.specifications || {},
//     totalStock: product.totalStock || activeVariants.reduce((s, v) => s + (v.stock || 0), 0),
//     variants: formattedVariants.length > 0 ? formattedVariants : null,
//     flashSale: flashActive ? {
//       isActive: true,
//       discountPercent: product.flashSale.discountPercent,
//       endTime: product.flashSale.endTime,
//     } : null,
//     isFlashSale: hasDiscount,
//     createdAt: product.createdAt,
//     updatedAt: product.updatedAt,
//   };
// };

// const formatProducts = (products) => products.map(formatProductResponse);

// // ==================== HELPER ĐỌC FIELD ====================
// const getField = (fields, key) => {
//   const val = fields[key];
//   return Array.isArray(val) ? val[0] : val;
// };

// // ==================== UPLOAD ẢNH CHUNG (CHÍNH + VARIANT) ====================
// const processImages = async (files, oldImages = []) => {
//   const imagePaths = oldImages.slice();

//   // Ảnh chính
//   if (files.images) {
//     const imgs = Array.isArray(files.images) ? files.images : [files.images];
//     imgs.forEach(file => {
//       if (file && file.filepath) {
//         const newPath = `/uploads/products/${path.basename(file.filepath)}`;
//         imagePaths.push(newPath);
//       }
//     });
//   }

//   // Ảnh variant theo index
//   Object.keys(files).forEach(key => {
//     if (key.startsWith("variantImages[")) {
//       const idx = key.match(/\[(\d+)\]/)?.[1];
//       if (idx !== undefined) {
//         const variantFiles = Array.isArray(files[key]) ? files[key] : [files[key]];
//         variantFiles.forEach(file => {
//           if (file && file.filepath) {
//             const newPath = `/uploads/products/${path.basename(file.filepath)}`;
//             // Gắn vào variant tương ứng sau
//           }
//         });
//       }
//     }
//   });

//   return imagePaths;
// };

// // ==================== CREATE PRODUCT – HOÀN CHỈNH ====================
// export const createProduct = (req, res) => {
//   console.log("=== TẠO SẢN PHẨM MỚI ===");

//   form.parse(req, async (err, fields, files) => {
//     if (err) {
//       console.error("Formidable lỗi:", err);
//       return res.status(500).json({ success: false, message: "Lỗi upload file" });
//     }

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const name = (getField(fields, "name") || "").trim();
//       const slug = (getField(fields, "slug") || "").trim().toLowerCase().replace(/\s+/g, "-");
//       const category = getField(fields, "category");

//       console.log("Tên:", name);
//       console.log("Slug:", slug);
//       console.log("Category ID:", category);

//       if (!name || !slug || !category) {
//         return res.status(400).json({ success: false, message: "Thiếu tên, slug hoặc danh mục" });
//       }

//       if (await Product.exists({ slug })) {
//         return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
//       }

//       // Đọc variants từ JSON string (frontend mới)
//       let rawVariants = [];
//       const variantsJson = getField(fields, "variants");
//       if (variantsJson) {
//         try {
//           rawVariants = JSON.parse(variantsJson);
//           console.log(`Nhận được ${rawVariants.length} variant từ JSON`);
//         } catch (e) {
//           return res.status(400).json({ success: false, message: "Dữ liệu variants không hợp lệ" });
//         }
//       }

//       if (rawVariants.length === 0) {
//         return res.status(400).json({ success: false, message: "Phải có ít nhất 1 phiên bản" });
//       }

//       // Tạo variants + sinh SKU
//       const variants = rawVariants.map((v, idx) => {
//         const color = (v.attributes?.color || "default").trim();
//         const storage = (v.attributes?.storage || "default").trim();
//         const colorSlug = color.toLowerCase().replace(/\s+/g, "-");
//         const storageSlug = storage.toLowerCase().replace(/\s+/g, "-");
//         const sku = `${slug}-${colorSlug}-${storageSlug}`.toUpperCase();

//         console.log(`Variant ${idx + 1}: ${color} + ${storage} → SKU: ${sku}`);

//         return {
//           attributes: { color, storage },
//           sku,
//           price: Math.max(1, Number(v.price) || 0),
//           stock: Math.max(0, Number(v.stock) || 0),
//           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
//           images: [],
//           isActive: true,
//         };
//       });

//       // Flash Sale
//       const flashActive = getField(fields, "flashSale[isActive]") === "true";

//       // Tạo sản phẩm
//       const productData = {
//         name,
//         slug,
//         category,
//         basePrice: Number(getField(fields, "basePrice") || 0),
//         shortDescription: getField(fields, "shortDescription") || "",
//         description: getField(fields, "description") || "",
//         specifications: JSON.parse(getField(fields, "specifications") || "{}"),
//         variants,
//         images: [], // sẽ cập nhật sau
//         flashSale: flashActive
//           ? {
//               isActive: true,
//               discountPercent: Math.min(90, Math.max(0, Number(getField(fields, "flashSale[discountPercent]")) || 0)),
//               endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
//             }
//           : { isActive: false },
//         metaTitle: getField(fields, "metaTitle") || name,
//         metaDescription: getField(fields, "metaDescription") || getField(fields, "shortDescription") || name,
//       };

//       const newProduct = await Product.create([productData], { session });
//       console.log("Tạo sản phẩm thành công trong DB!");

//       // Xử lý ảnh sau khi có _id (nếu cần)
//       // (Bạn có thể thêm logic lưu ảnh variant theo index ở đây)

//       await session.commitTransaction();
//       console.log("=== TẠO SẢN PHẨM THÀNH CÔNG 100% ===");

//       const result = await Product.findOne({ slug }).populate("category").lean();
//       res.status(201).json({
//         success: true,
//         message: "Tạo sản phẩm thành công!",
//         data: formatProductResponse(result),
//       });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error("LỖI TẠO SẢN PHẨM:", error.message);
//       res.status(error.message?.includes("E11000") ? 409 : 500).json({
//         success: false,
//         message: error.message?.includes("E11000")
//           ? "SKU bị trùng (đã tồn tại màu + dung lượng này)"
//           : error.message || "Lỗi server",
//       });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== CẬP NHẬT SẢN PHẨM ====================
// export const editProductById = (req, res) => {
//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ success: false, message: "Lỗi upload" });

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const product = await Product.findById(req.params._id);
//       if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

//       const newSlug = (getField(fields, "slug") || product.slug).trim().toLowerCase().replace(/\s+/g, "-");

//       let variants = product.variants;

//       const variantsJson = getField(fields, "variants");
//       if (variantsJson) {
//         const raw = JSON.parse(variantsJson);
//         variants = raw.map(v => {
//           const color = (v.attributes?.color || "").trim();
//           const storage = (v.attributes?.storage || "").trim();
//           const sku = `${newSlug}-${color.toLowerCase().replace(/\s+/g, "-")}-${storage.toLowerCase().replace(/\s+/g, "-")}`.toUpperCase();
//           return {
//             attributes: { color, storage },
//             sku,
//             price: Number(v.price) || 0,
//             stock: Number(v.stock) || 0,
//             discountPercent: Number(v.discountPercent) || 0,
//             images: [],
//             isActive: true,
//           };
//         });
//       }

//       const updateData = {
//         name: getField(fields, "name") || product.name,
//         slug: newSlug,
//         basePrice: Number(getField(fields, "basePrice") || product.basePrice),
//         shortDescription: getField(fields, "shortDescription") || product.shortDescription,
//         description: getField(fields, "description") || product.description,
//         specifications: JSON.parse(getField(fields, "specifications") || "{}"),
//         variants,
//         flashSale: getField(fields, "flashSale[isActive]") === "true"
//           ? {
//               isActive: true,
//               discountPercent: Number(getField(fields, "flashSale[discountPercent]")) || 0,
//               endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
//             }
//           : { isActive: false },
//       };

//       const updated = await Product.findByIdAndUpdate(
//         req.params._id,
//         updateData,
//         { new: true, runValidators: true, session }
//       ).populate("category").lean();

//       await session.commitTransaction();
//       res.json({ success: true, message: "Cập nhật thành công", data: formatProductResponse(updated) });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error("Lỗi cập nhật:", error);
//       res.status(500).json({ success: false, message: error.message || "Lỗi server" });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== CÁC CONTROLLER KHÁC (GIỮ NGUYÊN) ====================
// export const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ isActive: true }).populate("category").lean();
//     res.json({ success: true, count: products.length, data: formatProducts(products) });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const deleteProductById = async (req, res) => {
//   try {
//     const product = await Product.findByIdAndUpdate(req.params._id, { isActive: false }, { new: true });
//     if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy" });
//     res.json({ success: true, message: "Xóa thành công" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const getProductById = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params._id).populate("category").lean();
//     if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
//     res.json({ success: true, data: formatProductResponse(product) });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const getProductBySlug = async (req, res) => {
//   try {
//     const product = await Product.findOne({ slug: req.params.slug }).populate("category").lean();
//     if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
//     res.json({ success: true, data: formatProductResponse(product) });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const getProductsByCategory = async (req, res) => {
//   try {
//     const products = await Product.find({ category: req.params.categoryId, isActive: true }).populate("category").lean();
//     res.json({ success: true, count: products.length, data: formatProducts(products) });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const getFlashSaleProducts = async (req, res) => {
//   try {
//     const now = new Date();
//     const products = await Product.find({
//       isActive: true,
//       $or: [
//         { "flashSale.isActive": true, "flashSale.endTime": { $gt: now } },
//         { "variants.discountPercent": { $gt: 0 } },
//       ],
//     }).populate("category").lean();
//     const formatted = formatProducts(products).filter(p => p.isFlashSale);
//     res.json({ success: true, count: formatted.length, data: formatted });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// src/controllers/products_controllers.js
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import mongoose from "mongoose";
import Product from "../models/product.js";
import formidable from "formidable";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, "../../public/uploads/products");
fs.mkdirSync(uploadDir, { recursive: true });

const form = formidable({
  uploadDir,
  keepExtensions: true,
  maxFileSize: 20 * 1024 * 1024,
  multiples: true,
  filename: (name, ext) =>
    `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`,
});

// ==================== UTILS ====================
const formatVND = (price) =>
  (typeof price !== "number" || isNaN(price))
    ? "0đ"
    : Math.round(price).toLocaleString("vi-VN") + "đ";

const calculateFinalPrice = (price, discountPercent = 0, flashDiscount = 0) => {
  const totalDiscount = flashDiscount > 0 ? flashDiscount : discountPercent;
  if (totalDiscount <= 0 || totalDiscount >= 100) return price;
  return Math.round(price * (1 - totalDiscount / 100));
};

const formatVariant = (variant, flashDiscount = 0) => {
  const effectiveDiscount = flashDiscount > 0 ? flashDiscount : (variant.discountPercent || 0);
  const finalPrice = calculateFinalPrice(variant.price, variant.discountPercent, flashDiscount);

  return {
    _id: variant._id.toString(),
    color: variant.attributes?.color || "Default",
    storage: variant.attributes?.storage || "Default",
    sku: variant.sku || "",
    price: formatVND(variant.price),
    originalPrice: effectiveDiscount > 0 ? formatVND(variant.price) : null,
    discountPercent: effectiveDiscount,
    finalPrice: formatVND(finalPrice),
    rawFinalPrice: finalPrice,
    stock: variant.stock || 0,
    images: variant.images || [],
    isActive: variant.isActive !== false,
  };
};

const formatProductResponse = (product) => {
  const now = new Date();
  const flashActive = product.flashSale?.isActive && product.flashSale.endTime > now;
  const flashDiscount = flashActive ? product.flashSale.discountPercent || 0 : 0;

  const activeVariants = (product.variants || []).filter(v => v.isActive !== false);
  const formattedVariants = activeVariants.map(v => formatVariant(v, flashDiscount));

  const prices = activeVariants.map(v => v.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  const hasDiscount = flashDiscount > 0 || activeVariants.some(v => (v.discountPercent || 0) > 0);

  return {
    _id: product._id.toString(),
    name: product.name?.trim() || "Không tên",
    slug: product.slug,
    basePrice: formatVND(product.basePrice || 0),
    minPrice: formatVND(minPrice),
    maxPrice: formatVND(maxPrice),
    priceRange: minPrice === maxPrice ? formatVND(minPrice) : `${formatVND(minPrice)} - ${formatVND(maxPrice)}`,
    images: product.images || [],
    description: product.description || "",
    shortDescription: product.shortDescription || "",
    category: product.category,
    specifications: product.specifications || {},
    totalStock: activeVariants.reduce((s, v) => s + (v.stock || 0), 0),
    variants: formattedVariants.length > 0 ? formattedVariants : null,
    flashSale: flashActive ? {
      isActive: true,
      discountPercent: product.flashSale.discountPercent,
      endTime: product.flashSale.endTime,
    } : null,
    isFlashSale: hasDiscount,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
};

const formatProducts = (products) => products.map(formatProductResponse);

// ==================== HELPER ====================
const getField = (fields, key) => {
  const val = fields[key];
  return Array.isArray(val) ? val[0] : val;
};

// ==================== XỬ LÝ ẢNH HOÀN CHỈNH ====================
const processUploadedFiles = (files) => {
  const mainImages = [];
  const variantImagesByIndex = {};

  // Ảnh chính
  if (files.images) {
    const imgs = Array.isArray(files.images) ? files.images : [files.images];
    imgs.forEach(file => {
      if (file?.filepath) {
        const filename = path.basename(file.filepath);
        mainImages.push(`/uploads/products/${filename}`);
      }
    });
  }

  // Ảnh variant theo index: variantImages[0], variantImages[1], ...
  Object.keys(files).forEach(key => {
    const match = key.match(/^variantImages\[(\d+)\]$/);
    if (match) {
      const idx = parseInt(match[1]);
      const fileList = Array.isArray(files[key]) ? files[key] : [files[key]];
      variantImagesByIndex[idx] = fileList
        .map(file => file?.filepath ? `/uploads/products/${path.basename(file.filepath)}` : null)
        .filter(Boolean);
    }
  });

  return { mainImages, variantImagesByIndex };
};

// ==================== CREATE PRODUCT ====================
export const createProduct = (req, res) => {
  console.log("=== TẠO SẢN PHẨM MỚI (CÓ ẢNH + SKU + BASEPRICE) ===");

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Formidable lỗi:", err);
      return res.status(500).json({ success: false, message: "Lỗi upload file" });
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const name = (getField(fields, "name") || "").trim();
      const slug = (getField(fields, "slug") || "").trim().toLowerCase().replace(/\s+/g, "-");
      const category = getField(fields, "category");

      if (!name || !slug || !category) {
        return res.status(400).json({ success: false, message: "Thiếu tên, slug hoặc danh mục" });
      }

      if (await Product.exists({ slug })) {
        return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
      }

      // Xử lý ảnh
      const { mainImages, variantImagesByIndex } = processUploadedFiles(files);

      // Đọc variants từ JSON
      let rawVariants = [];
      const variantsJson = getField(fields, "variants");
      if (variantsJson) {
        try {
          rawVariants = JSON.parse(variantsJson);
        } catch (e) {
          return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
        }
      }

      if (rawVariants.length === 0) {
        return res.status(400).json({ success: false, message: "Phải có ít nhất 1 phiên bản" });
      }

      // Tạo variants + sinh SKU + gán ảnh
      const variants = rawVariants.map((v, idx) => {
        const color = (v.attributes?.color || "default").trim();
        const storage = (v.attributes?.storage || "default").trim();
        const colorSlug = color.toLowerCase().replace(/\s+/g, "-");
        const storageSlug = storage.toLowerCase().replace(/\s+/g, "-");
        const sku = `${slug}-${colorSlug}-${storageSlug}`.toUpperCase();

        return {
          attributes: { color, storage },
          sku,
          price: Math.max(1, Number(v.price) || 0),
          stock: Math.max(0, Number(v.stock) || 0),
          discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
          images: variantImagesByIndex[idx] || [],
          isActive: true,
        };
      });

      const flashActive = getField(fields, "flashSale[isActive]") === "true";

      const productData = {
        name,
        slug,
        category,
        basePrice: Number(getField(fields, "basePrice") || 0),
        shortDescription: getField(fields, "shortDescription") || "",
        description: getField(fields, "description") || "",
        specifications: JSON.parse(getField(fields, "specifications") || "{}"),
        variants,
        images: mainImages,
        flashSale: flashActive
          ? {
              isActive: true,
              discountPercent: Math.min(90, Math.max(0, Number(getField(fields, "flashSale[discountPercent]")) || 0)),
              endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
            }
          : { isActive: false },
        metaTitle: getField(fields, "metaTitle") || name,
        metaDescription: getField(fields, "metaDescription") || getField(fields, "shortDescription") || name,
      };

      await Product.create([productData], { session });
      await session.commitTransaction();

      const result = await Product.findOne({ slug }).populate("category").lean();

      res.status(201).json({
        success: true,
        message: "Tạo sản phẩm thành công!",
        data: formatProductResponse(result),
      });

    } catch (error) {
      await session.abortTransaction();
      console.error("Lỗi tạo sản phẩm:", error);
      res.status(500).json({
        success: false,
        message: error.message?.includes("E11000")
          ? "Dữ liệu bị trùng (có thể do slug hoặc SKU)"
          : error.message || "Lỗi server",
      });
    } finally {
      session.endSession();
    }
  });
};

// ==================== EDIT PRODUCT ====================
export const editProductById = (req, res) => {
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ success: false, message: "Lỗi upload" });

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const product = await Product.findById(req.params._id);
      if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

      const newSlug = (getField(fields, "slug") || product.slug).trim().toLowerCase().replace(/\s+/g, "-");

      // Xử lý ảnh mới
      const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
      const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

      // Đọc variants mới (nếu có)
      let rawVariants = product.variants.map(v => ({
        attributes: v.attributes,
        price: v.price,
        stock: v.stock,
        discountPercent: v.discountPercent,
      }));

      const variantsJson = getField(fields, "variants");
      if (variantsJson) {
        rawVariants = JSON.parse(variantsJson);
      }

      const variants = rawVariants.map((v, idx) => {
        const color = (v.attributes?.color || "").trim();
        const storage = (v.attributes?.storage || "").trim();
        const sku = `${newSlug}-${color.toLowerCase().replace(/\s+/g, "-")}-${storage.toLowerCase().replace(/\s+/g, "-")}`.toUpperCase();

        return {
          attributes: { color, storage },
          sku,
          price: Math.max(1, Number(v.price) || 0),
          stock: Math.max(0, Number(v.stock) || 0),
          discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
          images: variantImagesByIndex[idx] || product.variants[idx]?.images || [],
          isActive: true,
        };
      });

      const updateData = {
        name: getField(fields, "name") || product.name,
        slug: newSlug,
        basePrice: Number(getField(fields, "basePrice") || product.basePrice),
        shortDescription: getField(fields, "shortDescription") || product.shortDescription,
        description: getField(fields, "description") || product.description,
        specifications: JSON.parse(getField(fields, "specifications") || "{}"),
        variants,
        images: mainImages,
        flashSale: getField(fields, "flashSale[isActive]") === "true"
          ? {
              isActive: true,
              discountPercent: Number(getField(fields, "flashSale[discountPercent]")) || 0,
              endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
            }
          : { isActive: false },
      };

      const updated = await Product.findByIdAndUpdate(
        req.params._id,
        updateData,
        { new: true, runValidators: true, session }
      ).populate("category").lean();

      await session.commitTransaction();
      res.json({ success: true, message: "Cập nhật thành công", data: formatProductResponse(updated) });

    } catch (error) {
      await session.abortTransaction();
      console.error("Lỗi cập nhật:", error);
      res.status(500).json({ success: false, message: "Lỗi server" });
    } finally {
      session.endSession();
    }
  });
};

// ==================== CÁC API KHÁC (GIỮ NGUYÊN) ====================
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).populate("category").lean();
    res.json({ success: true, count: products.length, data: formatProducts(products) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

export const deleteProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params._id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy" });
    res.json({ success: true, message: "Xóa thành công" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params._id).populate("category").lean();
    if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
    res.json({ success: true, data: formatProductResponse(product) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate("category").lean();
    if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
    res.json({ success: true, data: formatProductResponse(product) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.categoryId, isActive: true }).populate("category").lean();
    res.json({ success: true, count: products.length, data: formatProducts(products) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};

export const getFlashSaleProducts = async (req, res) => {
  try {
    const now = new Date();
    const products = await Product.find({
      isActive: true,
      $or: [
        { "flashSale.isActive": true, "flashSale.endTime": { $gt: now } },
        { "variants.discountPercent": { $gt: 0 } },
      ],
    }).populate("category").lean();

    const formatted = formatProducts(products).filter(p => p.isFlashSale);
    res.json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};