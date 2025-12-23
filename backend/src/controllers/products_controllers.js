
// // // src/controllers/products_controller.js
// // import path from "path";
// // import { fileURLToPath } from "url";
// // import fs from "fs";
// // import mongoose from "mongoose";
// // import Product from "../models/product.js";
// // import formidable from "formidable";

// // const __filename = fileURLToPath(import.meta.url);
// // const __dirname = path.dirname(__filename);

// // const uploadDir = path.join(__dirname, "../../public/uploads/products");
// // fs.mkdirSync(uploadDir, { recursive: true });

// // const form = formidable({
// //   uploadDir,
// //   keepExtensions: true,
// //   maxFileSize: 20 * 1024 * 1024,
// //   multiples: true,
// //   filename: (name, ext) =>
// //     `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`,
// // });

// // // ==================== UTILS ====================
// // const formatVND = (price) =>
// //   (typeof price !== "number" || isNaN(price))
// //     ? "0đ"
// //     : Math.round(price).toLocaleString("vi-VN") + "đ";

// // const calculateFinalPrice = (price, discountPercent = 0, flashDiscount = 0) => {
// //   const totalDiscount = flashDiscount > 0 ? flashDiscount : discountPercent;
// //   if (totalDiscount <= 0 || totalDiscount >= 100) return price;
// //   return Math.round(price * (1 - totalDiscount / 100));
// // };

// // const generateSlug = (str) =>
// //   str.toLowerCase()
// //     .normalize("NFD")
// //     .replace(/[\u0300-\u036f]/g, "")
// //     .replace(/đ/g, "d")
// //     .replace(/[^a-z0-9]+/g, "-")
// //     .replace(/^-+|-+$/g, "");

// // const getField = (fields, key) => {
// //   const val = fields[key];
// //   return Array.isArray(val) ? val[0] : val;
// // };

// // // ==================== XỬ LÝ ẢNH ====================
// // const processUploadedFiles = (files) => {
// //   const mainImages = [];
// //   const variantImagesByIndex = {};

// //   if (files.images) {
// //     const imgs = Array.isArray(files.images) ? files.images : [files.images];
// //     imgs.forEach(file => {
// //       if (file?.filepath) {
// //         const filename = path.basename(file.filepath);
// //         mainImages.push(`/uploads/products/${filename}`);
// //       }
// //     });
// //   }

// //   Object.keys(files).forEach(key => {
// //     const match = key.match(/^variantImages\[(\d+)\]$/);
// //     if (match) {
// //       const idx = parseInt(match[1]);
// //       const fileList = Array.isArray(files[key]) ? files[key] : [files[key]];
// //       variantImagesByIndex[idx] = fileList
// //         .map(file => file?.filepath ? `/uploads/products/${path.basename(file.filepath)}` : null)
// //         .filter(Boolean);
// //     }
// //   });

// //   return { mainImages, variantImagesByIndex };
// // };

// // // ==================== GENERATE SKU ====================
// // const generateSkuFromAttributes = (baseSlug, attributes) => {
// //   const parts = [baseSlug];
// //   Object.keys(attributes || {}).forEach(key => {
// //     const val = attributes[key];
// //     if (val && typeof val === "string" && val.trim()) {
// //       parts.push(val.trim().toLowerCase().replace(/\s+/g, "-"));
// //     }
// //   });
// //   return parts.join("-").toUpperCase().substring(0, 60);
// // };

// // // ==================== FORMAT RESPONSE ====================
// // const formatVariant = (variant, flashDiscount = 0) => {
// //   const effectiveDiscount = flashDiscount > 0 ? flashDiscount : (variant.discountPercent || 0);
// //   const finalPrice = calculateFinalPrice(variant.price, variant.discountPercent, flashDiscount);

// //   return {
// //     _id: variant._id.toString(),
// //     attributes: variant.attributes || {},
// //     price: formatVND(variant.price),
// //     originalPrice: effectiveDiscount > 0 ? formatVND(variant.price) : null,
// //     discountPercent: effectiveDiscount,
// //     finalPrice: formatVND(finalPrice),
// //     rawFinalPrice: finalPrice,
// //     stock: variant.stock || 0,
// //     images: variant.images || [],
// //     isActive: variant.isActive !== false,
// //   };
// // };

