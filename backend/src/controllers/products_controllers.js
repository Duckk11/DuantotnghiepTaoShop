

// // src/controllers/products_controller.js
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

// const generateSlug = (str) =>
//   str.toLowerCase()
//     .normalize("NFD")
//     .replace(/[\u0300-\u036f]/g, "")
//     .replace(/đ/g, "d")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

// // ==================== FORMAT RESPONSE ====================
// const formatVariant = (variant, flashDiscount = 0) => {
//   const effectiveDiscount = flashDiscount > 0 ? flashDiscount : (variant.discountPercent || 0);
//   const finalPrice = calculateFinalPrice(variant.price, variant.discountPercent, flashDiscount);

//   return {
//     _id: variant._id.toString(),
//     attributes: variant.attributes || {},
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

//   const prices = activeVariants.map(v => calculateFinalPrice(v.price, v.discountPercent, flashDiscount));
//   const minPrice = prices.length ? Math.min(...prices) : product.basePrice || 0;
//   const maxPrice = prices.length ? Math.max(...prices) : product.basePrice || 0;

//   const hasDiscount = flashDiscount > 0 || activeVariants.some(v => (v.discountPercent || 0) > 0);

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
//     totalStock: product.totalStock || 0,
//     variants: formattedVariants.length > 0 ? formattedVariants : null,
//     flashSale: flashActive ? {
//       isActive: true,
//       discountPercent: product.flashSale.discountPercent,
//       endTime: product.flashSale.endTime,
//     } : null,
//     isFlashSale: hasDiscount,
//     isFeatured: product.isFeatured || false,
//     createdAt: product.createdAt,
//     updatedAt: product.updatedAt,
//   };
// };

// const formatProducts = (products) => products.map(formatProductResponse);

// // ==================== HELPER ====================
// const getField = (fields, key) => {
//   const val = fields[key];
//   return Array.isArray(val) ? val[0] : val;
// };

// // ==================== XỬ LÝ ẢNH ====================
// const processUploadedFiles = (files) => {
//   const mainImages = [];
//   const variantImagesByIndex = {};

//   if (files.images) {
//     const imgs = Array.isArray(files.images) ? files.images : [files.images];
//     imgs.forEach(file => {
//       if (file?.filepath) {
//         const filename = path.basename(file.filepath);
//         mainImages.push(`/uploads/products/${filename}`);
//       }
//     });
//   }

//   Object.keys(files).forEach(key => {
//     const match = key.match(/^variantImages\[(\d+)\]$/);
//     if (match) {
//       const idx = parseInt(match[1]);
//       const fileList = Array.isArray(files[key]) ? files[key] : [files[key]];
//       variantImagesByIndex[idx] = fileList
//         .map(file => file?.filepath ? `/uploads/products/${path.basename(file.filepath)}` : null)
//         .filter(Boolean);
//     }
//   });

//   return { mainImages, variantImagesByIndex };
// };

// // ==================== TẠO SKU THÔNG MINH TỪ TẤT CẢ ATTRIBUTES ====================
// const generateSkuFromAttributes = (baseSlug, attributes) => {
//   const parts = [baseSlug];
//   Object.keys(attributes || {}).forEach(key => {
//     const val = attributes[key];
//     if (val && typeof val === "string" && val.trim()) {
//       parts.push(val.trim().toLowerCase().replace(/\s+/g, "-"));
//     }
//   });
//   return parts.join("-").toUpperCase().substring(0, 60);
// };

// // ==================== CREATE PRODUCT ====================
// export const createProduct = (req, res) => {
//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const name = (getField(fields, "name") || "").trim();
//       const slug = generateSlug(getField(fields, "slug") || name);
//       const category = getField(fields, "category");
//       const basePrice = Number(getField(fields, "basePrice") || 0);

//       if (!name || !slug || !category) {
//         return res.status(400).json({ success: false, message: "Thiếu thông tin bắt buộc" });
//       }

//       if (await Product.exists({ slug })) {
//         return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
//       }

//       const { mainImages, variantImagesByIndex } = processUploadedFiles(files);

//       // Parse variants
//       let rawVariants = [];
//       const variantsJson = getField(fields, "variants");
//       if (variantsJson) {
//         try {
//           rawVariants = JSON.parse(variantsJson);
//         } catch {
//           return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
//         }
//       }
//       if (rawVariants.length === 0) {
//         return res.status(400).json({ success: false, message: "Phải có ít nhất 1 phiên bản" });
//       }

