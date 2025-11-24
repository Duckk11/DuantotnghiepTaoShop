

// // import React, { useState, useEffect, useMemo } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import axios from "axios";

// // import "../../assets/css/bootstrap.min.css";
// // import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// // import "../../assets/css/static-product-detail.css";

// // export default function DetailProduct() {
// //   const { productId } = useParams();
// //   const navigate = useNavigate();

// //   // State
// //   const [product, setProduct] = useState(null);
// //   const [activeTab, setActiveTab] = useState(0);                    // ← ĐÃ CÓ LẠI, HOẠT ĐỘNG BÌNH THƯỜNG
// //   const [mainImageIndex, setMainImageIndex] = useState(0);

// //   const [selectedColor, setSelectedColor] = useState(null);
// //   const [selectedStorage, setSelectedStorage] = useState(null);
// //   const [selectedVariant, setSelectedVariant] = useState(null);
// //   const [quantity, setQuantity] = useState(1);
// //  const currentImages = useMemo(() => {
// //     if (selectedVariant?.images && Array.isArray(selectedVariant.images) && selectedVariant.images.length > 0) {
// //       return selectedVariant.images;
// //     }
// //     if (product?.images && Array.isArray(product.images) && product.images.length > 0) {
// //       return product.images;
// //     }
// //     return [];
// //   }, [selectedVariant, product]);
// //   // Parse & format giá
// //   const parsePriceToNumber = (priceString) => {
// //     if (!priceString) return 0;
// //     if (typeof priceString === "number") return priceString;
// //     const cleaned = priceString.toString().replace(/[đ₫.,\s]/g, "");
// //     return parseInt(cleaned, 10) || 0;
// //   };

// //   const formatVND = (price) => {
// //     if (typeof price !== "number" || isNaN(price) || price < 0) return "0đ";
// //     return Math.floor(price).toLocaleString("vi-VN") + "đ";
// //   };

// //   // Fetch product
// //   useEffect(() => {
// //     const fetchProduct = async () => {
// //       try {
// //         const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
// //         const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;

// //         setProduct(data || null);
// //         setMainImageIndex(0);

// //         if (data?.variants && data.variants.length > 0) {
// //           const firstVariant = data.variants[0];
// //           const color = firstVariant.color || firstVariant.attributes?.color || null;
// //           const storage = firstVariant.storage || firstVariant.attributes?.storage || null;
// //           setSelectedColor(color);
// //           setSelectedStorage(storage);
// //           setSelectedVariant(firstVariant);
// //         }
// //       } catch (err) {
// //         console.error("API Error:", err);
// //       }
// //     };

// //     if (productId) fetchProduct();
// //   }, [productId]);

// //   // Tìm variant khi đổi màu/dung lượng
// //   useEffect(() => {
// //     if (!product?.variants || product.variants.length === 0) {
// //       setSelectedVariant(null);
// //       return;
// //     }

// //     const variant = product.variants.find((v) => {
// //       const vColor = (v.color || v.attributes?.color || "").toString().trim();
// //       const vStorage = (v.storage || v.attributes?.storage || "").toString().trim();
// //       const sColor = (selectedColor || "").toString().trim();
// //       const sStorage = (selectedStorage || "").toString().trim();
// //       return vColor === sColor && vStorage === sStorage;
// //     });

// //     setSelectedVariant(variant || null);
// //   }, [selectedColor, selectedStorage, product]);

// //   // Reset ảnh về đầu khi đổi variant
// //   useEffect(() => {
// //     setMainImageIndex(0);
// //   }, [selectedVariant]);

// //   // Điều chỉnh số lượng theo stock
// //   useEffect(() => {
// //     if (selectedVariant && selectedVariant.stock !== undefined) {
// //       const stock = selectedVariant.stock;
// //       if (quantity > stock && stock > 0) {
// //         setQuantity(Math.min(stock, 10));
// //       }
// //     }
// //   }, [selectedVariant, quantity]);

// //   // Tính giá
// //   const unitPrice = useMemo(() => {
// //     if (!product) return 0;
// //     if (selectedVariant) {
// //       const price = parsePriceToNumber(selectedVariant.finalPrice || selectedVariant.price);
// //       if (price > 0) return price;
// //     }
// //     const base = parsePriceToNumber(product.price || product.finalPrice || 0);
// //     let colorAdd = 0;
// //     if (selectedColor && product.colorPrices?.[selectedColor]) {
// //       const d = product.colorPrices[selectedColor];
// //       colorAdd = typeof d === "object" ? (d.priceNumber || parsePriceToNumber(d.price)) : parsePriceToNumber(d);
// //     }
// //     let storageAdd = 0;
// //     if (selectedStorage && product.storagePrices?.[selectedStorage]) {
// //       const d = product.storagePrices[selectedStorage];
// //       storageAdd = typeof d === "object" ? (d.priceNumber || parsePriceToNumber(d.price)) : parsePriceToNumber(d);
// //     }
// //     return base + colorAdd + storageAdd;
// //   }, [selectedVariant, selectedColor, selectedStorage, product]);