// // const formatProductResponse = (product) => {
// //   const now = new Date();
// //   const flashActive = product.flashSale?.isActive && product.flashSale.endTime > now;
// //   const flashDiscount = flashActive ? product.flashSale.discountPercent || 0 : 0;

// //   const activeVariants = (product.variants || []).filter(v => v.isActive !== false);
// //   const formattedVariants = activeVariants.map(v => formatVariant(v, flashDiscount));

// //   const prices = activeVariants.map(v => calculateFinalPrice(v.price, v.discountPercent, flashDiscount));
// //   const minPrice = prices.length ? Math.min(...prices) : product.basePrice || 0;
// //   const maxPrice = prices.length ? Math.max(...prices) : product.basePrice || 0;

// //   const hasDiscount = flashDiscount > 0 || activeVariants.some(v => (v.discountPercent || 0) > 0);

// //   return {
// //     _id: product._id.toString(),
// //     name: product.name?.trim() || "Không tên",
// //     slug: product.slug,
// //     basePrice: formatVND(product.basePrice || 0),
// //     minPrice: formatVND(minPrice),
// //     maxPrice: formatVND(maxPrice),
// //     priceRange: minPrice === maxPrice ? formatVND(minPrice) : `${formatVND(minPrice)} - ${formatVND(maxPrice)}`,
// //     images: product.images || [],
// //     description: product.description || "",
// //     shortDescription: product.shortDescription || "",
// //     category: product.category,
// //     specifications: product.specifications || {},
// //     totalStock: product.totalStock || 0,
// //     variants: formattedVariants.length > 0 ? formattedVariants : null,
// //     flashSale: flashActive ? {
// //       isActive: true,
// //       discountPercent: product.flashSale.discountPercent,
// //       endTime: product.flashSale.endTime,
// //     } : null,
// //     isFlashSale: hasDiscount,
// //     isFeatured: product.isFeatured || false,
// //     createdAt: product.createdAt,
// //     updatedAt: product.updatedAt,
// //   };
// // };

// // // ==================== CREATE PRODUCT ====================
// // export const createProduct = (req, res) => {
// //   form.parse(req, async (err, fields, files) => {
// //     if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

// //     const session = await mongoose.startSession();
// //     session.startTransaction();

// //     try {
// //       const name = (getField(fields, "name") || "").trim();
// //       const slug = generateSlug(getField(fields, "slug") || name);
// //       const category = getField(fields, "category");
// //       const basePrice = Number(getField(fields, "basePrice") || 0);

// //       if (!name || !category) {
// //         return res.status(400).json({ success: false, message: "Thiếu tên hoặc danh mục" });
// //       }

// //       if (await Product.exists({ slug })) {
// //         return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
// //       }

// //       const { mainImages, variantImagesByIndex } = processUploadedFiles(files);

// //       // Parse variants
// //       let rawVariants = [];
// //       const variantsJson = getField(fields, "variants");
// //       if (variantsJson) {
// //         try {
// //           rawVariants = JSON.parse(variantsJson);
// //         } catch {
// //           return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
// //         }
// //       }
// //       if (rawVariants.length === 0) {
// //         return res.status(400).json({ success: false, message: "Phải có ít nhất 1 phiên bản" });
// //       }

// //       const variants = rawVariants.map((v, idx) => {
// //         const attr = v.attributes || {};
// //         const cleanedAttr = {};
// //         Object.keys(attr).forEach(key => {
// //           if (attr[key] != null && attr[key] !== "") {
// //             cleanedAttr[key] = String(attr[key]).trim();
// //           }
// //         });

// //         return {
// //           attributes: cleanedAttr,
// //           sku: generateSkuFromAttributes(slug, cleanedAttr),
// //           price: Math.max(1, Number(v.price) || 0),
// //           stock: Math.max(0, Number(v.stock) || 0),
// //           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
// //           images: variantImagesByIndex[idx] || [],
// //           isActive: true,
// //         };
// //       });

// //       // Parse specifications – hỗ trợ đầy đủ tất cả trường mới (bao gồm phụ kiện)
// //       let specifications = {};
// //       const specsJson = getField(fields, "specifications");
// //       if (specsJson && specsJson !== "{}") {
// //         try {
// //           const parsed = JSON.parse(specsJson);
// //           Object.keys(parsed).forEach(key => {
// //             const val = parsed[key];
// //             if (Array.isArray(val)) {
// //               specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
// //             } else if (val != null) {
// //               specifications[key] = String(val).trim();
// //             }
// //           });
// //         } catch (e) {
// //           console.warn("Parse specifications thất bại:", e);
// //         }
// //       }