//       const variants = rawVariants.map((v, idx) => {
//         const attr = v.attributes || {};
//         const cleanedAttr = {};
//         Object.keys(attr).forEach(key => {
//           const val = attr[key];
//           if (val !== null && val !== undefined && val !== "") {
//             cleanedAttr[key] = typeof val === "string" ? val.trim() : val;
//           }
//         });

//         const sku = generateSkuFromAttributes(slug, cleanedAttr);

//         return {
//           attributes: cleanedAttr,
//           sku,
//           price: Math.max(1, Number(v.price) || 0),
//           stock: Math.max(0, Number(v.stock) || 0),
//           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
//           images: variantImagesByIndex[idx] || [],
//           isActive: true,
//         };
//       });

//       // Specifications – hỗ trợ đầy đủ các trường mới
//       let specifications = {};
//       const specsJson = getField(fields, "specifications");
//       if (specsJson && specsJson !== "{}") {
//         try {
//           specifications = JSON.parse(specsJson);
//           Object.keys(specifications).forEach(key => {
//             const val = specifications[key];
//             if (Array.isArray(val)) {
//               specifications[key] = val.map(v => typeof v === "string" ? v.trim() : v).filter(Boolean);
//             } else if (typeof val === "string") {
//               specifications[key] = val.trim();
//             }
//           });
//         } catch (e) {
//           console.warn("Lỗi parse specifications:", e);
//         }
//       }

//       const flashActive = getField(fields, "flashSale[isActive]") === "true";

//       const productData = {
//         name,
//         slug,
//         basePrice,
//         category,
//         shortDescription: getField(fields, "shortDescription") || "",
//         description: getField(fields, "description") || "",
//         specifications,
//         variants,
//         images: mainImages,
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
//       await session.commitTransaction();

//       const result = await Product.findById(newProduct[0]._id).populate("category").lean();

//       res.status(201).json({
//         success: true,
//         message: "Tạo sản phẩm thành công!",
//         data: formatProductResponse(result),
//       });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error("Lỗi tạo sản phẩm:", error);
//       res.status(500).json({
//         success: false,
//         message: error.message?.includes("E11000")
//           ? "Dữ liệu bị trùng (slug, SKU...)"
//           : error.message || "Lỗi server",
//       });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== EDIT PRODUCT ====================
// // export const editProductById = (req, res) => {
// //   form.parse(req, async (err, fields, files) => {
// //     if (err) return res.status(500).json({ success: false, message: "Lỗi upload" });

// //     const session = await mongoose.startSession();
// //     session.startTransaction();

// //     try {
// //       const product = await Product.findById(req.params._id);
// //       if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

// //       const newSlug = generateSlug(getField(fields, "slug") || product.name);
// //       const newBasePrice = Number(getField(fields, "basePrice") || product.basePrice || 0);

// //       const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
// //       const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

// //       // Parse variants mới
// //       let rawVariants = [];
// //       const variantsJson = getField(fields, "variants");
// //       if (variantsJson) {
// //         try {
// //           rawVariants = JSON.parse(variantsJson);
// //         } catch {}
// //       }

// //       const variants = rawVariants.map((v, idx) => {
// //         const attr = v.attributes || {};
// //         const cleanedAttr = {};
// //         Object.keys(attr).forEach(key => {
// //           const val = attr[key];
// //           if (val !== null && val !== undefined && val !== "") {
// //             cleanedAttr[key] = typeof val === "string" ? val.trim() : val;
// //           }
// //         });

// //         const sku = generateSkuFromAttributes(newSlug, cleanedAttr);

// //         return {
// //           attributes: cleanedAttr,
// //           sku,
// //           price: Math.max(1, Number(v.price) || 0),
// //           stock: Math.max(0, Number(v.stock) || 0),
// //           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
// //           images: (variantImagesByIndex[idx] || []).length > 0
// //             ? variantImagesByIndex[idx]
// //             : (product.variants[idx]?.images || []),
// //           isActive: true,
// //         };
// //       });