// //   const unitOriginalPrice = useMemo(() => {
// //     if (!product) return null;
// //     if (selectedVariant?.originalPrice) return parsePriceToNumber(selectedVariant.originalPrice);
// //     if ((selectedVariant?.discountPercent > 0) || product.discountPercent > 0) return unitPrice;
// //     if (product.originalPrice) {
// //       const base = parsePriceToNumber(product.originalPrice);
// //       const colorAdd = selectedColor && product.colorPrices?.[selectedColor]
// //         ? parsePriceToNumber(product.colorPrices[selectedColor].price || product.colorPrices[selectedColor].priceNumber || 0)
// //         : 0;
// //       const storageAdd = selectedStorage && product.storagePrices?.[selectedStorage]
// //         ? parsePriceToNumber(product.storagePrices[selectedStorage].price || product.storagePrices[selectedStorage].priceNumber || 0)
// //         : 0;
// //       return base + colorAdd + storageAdd;
// //     }
// //     return null;
// //   }, [selectedVariant, product, unitPrice, selectedColor, selectedStorage]);

// //   if (!product) return <div className="container py-5">Đang tải sản phẩm...</div>;

// //   // ẢNH – ĐÚNG THEO VARIANT
 

// //   const thumbnails = currentImages.slice(0, 6);

// //   const totalPrice = unitPrice * quantity;
// //   const totalOriginalPrice = unitOriginalPrice ? unitOriginalPrice * quantity : null;
// //   const displayPrice = formatVND(totalPrice);
// //   const displayOriginalPrice = totalOriginalPrice ? formatVND(totalOriginalPrice) : null;
// //   const displayStock = selectedVariant?.stock ?? product.stock ?? 0;

// //   // Danh sách màu & dung lượng
// //   const getAvailableColors = () => {
// //     if (product.variants?.length > 0) {
// //       return [...new Set(product.variants.map(v => v.color || v.attributes?.color).filter(Boolean))];
// //     }
// //     return product.specifications?.color
// //       ? Array.isArray(product.specifications.color)
// //         ? product.specifications.color.map(c => (typeof c === "string" ? c : c.name))
// //         : [product.specifications.color]
// //       : [];
// //   };

// //   const getAvailableStorages = () => {
// //     if (product.variants?.length > 0) {
// //       let filtered = product.variants;
// //       if (selectedColor) {
// //         const sColor = selectedColor.toString().trim();
// //         filtered = product.variants.filter(v =>
// //           (v.color || v.attributes?.color || "").toString().trim() === sColor
// //         );
// //       }
// //       return [...new Set(filtered.map(v => v.storage || v.attributes?.storage).filter(Boolean))];
// //     }
// //     return product.specifications?.storage
// //       ? typeof product.specifications.storage === "string"
// //         ? product.specifications.storage.split("/").map(s => s.trim())
// //         : Array.isArray(product.specifications.storage) ? product.specifications.storage : []
// //       : [];
// //   };

// //   const availableColors = getAvailableColors();
// //   const availableStorages = getAvailableStorages();

// //   const relatedProducts = [
// //     { name: "iPhone 15 Pro", price: "27.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg" },
// //     { name: "iPhone 14 Pro Max", price: "25.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg" },
// //     { name: "iPhone 13 Pro", price: "21.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg" },
// //     { name: "iPhone 12", price: "16.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/228736/iphone-12-xanh-la-thumbnew-600x600.jpg" },
// //   ];

// //   return (
// //     <main className="main-content">
// //       <div className="container">
// //         {/* Breadcrumb */}
// //         <nav className="breadcrumb">
// //           <a href="/" className="breadcrumb-link">Trang chủ</a>
// //           <span className="breadcrumb-separator">/</span>
// //           <a href="/#iphone" className="breadcrumb-link">iPhone</a>
// //           <span className="breadcrumb-separator">/</span>
// //           <span className="breadcrumb-current">{product.name}</span>
// //         </nav>

// //         <div className="product-detail">
// //           {/* IMAGE GALLERY */}
// //           <div className="product-gallery">
// //             <div className="main-image">
// //               <img
// //                 src={thumbnails[mainImageIndex] || "https://via.placeholder.com/600"}
// //                 alt={product.name}
// //                 id="mainProductImage"
// //               />
// //               {displayOriginalPrice && <span className="discount-badge">Giảm</span>}
// //             </div>

// //             {thumbnails.length > 1 && (
// //               <div className="thumbnail-grid">
// //                 {thumbnails.map((img, idx) => (
// //                   <button
// //                     key={idx}
// //                     className={`thumbnail ${mainImageIndex === idx ? "active" : ""}`}
// //                     onClick={() => setMainImageIndex(idx)}
// //                   >
// //                     <img src={img} alt={`Ảnh ${idx + 1}`} />
// //                   </button>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           {/* Product Info */}
// //           <div className="product-info">
// //             <div className="product-header">
// //               <h1 className="product-title">{product.name}</h1>
// //               <div className="product-meta">
// //                 <span className="rating">4.8 (128 đánh giá)</span>
// //                 <span className={`stock-badge ${displayStock > 0 ? "" : "out-of-stock"}`}>
// //                   {displayStock > 0 ? "Còn hàng" : "Hết hàng"}
// //                 </span>
// //               </div>
// //             </div>