// //       const flashActive = getField(fields, "flashSale[isActive]") === "true";

// //       const productData = {
// //         name,
// //         slug,
// //         basePrice,
// //         category,
// //         shortDescription: getField(fields, "shortDescription") || "",
// //         description: getField(fields, "description") || "",
// //         specifications,
// //         variants,
// //         images: mainImages,
// //         flashSale: flashActive
// //           ? {
// //               isActive: true,
// //               discountPercent: Math.min(90, Math.max(0, Number(getField(fields, "flashSale[discountPercent]")) || 0)),
// //               endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
// //             }
// //           : { isActive: false },
// //         metaTitle: getField(fields, "metaTitle") || name,
// //         metaDescription: getField(fields, "metaDescription") || getField(fields, "shortDescription") || name,
// //       };

// //       const newProduct = await Product.create([productData], { session });
// //       await session.commitTransaction();

// //       const result = await Product.findById(newProduct[0]._id).populate("category").lean();

// //       res.status(201).json({
// //         success: true,
// //         message: "Tạo sản phẩm thành công!",
// //         data: formatProductResponse(result),
// //       });

// //     } catch (error) {
// //       await session.abortTransaction();
// //       console.error("Lỗi tạo sản phẩm:", error);
// //       res.status(500).json({
// //         success: false,
// //         message: error.message?.includes("E11000") ? "Dữ liệu bị trùng (slug)" : "Lỗi server",
// //       });
// //     } finally {
// //       session.endSession();
// //     }
// //   });
// // };

// // // ==================== EDIT PRODUCT – ĐÃ HOÀN CHỈNH, HỖ TRỢ ĐẦY ĐỦ PHỤ KIỆN ====================
// // export const editProductById = (req, res) => {
// //   form.parse(req, async (err, fields, files) => {
// //     if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

// //     const session = await mongoose.startSession();
// //     session.startTransaction();

// //     try {
// //       const product = await Product.findById(req.params._id).session(session);
// //       if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

// //       const name = (getField(fields, "name") || product.name)?.trim();
// //       const newSlug = generateSlug(getField(fields, "slug") || name);
// //       const basePrice = Number(getField(fields, "basePrice") || product.basePrice || 0);

// //       const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
// //       const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

// //       // Parse variants
// //       let rawVariants = [];
// //       const variantsJson = getField(fields, "variants");
// //       if (variantsJson) {
// //         try {
// //           rawVariants = JSON.parse(variantsJson);
// //         } catch (e) {
// //           return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
// //         }
// //       }

// //       const variants = rawVariants.map((v, idx) => {
// //         const attr = v.attributes || {};
// //         const cleanedAttr = {};
// //         Object.keys(attr).forEach(key => {
// //           if (attr[key] != null && attr[key] !== "") {
// //             cleanedAttr[key] = String(attr[key]).trim();
// //           }
// //         });

// //         return {
// //           attributes: cleanedAttr,
// //           sku: generateSkuFromAttributes(newSlug, cleanedAttr),
// //           price: Math.max(1, Number(v.price) || 0),
// //           stock: Math.max(0, Number(v.stock) || 0),
// //           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
// //           images: (variantImagesByIndex[idx] || []).length > 0
// //             ? variantImagesByIndex[idx]
// //             : (product.variants[idx]?.images || []),
// //           isActive: true,
// //         };
// //       });

// //       // Parse specifications – hỗ trợ đầy đủ tất cả trường mới
// //       let specifications = { ...product.specifications?.toObject() || {} };
// //       const specsJson = getField(fields, "specifications");
// //       if (specsJson && specsJson !== "{}") {
// //         try {
// //           const newSpecs = JSON.parse(specsJson);
// //           Object.keys(newSpecs).forEach(key => {
// //             const val = newSpecs[key];
// //             if (Array.isArray(val)) {
// //               specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
// //             } else if (val != null) {
// //               specifications[key] = String(val).trim();
// //             }
// //           });
// //         } catch (e) {
// //           console.warn("Lỗi parse specifications khi sửa:", e);
// //         }
// //       }