// //       // Specifications – merge với cũ
// //       let specifications = { ...product.specifications?.toObject() || {} };
// //       const specsJson = getField(fields, "specifications");
// //       if (specsJson && specsJson !== "{}") {
// //         try {
// //           const newSpecs = JSON.parse(specsJson);
// //           specifications = { ...specifications, ...newSpecs };
// //           Object.keys(specifications).forEach(key => {
// //             const val = specifications[key];
// //             if (Array.isArray(val)) {
// //               specifications[key] = val.map(v => typeof v === "string" ? v.trim() : v).filter(Boolean);
// //             } else if (typeof val === "string") {
// //               specifications[key] = val.trim();
// //             }
// //           });
// //         } catch (e) {
// //           console.warn("Lỗi parse specifications khi sửa:", e);
// //         }
// //       }

// //       const updateData = {
// //         name: getField(fields, "name") || product.name,
// //         slug: newSlug,
// //         basePrice: newBasePrice,
// //         shortDescription: getField(fields, "shortDescription") || product.shortDescription,
// //         description: getField(fields, "description") || product.description,
// //         specifications,
// //         variants,
// //         images: mainImages,
// //         flashSale: getField(fields, "flashSale[isActive]") === "true"
// //           ? {
// //               isActive: true,
// //               discountPercent: Math.min(90, Math.max(0, Number(getField(fields, "flashSale[discountPercent]")) || 0)),
// //               endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
// //             }
// //           : { isActive: false },
// //       };

// //       const updated = await Product.findByIdAndUpdate(
// //         req.params._id,
// //         updateData,
// //         { new: true, runValidators: true, session }
// //       ).populate("category").lean();

// //       await session.commitTransaction();
// //       res.json({ success: true, message: "Cập nhật thành công", data: formatProductResponse(updated) });

// //     } catch (error) {
// //       await session.abortTransaction();
// //       console.error("Lỗi cập nhật:", error);
// //       res.status(500).json({ success: false, message: "Lỗi server" });
// //     } finally {
// //       session.endSession();
// //     }
// //   });
// // };

// // ==================== EDIT PRODUCT – CÓ LOG CHI TIẾT, ĐÃ FIX LỖI ====================
// export const editProductById = (req, res) => {
//   console.log("\n" + "=".repeat(60));
//   console.log("EDIT PRODUCT API ĐƯỢC GỌI");
//   console.log("Product ID:", req.params._id);
//   console.log("Method:", req.method);
//   console.log("Content-Type:", req.headers["content-type"]);
//   console.log("=".repeat(60));

//   form.parse(req, async (err, fields, files) => {
//     if (err) {
//       console.error("Formidable parse error:", err);
//       return res.status(500).json({ success: false, message: "Lỗi upload file" });
//     }

//     // BÂY GIỜ MỚI CÓ fields & files → LOG AN TOÀN
//     console.log("\nFORM DATA NHẬN ĐƯỢC:");
//     console.log("fields keys:", Object.keys(fields));
//     console.log("files keys:", Object.keys(files));

//     // Log chi tiết từng field quan trọng
//     console.log("\nCÁC FIELD QUAN TRỌNG:");
//     console.log("name:", fields.name);
//     console.log("basePrice:", fields.basePrice);
//     console.log("slug:", fields.slug);
//     console.log("category:", fields.category);
//     console.log("variants (raw string):", fields.variants?.[0] || fields.variants);
//     console.log("specifications:", fields.specifications?.[0] || fields.specifications);
//     console.log("flashSale[isActive]:", fields["flashSale[isActive]"]);
//     console.log("flashSale[discountPercent]:", fields["flashSale[discountPercent]"]);
//     console.log("flashSale[endTime]:", fields["flashSale[endTime]"]);

//     // Log ảnh
//     console.log("\nẢNH ĐƯỢC UPLOAD:");
//     if (files.images) {
//       const imgs = Array.isArray(files.images) ? files.images : [files.images];
//       console.log("Main images:", imgs.map(f => ({ name: f.originalFilename, size: f.size })));
//     }
//     Object.keys(files).forEach(key => {
//       if (key.startsWith("variantImages[")) {
//         const imgs = Array.isArray(files[key]) ? files[key] : [files[key]];
//         console.log(`${key}:`, imgs.map(f => f.originalFilename).filter(Boolean));
//       }
//     });

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const product = await Product.findById(req.params._id).session(session);
//       if (!product) {
//         console.log("KHÔNG TÌM THẤY sản phẩm ID:", req.params._id);
//         return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });
//       }