// //             <div className="price-box">
// //               <div className="price-row">
// //                 <span className="current-price">{displayPrice}</span>
// //                 {displayOriginalPrice && <span className="original-price">{displayOriginalPrice}</span>}
// //               </div>
// //               <p className="price-note">Giá đã bao gồm VAT</p>
// //             </div>

// //             {/* Chọn màu */}
// //             {availableColors.length > 0 && (
// //               <div className="selection-group">
// //                 <h5 className="selection-title">Chọn màu sắc:</h5>
// //                 <div className="color-grid">
// //                   {availableColors.map((colorName) => {
// //                     let colorCode = colorName;
// //                     if (product.specifications?.color) {
// //                       const spec = product.specifications.color.find(c =>
// //                         (typeof c === "string" ? c : c.name) === colorName
// //                       );
// //                       if (spec && typeof spec !== "string") colorCode = spec.code || colorName;
// //                     }
// //                     return (
// //                       <label
// //                         key={colorName}
// //                         className={`color-option ${selectedColor === colorName ? "active" : ""}`}
// //                       >
// //                         <input
// //                           type="radio"
// //                           name="color"
// //                           checked={selectedColor === colorName}
// //                           onChange={() => setSelectedColor(colorName)}
// //                         />
// //                         <span className="color-box" style={{ backgroundColor: colorCode }}></span>
// //                         <span className="color-name">{colorName}</span>
// //                       </label>
// //                     );
// //                   })}
// //                 </div>
// //               </div>
// //             )}

// //             {/* Chọn dung lượng */}
// //             {availableStorages.length > 0 && (
// //               <div className="selection-group">
// //                 <h5 className="selection-title">Dung lượng:</h5>
// //                 <div className="storage-grid">
// //                   {availableStorages.map((storage) => (
// //                     <label
// //                       key={storage}
// //                       className={`storage-option ${selectedStorage === storage ? "active" : ""}`}
// //                     >
// //                       <input
// //                         type="radio"
// //                         name="storage"
// //                         checked={selectedStorage === storage}
// //                         onChange={() => setSelectedStorage(storage)}
// //                       />
// //                       <span className="storage-label">{storage}</span>
// //                     </label>
// //                   ))}
// //                 </div>
// //               </div>
// //             )}

// //             {/* Số lượng */}
// //             <div className="selection-group">
// //               <h5 className="selection-title">Số lượng:</h5>
// //               <div className="quantity-control">
// //                 <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}>−</button>
// //                 <input type="number" value={quantity} readOnly />
// //                 <button className="qty-btn" onClick={() => setQuantity(q => Math.min(displayStock || 10, q + 1))} disabled={quantity >= Math.min(displayStock || 10, 10)}>+</button>
// //               </div>
// //               {displayStock > 0 && displayStock < 10 && <p className="stock-info">Còn {displayStock} sản phẩm</p>}
// //             </div>

// //             <div className="action-buttons">
// //               <button className="btn btn-primary">Mua ngay</button>
// //               <button className="btn btn-outline">Thêm vào giỏ</button>
// //             </div>

// //             <div className="quick-actions">
// //               <button className="quick-btn">Yêu thích</button>
// //               <button className="quick-btn">Chia sẻ</button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* TABS – HOẠT ĐỘNG BÌNH THƯỜNG */}
// //         <div className="product-tabs">
// //           <div className="tabs-header">
// //             <button
// //               className={`tab-btn ${activeTab === 0 ? "active" : ""}`}
// //               onClick={() => setActiveTab(0)}
// //             >
// //               Thông tin sản phẩm
// //             </button>
// //             <button
// //               className={`tab-btn ${activeTab === 1 ? "active" : ""}`}
// //               onClick={() => setActiveTab(1)}
// //             >
// //               Thông số kỹ thuật
// //             </button>
// //           </div>

// //           <div className="tabs-content">
// //             <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
// //               <h2 className="title-product">Tính năng nổi bật</h2>
// //               <p>{product.description || "iPhone mang đến trải nghiệm đột phá với chip mạnh mẽ, khung titan bền bỉ và camera cải tiến."}</p>
// //             </div>