// //       const flashActive = getField(fields, "flashSale[isActive]") === "true";

// //       const updateData = {
// //         name,
// //         slug: newSlug,
// //         basePrice,
// //         shortDescription: getField(fields, "shortDescription") || product.shortDescription,
// //         description: getField(fields, "description") || product.description,
// //         specifications,
// //         variants,
// //         images: mainImages,
// //         flashSale: flashActive
// //           ? {
// //               isActive: true,
// //               discountPercent: Math.min(90, Math.max(0, Number(getField(fields, "flashSale[discountPercent]")) || 0)),
// //               endTime: getField(fields, "flashSale[endTime]") ? new Date(getField(fields, "flashSale[endTime]")) : null,
// //             }
// //           : { isActive: false },
// //         metaTitle: getField(fields, "metaTitle") || name,
// //         metaDescription: getField(fields, "metaDescription") || getField(fields, "shortDescription") || name,
// //       };

// //       const updated = await Product.findByIdAndUpdate(
// //         req.params._id,
// //         updateData,
// //         { new: true, runValidators: true, session }
// //       ).populate("category").lean();

// //       await session.commitTransaction();

// //       res.json({
// //         success: true,
// //         message: "Cập nhật thành công",
// //         data: formatProductResponse(updated),
// //       });

// //     } catch (error) {
// //       await session.abortTransaction();
// //       console.error("Lỗi cập nhật sản phẩm:", error);
// //       res.status(500).json({ success: false, message: "Lỗi server" });
// //     } finally {
// //       session.endSession();
// //     }
// //   });
// // };

// // // ==================== CÁC API KHÁC (GIỮ NGUYÊN) ====================
// // export const getAllProducts = async (req, res) => {
// //   try {
// //     const products = await Product.find({ isActive: true }).populate("category").lean();
// //     res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };

// // export const deleteProductById = async (req, res) => {
// //   try {
// //     const product = await Product.findByIdAndUpdate(req.params._id, { isActive: false }, { new: true });
// //     if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy" });
// //     res.json({ success: true, message: "Xóa thành công" });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };

// // export const getProductById = async (req, res) => {
// //   try {
// //     const product = await Product.findById(req.params._id).populate("category").lean();
// //     if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
// //     res.json({ success: true, data: formatProductResponse(product) });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };

// // export const getProductBySlug = async (req, res) => {
// //   try {
// //     const product = await Product.findOne({ slug: req.params.slug }).populate("category").lean();
// //     if (!product || !product.isActive) return res.status(404).json({ success: false, message: "Không tìm thấy" });
// //     res.json({ success: true, data: formatProductResponse(product) });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };

// // export const getProductsByCategory = async (req, res) => {
// //   try {
// //     const products = await Product.find({ category: req.params.categoryId, isActive: true }).populate("category").lean();
// //     res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };

// // export const getFlashSaleProducts = async (req, res) => {
// //   try {
// //     const now = new Date();
// //     const products = await Product.find({
// //       isActive: true,
// //       $or: [
// //         { "flashSale.isActive": true, "flashSale.endTime": { $gt: now } },
// //         { "variants.discountPercent": { $gt: 0 } },
// //       ],
// //     }).populate("category").lean();

// //     const formatted = products.map(formatProductResponse).filter(p => p.isFlashSale);
// //     res.json({ success: true, count: formatted.length, data: formatted });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: "Lỗi server" });
// //   }
// // };


// // export const getRelatedProductsByCategory = async (req, res) => {
// //   try {
// //     const { id } = req.params;

// //     // ✅ Validate ObjectId
// //     if (!mongoose.Types.ObjectId.isValid(id)) {
// //       return res.status(400).json({
// //         success: false,
// //         message: "ProductId không hợp lệ!",
// //       });
// //     }

// //     // ✅ Lấy sản phẩm gốc
// //     const product = await Product.findById(id);

// //     if (!product) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Không tìm thấy sản phẩm!",
// //       });
// //     }

// //     // ✅ Lấy sản phẩm cùng danh mục, trừ chính nó
// //     const relatedProducts = await Product.find({
// //       category: product.category,
// //       _id: { $ne: id },
// //     }).limit(8); // giới hạn 8 sản phẩm