//       console.log("\nSẢN PHẨM HIỆN TẠI TRƯỚC KHI SỬA:");
//       console.log("Name:", product.name);
//       console.log("Slug:", product.slug);
//       console.log("basePrice (DB):", product.basePrice);
//       console.log("variants count:", product.variants?.length);
//       console.log("images count:", product.images?.length);

//       // XỬ LÝ DỮ LIỆU
//       const name = (fields.name?.[0] || fields.name || product.name)?.trim();
//       const inputSlug = fields.slug?.[0] || fields.slug;
//       const newSlug = generateSlug(inputSlug || name);
//       const rawBasePrice = fields.basePrice?.[0] || fields.basePrice || product.basePrice;
//       const basePrice = Number(String(rawBasePrice).replace(/\D/g, "")) || 0;

//       console.log("\nSAU KHI XỬ LÝ:");
//       console.log("Tên mới:", name);
//       console.log("Slug mới:", newSlug);
//       console.log("basePrice gửi lên (raw):", rawBasePrice);
//       console.log("basePrice sau parse:", basePrice);

//       // Xử lý ảnh
//       const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
//       const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

//       console.log("Ảnh đại diện cuối cùng:", mainImages);

//       // Parse variants
//       let rawVariants = [];
//       const variantsJson = fields.variants?.[0] || fields.variants;
//       if (variantsJson) {
//         try {
//           rawVariants = JSON.parse(variantsJson);
//           console.log(`ĐÃ PARSE THÀNH CÔNG ${rawVariants.length} variant(s)`);
//         } catch (e) {
//           console.error("LỖI PARSE variants JSON:", e.message);
//           console.log("variantsJson nhận được:", variantsJson);
//           return res.status(400).json({ success: false, message: "Dữ liệu variants không hợp lệ" });
//         }
//       } else {
//         console.log("KHÔNG CÓ variants nào được gửi lên!");
//       }

//       const variants = rawVariants.map((v, idx) => {
//         const attr = v.attributes || {};
//         const price = Math.max(1, Number(v.price) || 0);
//         const images = (variantImagesByIndex[idx] || []).length > 0
//           ? variantImagesByIndex[idx]
//           : (product.variants[idx]?.images || []);

//         console.log(`Variant ${idx}: price=${price}, images=${images.length}, attr=`, attr);

//         return {
//           attributes: attr,
//           sku: generateSkuFromAttributes(newSlug, attr),
//           price,
//           stock: Math.max(0, Number(v.stock) || 0),
//           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
//           images,
//           isActive: true,
//         };
//       });

//       // Flash Sale
//       const flashActive = fields["flashSale[isActive]"]?.[0] === "true";
//       console.log("Flash Sale active:", flashActive);

//       const updateData = {
//         name,
//         slug: newSlug,
//         basePrice,
//         shortDescription: fields.shortDescription?.[0] || product.shortDescription,
//         description: fields.description?.[0] || product.description,
//         variants,
//         images: mainImages,
//         flashSale: flashActive
//           ? {
//               isActive: true,
//               discountPercent: Math.min(90, Math.max(0, Number(fields["flashSale[discountPercent]"]?.[0]) || 0)),
//               endTime: fields["flashSale[endTime]"]?.[0] ? new Date(fields["flashSale[endTime]"]?.[0]) : null,
//             }
//           : { isActive: false },
//       };

//       console.log("\nDỮ LIỆU SẼ GHI VÀO DB:");
//       console.log(JSON.stringify(updateData, null, 2));

//       const updated = await Product.findByIdAndUpdate(
//         req.params._id,
//         updateData,
//         { new: true, runValidators: true, session }
//       ).populate("category").lean();

//       await session.commitTransaction();
//       console.log("CẬP NHẬT SẢN PHẨM THÀNH CÔNG!");
//       console.log("=".repeat(60) + "\n");

//       res.json({
//         success: true,
//         message: "Cập nhật thành công",
//         data: formatProductResponse(updated),
//       });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error("LỖI KHI CẬP NHẬT SẢN PHẨM:", error.message);
//       console.error(error.stack);
//       res.status(500).json({ success: false, message: "Lỗi server" });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== CÁC API KHÁC (GIỮ NGUYÊN) ====================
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