// //             <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
// //               <h2 className="title-product">Thông số chi tiết</h2>
// //               {product.specifications && (
// //                 <table className="specs-table">
// //                   <tbody>
// //                     <tr><th>Chip xử lý</th><td>{product.specifications.chip || "Không có data"}</td></tr>
// //                     <tr><th>Màn hình</th><td>{product.specifications.screen || "Không có data"}</td></tr>
// //                     <tr><th>Camera</th><td>{product.specifications.camera || "Không có data"}</td></tr>
// //                     <tr><th>Pin</th><td>{product.specifications.battery || "Không có data"}</td></tr>
// //                     <tr><th>Màu sắc</th><td>{availableColors.join(", ") || "Không có data"}</td></tr>
// //                     {product.variants?.length > 0 && (
// //                       <tr><th>Dung lượng</th><td>{availableStorages.join(", ") || product.specifications.storage || "Không có data"}</td></tr>
// //                     )}
// //                     <tr><th>Hệ điều hành</th><td>{product.specifications.os || "Không có data"}</td></tr>
// //                     <tr><th>RAM</th><td>{product.specifications.ram || "Không có data"}</td></tr>
// //                     <tr><th>Bảo hành</th><td>{product.specifications.warranty || "1 Năm"}</td></tr>
// //                   </tbody>
// //                 </table>
// //               )}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Sản phẩm liên quan */}
// //         <section className="related-products mt-4">
// //           <div className="section-header">
// //             <h2 className="title-product">Sản phẩm liên quan</h2>
// //           </div>
// //           <div className="row">
// //             {relatedProducts.map((p, i) => (
// //               <div key={i} className="col-6 col-md-3 mb-4">
// //                 <div className="product-card">
// //                   <div className="product-image-wrapper" onClick={() => navigate(`/product-detail/${i + 100}`)} style={{ cursor: "pointer" }}>
// //                     <img src={p.img} alt={p.name} className="product-image" />
// //                   </div>
// //                   <div className="product-info">
// //                     <h5 className="product-name" onClick={() => navigate(`/product-detail/${i + 100}`)}>{p.name}</h5>
// //                     <div className="product-prices"><span className="product-price">{p.price}</span></div>
// //                     <div className="product-buttons mt-2 d-flex gap-2">
// //                       <button className="btn btn-buy flex-grow-1 button-buy-now">Mua Ngay</button>
// //                       <button className="btn btn-detail flex-grow-1 button-details" onClick={() => navigate(`/product-detail/${i + 100}`)}>Chi Tiết</button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </section>
// //       </div>
// //     </main>
// //   );
// // }

// import React, { useState, useEffect, useMemo } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/static-product-detail.css";

// export default function DetailProduct() {
//   const { productId } = useParams();
//   const navigate = useNavigate();

//   // State
//   const [product, setProduct] = useState(null);
//   const [activeTab, setActiveTab] = useState(0);
//   const [mainImageIndex, setMainImageIndex] = useState(0);
//   const [selectedColor, setSelectedColor] = useState(null);
//   const [selectedStorage, setSelectedStorage] = useState(null);
//   const [selectedVariant, setSelectedVariant] = useState(null);
//   const [quantity, setQuantity] = useState(1);

//   // Helper
//   const parsePriceToNumber = (priceString) => {
//     if (!priceString) return 0;
//     if (typeof priceString === "number") return priceString;
//     return parseInt(priceString.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0;
//   };

//   const formatVND = (price) => {
//     if (typeof price !== "number" || isNaN(price) || price < 0) return "0đ";
//     return Math.floor(price).toLocaleString("vi-VN") + "đ";
//   };

//   // Fetch + auto chọn variant đầu tiên
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
//         const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;
//         setProduct(data || null);

//         if (!data) return;

//         // Ưu tiên lấy variant đầu tiên
//         if (data.variants && data.variants.length > 0) {
//           const first = data.variants[0];
//           setSelectedColor(first.color || first.attributes?.color);
//           setSelectedStorage(first.storage || first.attributes?.storage);
//           setSelectedVariant(first);
//         }
//       } catch (err) {
//         console.error("API Error:", err);
//       }
//     };

//     if (productId) fetchProduct();
//   }, [productId]);

//   // Tìm variant khi đổi màu/dung lượng
//   useEffect(() => {
//     if (!product?.variants || product.variants.length === 0) {
//       setSelectedVariant(null);
//       return;
//     }

//     const variant = product.variants.find((v) => {
//       const vColor = (v.color || v.attributes?.color || "").toString().trim();
//       const vStorage = (v.storage || v.attributes?.storage || "").toString().trim();
//       const sColor = (selectedColor || "").toString().trim();
//       const sStorage = (selectedStorage || "").toString().trim();
//       return vColor === sColor && vStorage === sStorage;
//     });

//     setSelectedVariant(variant || null);
//   }, [selectedColor, selectedStorage, product]);

//   // Reset ảnh khi đổi variant
//   useEffect(() => setMainImageIndex(0), [selectedVariant]);

//   // Giới hạn số lượng
//   useEffect(() => {
//     if (selectedVariant && selectedVariant.stock > 0 && quantity > selectedVariant.stock) {
//       setQuantity(Math.min(selectedVariant.stock, 10));
//     }
//   }, [selectedVariant, quantity]);

//   // Tính giá
//   const unitPrice = useMemo(() => {
//     if (!product) return 0;
//     if (selectedVariant) {
//       return parsePriceToNumber(selectedVariant.finalPrice || selectedVariant.price || product.price);
//     }
//     return parsePriceToNumber(product.price || product.finalPrice || 0);
//   }, [product, selectedVariant]);