// //     res.status(200).json({
// //       success: true,
// //       count: relatedProducts.length,
// //       data: relatedProducts,
// //     });
// //   } catch (err) {
// //     console.error("Lỗi getRelatedProductsByCategory:", err);
// //     res.status(500).json({
// //       success: false,
// //       message: "Lỗi server!",
// //     });
// //   }
// // };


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

// // ==================== GENERATE SKU ====================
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

//   // ==================== GIẢ LẬP LƯỢT BÁN (sold) ====================
//   let sold = 0;
//   if (product._id) {
//     const idStr = product._id.toString();
//     const seed = parseInt(idStr.substr(-6), 16) || 0;
//     // Phạm vi: từ 15 đến khoảng 2500 lượt bán (có thể chỉnh sửa nếu muốn nhiều hơn)
//     sold = 15 + (seed % 1000);
//   }

//   const soldText = sold >= 1000 ? `${(sold / 1000).toFixed(1)}k` : sold.toString();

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

//     // Lượt bán giả lập
//     sold,
//     soldText,
//   };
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

//       if (!name || !category) {
//         return res.status(400).json({ success: false, message: "Thiếu tên hoặc danh mục" });
//       }

//       if (await Product.exists({ slug })) {
//         return res.status(409).json({ success: false, message: "Slug đã tồn tại" });
//       }

//       const { mainImages, variantImagesByIndex } = processUploadedFiles(files);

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
//           if (attr[key] != null && attr[key] !== "") {
//             cleanedAttr[key] = String(attr[key]).trim();
//           }
//         });

//         return {
//           attributes: cleanedAttr,
//           sku: generateSkuFromAttributes(slug, cleanedAttr),
//           price: Math.max(1, Number(v.price) || 0),
//           stock: Math.max(0, Number(v.stock) || 0),
//           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
//           images: variantImagesByIndex[idx] || [],
//           isActive: true,
//         };
//       });

//       let specifications = {};
//       const specsJson = getField(fields, "specifications");
//       if (specsJson && specsJson !== "{}") {
//         try {
//           const parsed = JSON.parse(specsJson);
//           Object.keys(parsed).forEach(key => {
//             const val = parsed[key];
//             if (Array.isArray(val)) {
//               specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
//             } else if (val != null) {
//               specifications[key] = String(val).trim();
//             }
//           });
//         } catch (e) {
//           console.warn("Parse specifications thất bại:", e);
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
//         message: error.message?.includes("E11000") ? "Dữ liệu bị trùng (slug)" : "Lỗi server",
//       });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== EDIT PRODUCT ====================
// export const editProductById = (req, res) => {
//   form.parse(req, async (err, fields, files) => {
//     if (err) return res.status(500).json({ success: false, message: "Lỗi upload file" });

//     const session = await mongoose.startSession();
//     session.startTransaction();

//     try {
//       const product = await Product.findById(req.params._id).session(session);
//       if (!product) return res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });

//       const name = (getField(fields, "name") || product.name)?.trim();
//       const newSlug = generateSlug(getField(fields, "slug") || name);
//       const basePrice = Number(getField(fields, "basePrice") || product.basePrice || 0);

//       const { mainImages: newMainImages, variantImagesByIndex } = processUploadedFiles(files);
//       const mainImages = newMainImages.length > 0 ? newMainImages : product.images;

//       let rawVariants = [];
//       const variantsJson = getField(fields, "variants");
//       if (variantsJson) {
//         try {
//           rawVariants = JSON.parse(variantsJson);
//         } catch (e) {
//           return res.status(400).json({ success: false, message: "Dữ liệu phiên bản không hợp lệ" });
//         }
//       }

//       const variants = rawVariants.map((v, idx) => {
//         const attr = v.attributes || {};
//         const cleanedAttr = {};
//         Object.keys(attr).forEach(key => {
//           if (attr[key] != null && attr[key] !== "") {
//             cleanedAttr[key] = String(attr[key]).trim();
//           }
//         });

//         return {
//           attributes: cleanedAttr,
//           sku: generateSkuFromAttributes(newSlug, cleanedAttr),
//           price: Math.max(1, Number(v.price) || 0),
//           stock: Math.max(0, Number(v.stock) || 0),
//           discountPercent: Math.min(90, Math.max(0, Number(v.discountPercent) || 0)),
//           images: (variantImagesByIndex[idx] || []).length > 0
//             ? variantImagesByIndex[idx]
//             : (product.variants[idx]?.images || []),
//           isActive: true,
//         };
//       });