// src/controllers/products_controller.js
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

const generateSlug = (str) =>
  str.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getField = (fields, key) => {
  const val = fields[key];
  return Array.isArray(val) ? val[0] : val;
};

// ==================== XỬ LÝ ẢNH ====================
const processUploadedFiles = (files) => {
  const mainImages = [];
  const variantImagesByIndex = {};

  if (files.images) {
    const imgs = Array.isArray(files.images) ? files.images : [files.images];
    imgs.forEach(file => {
      if (file?.filepath) {
        const filename = path.basename(file.filepath);
        mainImages.push(`/uploads/products/${filename}`);
      }
    });
  }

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

// ==================== GENERATE SKU ====================
const generateSkuFromAttributes = (baseSlug, attributes) => {
  const parts = [baseSlug];
  Object.keys(attributes || {}).forEach(key => {
    const val = attributes[key];
    if (val && typeof val === "string" && val.trim()) {
      parts.push(val.trim().toLowerCase().replace(/\s+/g, "-"));
    }
  });
  return parts.join("-").toUpperCase().substring(0, 60);
};

// ==================== FORMAT RESPONSE ====================
const formatVariant = (variant, flashDiscount = 0) => {
  const effectiveDiscount = flashDiscount > 0 ? flashDiscount : (variant.discountPercent || 0);
  const finalPrice = calculateFinalPrice(variant.price, variant.discountPercent, flashDiscount);

  return {
    _id: variant._id.toString(),
    attributes: variant.attributes || {},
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

  const prices = activeVariants.map(v => calculateFinalPrice(v.price, v.discountPercent, flashDiscount));
  const minPrice = prices.length ? Math.min(...prices) : product.basePrice || 0;
  const maxPrice = prices.length ? Math.max(...prices) : product.basePrice || 0;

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
    totalStock: product.totalStock || 0,
    variants: formattedVariants.length > 0 ? formattedVariants : null,
    flashSale: flashActive ? {
      isActive: true,
      discountPercent: product.flashSale.discountPercent,
      endTime: product.flashSale.endTime,
    } : null,
    isFlashSale: hasDiscount,
    isFeatured: product.isFeatured || false,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
};

// ==================== CREATE PRODUCT ====================
export const createProduct = (req, res) => {
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const name = (getField(fields, "name") || "").trim();
      const slug = generateSlug(getField(fields, "slug") || name);
      const category = getField(fields, "category");
      const basePrice = Number(getField(fields, "basePrice") || 0);

      if (!name || !category) {
        return res.status(400).json({ success: false, message: "Thiếu tên hoặc danh mục" });
      }

      if (await Product.exists({ slug })) {
        return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
      }

      const { mainImages, variantImagesByIndex } = processUploadedFiles(files);

      // Parse variants
      let rawVariants = [];
      const variantsJson = getField(fields, "variants");
      if (variantsJson) {
        try {
          rawVariants = JSON.parse(variantsJson);
        } catch {
          return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
        }
      }
      if (rawVariants.length === 0) {
        return res.status(400).json({ success: false, message: "Phải có ít nhất 1 phiên bản" });
      }

      const variants = rawVariants.map((v, idx) => {
        const attr = v.attributes || {};
        const cleanedAttr = {};
        Object.keys(attr).forEach(key => {
          if (attr[key] != null && attr[key] !== "") {
            cleanedAttr[key] = String(attr[key]).trim();
          }
        });

        return {
          attributes: cleanedAttr,
          sku: generateSkuFromAttributes(slug, cleanedAttr),
          price: Math.max(1, Number(v.price) || 0),
          stock: Math.max(0, Number(v.stock) || 0),
          discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
          images: variantImagesByIndex[idx] || [],
          isActive: true,
        };
      });

      // Parse specifications – hỗ trợ đầy đủ tất cả trường mới (bao gồm phụ kiện)
      let specifications = {};
      const specsJson = getField(fields, "specifications");
      if (specsJson && specsJson !== "{}") {
        try {
          const parsed = JSON.parse(specsJson);
          Object.keys(parsed).forEach(key => {
            const val = parsed[key];
            if (Array.isArray(val)) {
              specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
            } else if (val != null) {
              specifications[key] = String(val).trim();
            }
          });
        } catch (e) {
          console.warn("Parse specifications thất bại:", e);
        }
      }

      const flashActive = getField(fields, "flashSale[isActive]") === "true";

      const productData = {
        name,
        slug,
        basePrice,
        category,
        shortDescription: getField(fields, "shortDescription") || "",
        description: getField(fields, "description") || "",
        specifications,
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

      const newProduct = await Product.create([productData], { session });
      await session.commitTransaction();

      const result = await Product.findById(newProduct[0]._id).populate("category").lean();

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
        message: error.message?.includes("E11000") ? "Dữ liệu bị trùng (slug)" : "Lỗi server",
      });
    } finally {
      session.endSession();
    }
  });
};