//   const unitOriginalPrice = useMemo(() => {
//     if (!product) return null;
//     if (selectedVariant?.originalPrice) return parsePriceToNumber(selectedVariant.originalPrice);
//     if (product.originalPrice) return parsePriceToNumber(product.originalPrice);
//     return null;
//   }, [product, selectedVariant]);

//   // ẢNH: CHỈ DÙNG ẢNH CỦA VARIANT – KHÔNG DÙNG ẢNH CHUNG NỮA
//   const currentImages = useMemo(() => {
//     if (selectedVariant?.images && Array.isArray(selectedVariant.images) && selectedVariant.images.length > 0) {
//       return selectedVariant.images;
//     }
//     return []; // Không fallback về product.images nữa
//   }, [selectedVariant]);

//   const thumbnails = currentImages.slice(0, 6);

//   if (!product) {
//     return <div className="container py-5 text-center">Đang tải sản phẩm...</div>;
//   }

//   const totalPrice = unitPrice * quantity;
//   const totalOriginalPrice = unitOriginalPrice ? unitOriginalPrice * quantity : null;
//   const displayPrice = formatVND(totalPrice);
//   const displayOriginalPrice = totalOriginalPrice ? formatVND(totalOriginalPrice) : null;
//   const displayStock = selectedVariant?.stock ?? product.stock ?? 0;

//   // Danh sách màu & dung lượng
//   const availableColors = [...new Set(product.variants?.map(v => v.color || v.attributes?.color).filter(Boolean) || [])];
//   const availableStorages = (() => {
//     if (!product.variants) return [];
//     let filtered = product.variants;
//     if (selectedColor) {
//       filtered = filtered.filter(v => (v.color || v.attributes?.color || "").toString().trim() === selectedColor.toString().trim());
//     }
//     return [...new Set(filtered.map(v => v.storage || v.attributes?.storage).filter(Boolean))];
//   })();

//   // Sản phẩm liên quan
//   const relatedProducts = [
//     { id: "305658", name: "iPhone 15 Pro Max", price: "33.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-natural-titanium-thumb-600x600.jpg" },
//     { id: "289702", name: "iPhone 15 Pro", price: "27.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg" },
//     { id: "251192", name: "iPhone 14 Pro Max", price: "25.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg" },
//     { id: "223602", name: "iPhone 13 Pro Max", price: "21.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg" },
//   ];

//   return (
//     <main className="main-content">
//       <div className="container">
//         {/* Breadcrumb */}
//         <nav className="breadcrumb">
//           <a href="/" className="breadcrumb-link">Trang chủ</a>
//           <span className="breadcrumb-separator">/</span>
//           <a href="/#iphone" className="breadcrumb-link">iPhone</a>
//           <span className="breadcrumb-separator">/</span>
//           <span className="breadcrumb-current">{product.name}</span>
//         </nav>

//         <div className="product-detail">
//           {/* GALLERY – CHỈ HIỂN THỊ ẢNH CỦA VARIANT */}
//           <div className="product-gallery">
//             {currentImages.length > 0 ? (
//               <>
//                 <div className="main-image">
//                   <img src={currentImages[mainImageIndex]} alt={product.name} />
//                   {displayOriginalPrice && <span className="discount-badge">Giảm</span>}
//                 </div>

//                 {currentImages.length > 1 && (
//                   <div className="thumbnail-grid">
//                     {thumbnails.map((img, idx) => (
//                       <button
//                         key={idx}
//                         className={`thumbnail ${mainImageIndex === idx ? "active" : ""}`}
//                         onClick={() => setMainImageIndex(idx)}
//                       >
//                         <img src={img} alt={`Ảnh ${idx + 1}`} />
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </>
//             ) : (
//               <div className="main-image">
//                 <img src="https://via.placeholder.com/600x600.png?text=Không+có+ảnh" alt="Không có ảnh" />
//               </div>
//             )}
//           </div>

//           {/* Product Info */}
//           <div className="product-info">
//             <h1 className="product-title">{product.name}</h1>
//             <div className="product-meta">
//               <span className="rating">4.8 (128 đánh giá)</span>
//               <span className={`stock-badge ${displayStock > 0 ? "" : "out-of-stock"}`}>
//                 {displayStock > 0 ? "Còn hàng" : "Hết hàng"}
//               </span>
//             </div>

//             <div className="price-box">
//               <div className="price-row">
//                 <span className="current-price">{displayPrice}</span>
//                 {displayOriginalPrice && <span className="original-price">{displayOriginalPrice}</span>}
//               </div>
//               <p className="price-note">Giá đã bao gồm VAT</p>
//             </div>