//       let specifications = { ...product.specifications?.toObject() || {} };
//       const specsJson = getField(fields, "specifications");
//       if (specsJson && specsJson !== "{}") {
//         try {
//           const newSpecs = JSON.parse(specsJson);
//           Object.keys(newSpecs).forEach(key => {
//             const val = newSpecs[key];
//             if (Array.isArray(val)) {
//               specifications[key] = val.map(v => String(v).trim()).filter(Boolean);
//             } else if (val != null) {
//               specifications[key] = String(val).trim();
//             }
//           });
//         } catch (e) {
//           console.warn("Lỗi parse specifications khi sửa:", e);
//         }
//       }

//       const flashActive = getField(fields, "flashSale[isActive]") === "true";

//       const updateData = {
//         name,
//         slug: newSlug,
//         basePrice,
//         shortDescription: getField(fields, "shortDescription") || product.shortDescription,
//         description: getField(fields, "description") || product.description,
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

//       const updated = await Product.findByIdAndUpdate(
//         req.params._id,
//         updateData,
//         { new: true, runValidators: true, session }
//       ).populate("category").lean();

//       await session.commitTransaction();

//       res.json({
//         success: true,
//         message: "Cập nhật thành công",
//         data: formatProductResponse(updated),
//       });

//     } catch (error) {
//       await session.abortTransaction();
//       console.error("Lỗi cập nhật sản phẩm:", error);
//       res.status(500).json({ success: false, message: "Lỗi server" });
//     } finally {
//       session.endSession();
//     }
//   });
// };

// // ==================== CÁC API KHÁC ====================
// export const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ isActive: true }).populate("category").lean();
//     res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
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
//     res.json({ success: true, count: products.length, data: products.map(formatProductResponse) });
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

//     const formatted = products.map(formatProductResponse).filter(p => p.isFlashSale);
//     res.json({ success: true, count: formatted.length, data: formatted });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// export const getRelatedProductsByCategory = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res.status(400).json({
//         success: false,
//         message: "ProductId không hợp lệ!",
//       });
//     }

//     const product = await Product.findById(id);
//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Không tìm thấy sản phẩm!",
//       });
//     }

//     const relatedProducts = await Product.find({
//       category: product.category,
//       _id: { $ne: id },
//       isActive: true,
//     }).limit(8).populate("category").lean();

//     res.status(200).json({
//       success: true,
//       count: relatedProducts.length,
//       data: relatedProducts.map(formatProductResponse),
//     });
//   } catch (err) {
//     console.error("Lỗi getRelatedProductsByCategory:", err);
//     res.status(500).json({
//       success: false,
//       message: "Lỗi server!",
//     });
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

  // ==================== GIẢ LẬP LƯỢT BÁN THEO YÊU CẦU ====================
  // 30% thấp (10-99), 70% trung bình (100-999)
  let sold = 0;
  if (product._id) {
    const idStr = product._id.toString();
    const seed = parseInt(idStr.substr(-8), 16) || 0;

    const rand = seed % 100; // 0-99

    if (rand < 30) {
      // 30% sản phẩm: lượt bán thấp (10 - 99)
      sold = 10 + (seed % 90);
    } else {
      // 70% sản phẩm: lượt bán trung bình (100 - 999)
      sold = 100 + (seed % 900);
    }
  }

  const soldText = sold.toString(); // Không có "k" vì tối đa 999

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

    // Lượt bán giả lập
    sold,
    soldText,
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

// ==================== EDIT PRODUCT ====================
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

// ==================== CÁC API KHÁC ====================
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

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ProductId không hợp lệ!",
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy sản phẩm!",
      });
    }

    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: id },
      isActive: true,
    }).limit(8).populate("category").lean();

    res.status(200).json({
      success: true,
      count: relatedProducts.length,
      data: relatedProducts.map(formatProductResponse),
    });
  } catch (err) {
    console.error("Lỗi getRelatedProductsByCategory:", err);
    res.status(500).json({
      success: false,
      message: "Lỗi server!",
    });
  }
};