// ==================== EDIT PRODUCT – ĐÃ HOÀN CHỈNH, HỖ TRỢ ĐẦY ĐỦ PHỤ KIỆN ====================
export const editProductById = (req, res) => {
  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const product = await Product.findById(req.params._id).session(session);
      if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

      const name = (getField(fields, "name") || product.name)?.trim();
      const newSlug = generateSlug(getField(fields, "slug") || name);
      const basePrice = Number(getField(fields, "basePrice") || product.basePrice || 0);

      const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
      const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

      // Parse variants
      let rawVariants = [];
      const variantsJson = getField(fields, "variants");
      if (variantsJson) {
        try {
          rawVariants = JSON.parse(variantsJson);
        } catch (e) {
          return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
        }
      }

      const variants = rawVariants.map((v, idx) => {
        const attr = v.attributes || {};
        const cleanedAttr = {};
        Object.keys(attr).forEach(key => {
          if (attr[key] != null && attr[key] !== "") {
            cleanedAttr[key] = String(attr[key]).trim();
          }
        });

        return {
          attributes: cleanedAttr,
          sku: generateSkuFromAttributes(newSlug, cleanedAttr),
          price: Math.max(1, Number(v.price) || 0),
          stock: Math.max(0, Number(v.stock) || 0),
          discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
          images: (variantImagesByIndex[idx] || []).length > 0
            ? variantImagesByIndex[idx]
            : (product.variants[idx]?.images || []),
          isActive: true,
        };
      });

      // Parse specifications – hỗ trợ đầy đủ tất cả trường mới
      let specifications = { ...product.specifications?.toObject() || {} };
      const specsJson = getField(fields, "specifications");
      if (specsJson && specsJson !== "{}") {
        try {
          const newSpecs = JSON.parse(specsJson);
          Object.keys(newSpecs).forEach(key => {
            const val = newSpecs[key];
            if (Array.isArray(val)) {
              specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
            } else if (val != null) {
              specifications[key] = String(val).trim();
            }
          });
        } catch (e) {
          console.warn("Lỗi parse specifications khi sửa:", e);
        }
      }

      const flashActive = getField(fields, "flashSale[isActive]") === "true";

      const updateData = {
        name,
        slug: newSlug,
        basePrice,
        shortDescription: getField(fields, "shortDescription") || product.shortDescription,
        description: getField(fields, "description") || product.description,
        specifications,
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

      const updated = await Product.findByIdAndUpdate(
        req.params._id,
        updateData,
        { new: true, runValidators: true, session }
      ).populate("category").lean();

      await session.commitTransaction();

      res.json({
        success: true,
        message: "Cập nhật thành công",
        data: formatProductResponse(updated),
      });

    } catch (error) {
      await session.abortTransaction();
      console.error("Lỗi cập nhật sản phẩm:", error);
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
    res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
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
    res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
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

    const formatted = products.map(formatProductResponse).filter(p => p.isFlashSale);
    res.json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};


export const getRelatedProductsByCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ProductId không hợp lệ!",
      });
    }

    // ✅ Lấy sản phẩm gốc
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy sản phẩm!",
      });
    }

    // ✅ Lấy sản phẩm cùng danh mục, trừ chính nó
    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: id },
    }).limit(8); // giới hạn 8 sản phẩm

    res.status(200).json({
      success: true,
      count: relatedProducts.length,
      data: relatedProducts,
    });
  } catch (err) {
    console.error("Lỗi getRelatedProductsByCategory:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server!",
    });
  }
};