//             {/* MÀU SẮC */}
//             {availableColors.length > 0 && (
//               <div className="selection-group">
//                 <h5 className="selection-title">Chọn màu sắc:</h5>
//                 <div className="color-grid">
//                   {availableColors.map((color) => (
//                     <label key={color} className={`color-option ${selectedColor === color ? "active" : ""}`}>
//                       <input type="radio" name="color" checked={selectedColor === color} onChange={() => setSelectedColor(color)} />
//                       <span className="color-box" style={{ backgroundColor: color }}></span>
//                       <span className="color-name">{color}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* DUNG LƯỢNG */}
//             {availableStorages.length > 0 && (
//               <div className="selection-group">
//                 <h5 className="selection-title">Dung lượng:</h5>
//                 <div className="storage-grid">
//                   {availableStorages.map((storage) => (
//                     <label key={storage} className={`storage-option ${selectedStorage === storage ? "active" : ""}`}>
//                       <input type="radio" name="storage" checked={selectedStorage === storage} onChange={() => setSelectedStorage(storage)} />
//                       <span className="storage-label">{storage}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Số lượng */}
//             <div className="selection-group">
//               <h5 className="selection-title">Số lượng:</h5>
//               <div className="quantity-control">
//                 <button onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}>−</button>
//                 <input type="number" value={quantity} readOnly />
//                 <button onClick={() => setQuantity(q => Math.min(displayStock || 10, q + 1))} disabled={quantity >= Math.min(displayStock || 10, 10)}>+</button>
//               </div>
//               {displayStock > 0 && displayStock < 10 && <p className="stock-info">Còn {displayStock} sản phẩm</p>}
//             </div>

//             <div className="action-buttons">
//               <button className="btn btn-primary">Mua ngay</button>
//               <button className="btn btn-outline">Thêm vào giỏ</button>
//             </div>
//           </div>
//         </div>

//         {/* TAB THÔNG SỐ */}
//         <div className="product-tabs mt-5">
//           <div className="tabs-header">
//             <button className={`tab-btn ${activeTab === 0 ? "active" : ""}`} onClick={() => setActiveTab(0)}>Thông tin sản phẩm</button>
//             <button className={`tab-btn ${activeTab === 1 ? "active" : ""}`} onClick={() => setActiveTab(1)}>Thông số kỹ thuật</button>
//           </div>
//           <div className="tabs-content">
//             <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
//               <h2 className="title-product">Tính năng nổi bật</h2>
//               <p>{product.description || "Sản phẩm chính hãng, chất lượng cao."}</p>
//             </div>
//             <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
//               <h2 className="title-product">Thông số kỹ thuật</h2>
//               <table className="specs-table">
//                 <tbody>
//                   <tr><th>Chip</th><td>{product.specifications?.chip || "-"}</td></tr>
//                   <tr><th>Màn hình</th><td>{product.specifications?.screen || "-"}</td></tr>
//                   <tr><th>Camera</th><td>{product.specifications?.camera || "-"}</td></tr>
//                   <tr><th>Pin</th><td>{product.specifications?.battery || "-"}</td></tr>
//                   <tr><th>Màu sắc</th><td>{availableColors.join(", ")}</td></tr>
//                   <tr><th>Dung lượng</th><td>{availableStorages.join(", ")}</td></tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>

//         {/* SẢN PHẨM LIÊN QUAN */}
//         <section className="related-products mt-5">
//           <div className="section-header">
//             <h2 className="title-product">Sản phẩm liên quan</h2>
//           </div>
//           <div className="row">
//             {relatedProducts.map((p) => (
//               <div key={p.id} className="col-6 col-md-3 mb-4">
//                 <div className="product-card">
//                   <div className="product-image-wrapper" onClick={() => navigate(`/product-detail/${p.id}`)} style={{ cursor: "pointer" }}>
//                     <img src={p.img} alt={p.name} className="product-image" />
//                   </div>
//                   <div className="product-info">
//                     <h5 className="product-name" onClick={() => navigate(`/product-detail/${p.id}`)} style={{ cursor: "pointer" }}>{p.name}</h5>
//                     <div className="product-prices"><span className="product-price">{p.price}</span></div>
//                     <div className="product-buttons mt-2 d-flex gap-2">
//                       <button className="btn btn-buy flex-grow-1 button-buy-now">Mua Ngay</button>
//                       <button className="btn btn-detail flex-grow-1 button-details" onClick={() => navigate(`/product-detail/${p.id}`)}>Chi Tiết</button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }

import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/static-product-detail.css";

export default function DetailProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  // Danh sách dung lượng theo màu hiện tại
  const availableStorages = useMemo(() => {
    if (!product?.variants || !selectedColor) return [];
    return [...new Set(
      product.variants
        .filter(v => String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim())
        .map(v => v.storage || v.attributes?.storage)
        .filter(Boolean)
    )];
  }, [product, selectedColor]);
  // Helper
  const parsePriceToNumber = (priceString) => {
    if (!priceString) return 0;
    if (typeof priceString === "number") return priceString;
    return parseInt(priceString.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0;
  };

  const formatVND = (price) => {
    if (typeof price !== "number" || isNaN(price) || price < 0) return "0đ";
    return Math.floor(price).toLocaleString("vi-VN") + "đ";
  };

  // Fetch + tự động chọn variant đầu tiên
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
        const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;
        setProduct(data);

        if (data?.variants && data.variants.length > 0) {
          const first = data.variants[0];
          const color = first.color || first.attributes?.color || null;
          const storage = first.storage || first.attributes?.storage || null;
          setSelectedColor(color);
          setSelectedStorage(storage);
          setSelectedVariant(first);
        }
      } catch (err) {
        console.error("Lỗi API:", err);
      }
    };
    if (productId) fetchProduct();
  }, [productId]);

  // Khi đổi màu → tự động chọn dung lượng đầu tiên của màu đó
  useEffect(() => {
    if (!product?.variants || !selectedColor) return;

    const variantsOfColor = product.variants.filter(v =>
      String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim()
    );

    if (variantsOfColor.length === 0) return;

    const firstStorage = variantsOfColor[0].storage || variantsOfColor[0].attributes?.storage || null;

    const isCurrentValid = variantsOfColor.some(v =>
      String(v.storage || v.attributes?.storage || "").trim() === String(selectedStorage || "").trim()
    );

    if (!isCurrentValid) {
      setSelectedStorage(firstStorage);
    }
  }, [selectedColor, product]);

  // Tìm variant hiện tại
  useEffect(() => {
    if (!product?.variants || !selectedColor || !selectedStorage) {
      setSelectedVariant(null);
      return;
    }

    const variant = product.variants.find(v =>
      String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim() &&
      String(v.storage || v.attributes?.storage || "").trim() === String(selectedStorage).trim()
    );

    setSelectedVariant(variant || null);
  }, [selectedColor, selectedStorage, product]);

  // Reset ảnh + giới hạn số lượng
  useEffect(() => setMainImageIndex(0), [selectedVariant]);
  useEffect(() => {
    if (selectedVariant?.stock > 0 && quantity > selectedVariant.stock) {
      setQuantity(Math.min(selectedVariant.stock, 10));
    }
  }, [selectedVariant, quantity]);

  // Giá
  const unitPrice = useMemo(() => {
    if (selectedVariant) return parsePriceToNumber(selectedVariant.finalPrice || selectedVariant.price);
    return parsePriceToNumber(product?.price || 0);
  }, [selectedVariant, product]);

  const unitOriginalPrice = selectedVariant?.originalPrice
    ? parsePriceToNumber(selectedVariant.originalPrice)
    : product?.originalPrice
      ? parsePriceToNumber(product.originalPrice)
      : null;

  // Ảnh chỉ từ variant
  const currentImages = useMemo(() => 
    selectedVariant?.images && Array.isArray(selectedVariant.images)
      ? selectedVariant.images
      : [],
    [selectedVariant]
  );

  const thumbnails = currentImages.slice(0, 6);

  // Loading
  if (!product) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Đang tải...</span>
        </div>
      </div>
    );
  }

  const totalPrice = unitPrice * quantity;
  const displayPrice = formatVND(totalPrice);
  const displayOriginalPrice = unitOriginalPrice ? formatVND(unitOriginalPrice * quantity) : null;
  const displayStock = selectedVariant?.stock ?? product?.stock ?? 0;

  // Danh sách màu
  const availableColors = [...new Set(
    (product.variants || []).map(v => v.color || v.attributes?.color).filter(Boolean)
  )];



  // Sản phẩm liên quan
  const relatedProducts = [
    { id: "305658", name: "iPhone 15 Pro Max", price: "33.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-natural-titanium-thumb-600x600.jpg" },
    { id: "289702", name: "iPhone 15 Pro", price: "27.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg" },
    { id: "251192", name: "iPhone 14 Pro Max", price: "25.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg" },
    { id: "223602", name: "iPhone 13 Pro Max", price: "21.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg" },
  ];

  return (
    <main className="main-content">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a href="/" className="breadcrumb-link">Trang chủ</a>
          <span className="breadcrumb-separator">/</span>
          <a href="/#iphone" className="breadcrumb-link">iPhone</a>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="product-detail">
          {/* Ảnh */}
          <div className="product-gallery">
            {currentImages.length > 0 ? (
              <>
                <div className="main-image">
                  <img src={currentImages[mainImageIndex]} alt={product.name} id="mainProductImage" />
                  {displayOriginalPrice && <span className="discount-badge">Giảm</span>}
                </div>

                {currentImages.length > 1 && (
                  <div className="thumbnail-grid">
                    {thumbnails.map((img, i) => (
                      <button
                        key={i}
                        className={`thumbnail ${mainImageIndex === i ? "active" : ""}`}
                        onClick={() => setMainImageIndex(i)}
                      >
                        <img src={img} alt={`Ảnh ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="main-image">
                <img src="https://via.placeholder.com/600x600.png?text=Không+có+ảnh" alt="Không có ảnh" />
              </div>
            )}
          </div>

          {/* Thông tin */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-meta">
                <span className="rating">4.8 (128 đánh giá)</span>
                <span className={`stock-badge ${displayStock > 0 ? "" : "out-of-stock"}`}>
                  {displayStock > 0 ? "Còn hàng" : "Hết hàng"}
                </span>
              </div>
            </div>

            <div className="price-box">
              <div className="price-row">
                <span className="current-price">{displayPrice}</span>
                {displayOriginalPrice && <span className="original-price">{displayOriginalPrice}</span>}
              </div>
              <p className="price-note">Giá đã bao gồm VAT</p>
            </div>

            {/* Chọn màu */}
            {availableColors.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Chọn màu sắc:</h5>
                <div className="color-grid">
                  {availableColors.map(color => (
                    <label key={color} className={`color-option ${selectedColor === color ? "active" : ""}`}>
                      <input type="radio" name="color" checked={selectedColor === color} onChange={() => setSelectedColor(color)} />
                      <span className="color-box" style={{ backgroundColor: color }}></span>
                      <span className="color-name">{color}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Chọn dung lượng */}
            {availableStorages.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Dung lượng:</h5>
                <div className="storage-grid">
                  {availableStorages.map(storage => (
                    <label key={storage} className={`storage-option ${selectedStorage === storage ? "active" : ""}`}>
                      <input type="radio" name="storage" checked={selectedStorage === storage} onChange={() => setSelectedStorage(storage)} />
                      <span className="storage-label">{storage}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Số lượng */}
            <div className="selection-group">
              <h5 className="selection-title">Số lượng:</h5>
              <div className="quantity-control">
                <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}>−</button>
                <input type="number" value={quantity} readOnly />
                <button className="qty-btn" onClick={() => setQuantity(q => Math.min(displayStock || 10, q + 1))} disabled={quantity >= Math.min(displayStock || 10, 10)}>+</button>
              </div>
              {displayStock > 0 && displayStock < 10 && <p className="stock-info">Còn {displayStock} sản phẩm</p>}
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary">Mua ngay</button>
              <button className="btn btn-outline">Thêm vào giỏ</button>
            </div>

            <div className="quick-actions">
              <button className="quick-btn">Yêu thích</button>
              <button className="quick-btn">Chia sẻ</button>
            </div>
          </div>
        </div>

        {/* Tab thông số */}
        <div className="product-tabs">
          <div className="tabs-header">
            <button className={`tab-btn ${activeTab === 0 ? "active" : ""}`} onClick={() => setActiveTab(0)}>Thông tin sản phẩm</button>
            <button className={`tab-btn ${activeTab === 1 ? "active" : ""}`} onClick={() => setActiveTab(1)}>Thông số kỹ thuật</button>
          </div>

          <div className="tabs-content">
            <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
              <h2 className="title-product">Tính năng nổi bật</h2>
              <p>{product.description || "iPhone mang đến trải nghiệm đỉnh cao với chip A17 Pro, camera 48MP và khung titan bền bỉ."}</p>
            </div>

            <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
              <h2 className="title-product">Thông số kỹ thuật chi tiết</h2>
              <table className="specs-table">
                <tbody>
                  <tr><th>Chip xử lý</th><td>{product.specifications?.chip || "-"}</td></tr>
                  <tr><th>Màn hình</th><td>{product.specifications?.screen || "-"}</td></tr>
                  <tr><th>Camera sau</th><td>{product.specifications?.camera || "-"}</td></tr>
                  <tr><th>Camera trước</th><td>{product.specifications?.frontCamera || "-"}</td></tr>
                  <tr><th>Pin</th><td>{product.specifications?.battery || "-"}</td></tr>
                  <tr><th>Màu sắc</th><td>{availableColors.join(", ")}</td></tr>
                  <tr><th>Dung lượng</th><td>{availableStorages.join(", ")}</td></tr>
                  <tr><th>Hệ điều hành</th><td>{product.specifications?.os || "-"}</td></tr>
                  <tr><th>RAM</th><td>{product.specifications?.ram || "-"}</td></tr>
                  <tr><th>Bảo hành</th><td>{product.specifications?.warranty || "12 tháng"}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sản phẩm liên quan */}
        <section className="related-products mt-4">
          <div className="section-header">
            <h2 className="title-product">Sản phẩm liên quan</h2>
          </div>
          <div className="row">
            {relatedProducts.map((p) => (
              <div key={p.id} className="col-6 col-md-3 mb-4">
                <div className="product-card">
                  <div className="product-image-wrapper" onClick={() => navigate(`/product-detail/${p.id}`)} style={{ cursor: "pointer" }}>
                    <img src={p.img} alt={p.name} className="product-image" />
                  </div>
                  <div className="product-info">
                    <h5 className="product-name" onClick={() => navigate(`/product-detail/${p.id}`)} style={{ cursor: "pointer" }}>
                      {p.name}
                    </h5>
                    <div className="product-prices">
                      <span className="product-price">{p.price}</span>
                    </div>
                    <div className="product-buttons mt-2 d-flex gap-2">
                      <button className="btn btn-buy flex-grow-1 button-buy-now">Mua Ngay</button>
                      <button className="btn btn-detail flex-grow-1 button-details" onClick={() => navigate(`/product-detail/${p.id}`)}>
                        Chi Tiết
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}