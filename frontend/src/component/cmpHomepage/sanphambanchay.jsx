// /* eslint-disable no-unused-vars */
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/static_home.css";
// import "../../assets/css/cart_sanpham.css";

// export default function BestSeller() {
//   const [allProducts, setAllProducts] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [wishlist, setWishlist] = useState([]);
//   const navigate = useNavigate();

//   // THÊM STATE CHO TOAST
//   const [showToast, setShowToast] = useState(false);
//   const [toastProduct, setToastProduct] = useState(null); // lưu sản phẩm vừa thêm

//   const API_BASE = "http://localhost:5000";

//   // ----- COMMON HELPERS -----
//   const parsePriceToNumber = (price) => {
//     if (!price && price !== 0) return 0;
//     if (typeof price === "number") return price;
//     return parseInt(price.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0;
//   };

//   const formatVND = (value) => {
//     const num = parsePriceToNumber(value);
//     if (!num || num <= 0) return "0₫";
//     return new Intl.NumberFormat("vi-VN", {
//       style: "currency",
//       currency: "VND",
//       maximumFractionDigits: 0,
//     }).format(num);
//   };

//   const normalizeImageUrl = (img) => {
//     if (!img) return "/placeholder.jpg";
//     if (img.startsWith("http://") || img.startsWith("https://")) return img;
//     const cleaned = img.replace(/^\/+/, "");
//     return `${API_BASE}/${cleaned}`;
//   };

//   const getProductImage = (p) => {
//     const firstVariant =
//       Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0] : null;

//     const img =
//       p.images?.[0] ||
//       (firstVariant?.images && firstVariant.images[0]) ||
//       p.image ||
//       p.thumbnail;

//     return normalizeImageUrl(img);
//   };

//   const getDisplayPrices = (p) => {
//     const firstVariant =
//       Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0] : null;

//     const rawFinal =
//       firstVariant?.finalPrice ||
//       firstVariant?.price ||
//       p.finalPrice ||
//       p.price;

//     const rawOriginal = firstVariant?.originalPrice || p.originalPrice || null;

//     const price = parsePriceToNumber(rawFinal);
//     let original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

//     const discountPercentFromField = p.discountPercent || 0;

//     if ((!original || original <= 0) && discountPercentFromField > 0) {
//       original = Math.round((price * 100) / (100 - discountPercentFromField));
//     }

//     let discountPercent = discountPercentFromField;
//     if (
//       (!discountPercent || discountPercent <= 0) &&
//       original &&
//       original > price
//     ) {
//       discountPercent = Math.round(((original - price) / original) * 100);
//     }

//     const hasDiscount = discountPercent >= 1 && original && original > price;

//     return {
//       price,
//       original,
//       discountPercent: hasDiscount ? discountPercent : 0,
//       hasDiscount,
//     };
//   };

//   // ====== THÊM VÀO GIỎ HÀNG + HIỆN TOAST ======
//   const addToCart = (p) => {
//     const { price, original } = getDisplayPrices(p);
//     const img = getProductImage(p);
//     const productIdReal = p._id || p.id;

//     const cartItem = {
//       id: `${productIdReal}-noColor-noStorage`,
//       productId: productIdReal,
//       name: p.name,
//       color: null,
//       storage: null,
//       price,
//       originalPrice: original || price,
//       img,
//       qty: 1,
//     };

//     let cart = [];
//     try {
//       const saved = localStorage.getItem("cart");
//       cart = saved ? JSON.parse(saved) : [];
//     } catch (e) {
//       cart = [];
//     }

//     const idx = cart.findIndex(
//       (item) =>
//         item.productId === cartItem.productId &&
//         item.color === cartItem.color &&
//         item.storage === cartItem.storage
//     );

//     if (idx !== -1) {
//       cart[idx].qty += 1;
//     } else {
//       cart.push(cartItem);
//     }

//     localStorage.setItem("cart", JSON.stringify(cart));
//     // 🔔 báo cho Header cập nhật
//     window.dispatchEvent(new Event("wishlistUpdated"));
//     window.dispatchEvent(new Event("cartUpdated"));

//     // HIỆN TOAST ĐẸP Ở GÓC PHẢI DƯỚI
//     setToastProduct({ name: p.name, img });
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);
//   };

//   const getProductCategoryId = (p) =>
//     p.category?._id || p.categoryId?._id || p.category || p.categoryId;

//   const getCategoryName = (p) => {
//     const id = getProductCategoryId(p);
//     const cat = categories.find((c) => c._id === id);
//     return cat?.categoryName || cat?.category_name || "Khác";
//   };

//   const toggleWishlist = (productId) => {
//     setWishlist((prev) => {
//       const isExist = prev.includes(productId);
//       const updatedWishlist = isExist
//         ? prev.filter((id) => id !== productId)
//         : [...prev, productId];

//       localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
//       // 🔔 báo cho Header cập nhật số tim
//       window.dispatchEvent(new Event("wishlistUpdated"));
//       return updatedWishlist;
//     });
//   };

//   // ====== FETCH DATA ======
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const resProducts = await axios.get(
//           "http://localhost:5000/api/products"
//         );
//         if (resProducts.data?.success) {
//           const discountedProducts = resProducts.data.data.filter((p) => {
//             const { hasDiscount } = getDisplayPrices(p);
//             return hasDiscount;
//           });

//           const sorted = discountedProducts.sort((a, b) => {
//             const { discountPercent: da } = getDisplayPrices(a);
//             const { discountPercent: db } = getDisplayPrices(b);
//             return db - da;
//           });

//           setAllProducts(sorted);
//           setProducts(sorted.slice(0, 8));
//         }

//         const resCategories = await axios.get(
//           "http://localhost:5000/api/categories"
//         );
//         if (resCategories.data?.success) {
//           setCategories(resCategories.data.data);
//         }
//       } catch (err) {
//         console.error("Lỗi tải dữ liệu BestSeller:", err);
//       }
//     };

//     fetchData();
//   }, []);

//   //wishlist from localStorage
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem("wishlist");
//       setWishlist(saved ? JSON.parse(saved) : []);
//     } catch (e) {
//       setWishlist([]);
//     }
//   }, []);

//   const handleCategoryClick = (catId) => {
//     setActiveCategory(catId);

//     if (catId === "all") {
//       setProducts(allProducts.slice(0, 8));
//       return;
//     }

//     const filtered = allProducts
//       .filter((p) => getProductCategoryId(p) === catId)
//       .slice(0, 8);
//     setProducts(filtered);
//   };

//   // ====== RENDER ======
//   return (
//     <>
//       <section className="product-section mt-5">
//         <div className="container">
//           <div className="section-header d-flex justify-content-between align-items-center mb-4">
//             <h2 className="title-product">Sản phẩm bán chạy</h2>
//           </div>

//           {/* TAB DANH MỤC */}
//           <div
//             className="d-flex gap-3 flex-wrap mb-4 overflow-x-auto pb-2"
//             style={{ scrollbarWidth: "none" }}
//           >
//             <button
//               className={`px-4 py-2 fw-semibold transition-all ${
//                 activeCategory === "all"
//                   ? "bg-danger text-white shadow-sm"
//                   : "bg-light text-secondary border"
//               }`}
//               style={{
//                 borderRadius: "10px",
//                 minWidth: "110px",
//                 border: activeCategory === "all" ? "none" : "1px solid #dee2e6",
//                 fontSize: "14px",
//               }}
//               onClick={() => handleCategoryClick("all")}
//             >
//               Tất cả
//             </button>

//             {categories.map((cat) => {
//               const isActive = activeCategory === cat._id;

//               return (
//                 <button
//                   key={cat._id}
//                   className={`px-4 py-2 fw-semibold transition-all ${
//                     isActive
//                       ? "bg-danger text-white shadow-sm"
//                       : "bg-light text-secondary border"
//                   }`}
//                   style={{
//                     borderRadius: "10px",
//                     minWidth: "110px",
//                     border: isActive ? "none" : "1px solid #dee2e6",
//                     fontSize: "14px",
//                   }}
//                   onClick={() => handleCategoryClick(cat._id)}
//                 >
//                   {cat.categoryName || cat.category_name}
//                 </button>
//               );
//             })}
//           </div>

//           {/* DANH SÁCH SẢN PHẨM */}
//           <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4">
//             {products.length > 0 ? (
//               products.map((p) => {
//                 const imgUrl = getProductImage(p);
//                 const { price, original, discountPercent, hasDiscount } =
//                   getDisplayPrices(p);

//                 return (
//                   <div key={p._id} className="col d-flex">
//                     <div className="mp-card w-100 d-flex flex-column">
//                       <div className="mp-image-wrapper position-relative">
//                         {/* ❤️ WISHLIST */}
//                         <button
//                           className="wishlist-btn"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             toggleWishlist(p._id);
//                           }}
//                         >
//                           <i
//                             className={`bi ${
//                               wishlist.includes(p._id)
//                                 ? "bi-heart-fill text-danger"
//                                 : "bi-heart"
//                             }`}
//                           ></i>
//                         </button>

//                         {/* IMAGE */}
//                         <div
//                           onClick={() => navigate(`/product-detail/${p._id}`)}
//                         >
//                           {hasDiscount && (
//                             <span className="mp-badge-discount">
//                               -{discountPercent}%
//                             </span>
//                           )}

//                           <img
//                             src={imgUrl}
//                             alt={p.name}
//                             className="mp-image"
//                             onError={(e) => {
//                               e.currentTarget.src = "/placeholder.jpg";
//                             }}
//                           />
//                         </div>
//                       </div>

//                       <div className="mp-info flex-grow-1 d-flex flex-column">
//                         <h6
//                           className="mp-name"
//                           title={p.name}
//                           onClick={() => navigate(`/product-detail/${p._id}`)}
//                           style={{ cursor: "pointer" }}
//                         >
//                           {p.name}
//                         </h6>

//                         <p className="mp-category">{getCategoryName(p)}</p>

//                         <div className="mp-prices mb-3">
//                           <span className="mp-price">{formatVND(price)}</span>
//                           {hasDiscount && original && (
//                             <span className="mp-original">
//                               {formatVND(original)}
//                             </span>
//                           )}
//                         </div>

//                         <div className="mp-buttons mt-auto d-flex gap-2">
//                           <button
//                             className="mp-btn mp-btn-buy flex-fill"
//                             onClick={() => addToCart(p)}
//                           >
//                             Mua ngay
//                           </button>
//                           <button
//                             className="mp-btn mp-btn-detail flex-fill"
//                             onClick={() => navigate(`/product-detail/${p._id}`)}
//                           >
//                             Chi tiết
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             ) : (
//               <div className="col-12" style={{ width: "100%" }}>
//                 <div
//                   className="d-flex justify-content-center align-items-center"
//                   style={{ minHeight: "400px" }}
//                 >
//                   <div className="text-center">
//                     <i className="bi bi-inbox fs-1 text-muted opacity-50 mb-4"></i>
//                     <p className="text-muted fs-4 fw-medium mb-3">
//                       Hiện tại chưa có sản phẩm nào đang giảm giá
//                     </p>
//                     <p className="text-muted small">
//                       Hãy quay lại sau hoặc khám phá các sản phẩm khác nhé!
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* TOAST HIỆN Ở GÓC PHẢI DƯỚI */}
//       {showToast && toastProduct && (
//         <div
//           className="position-fixed bottom-0 end-0 p-4"
//           style={{ zIndex: 9999 }}
//         >
//           <div
//             className="toast show align-items-center border-0 shadow-lg rounded-4 overflow-hidden"
//             style={{
//               minWidth: "340px",
//               background: "white",
//             }}
//           >
//             <div className="d-flex">
//               <img
//                 src={toastProduct.img}
//                 alt={toastProduct.name}
//                 style={{ width: "80px", height: "80px", objectFit: "cover" }}
//               />
//               <div className="p-3 flex-grow-1">
//                 <div className="d-flex justify-content-between align-items-start">
//                   <div>
//                     <i className="bi bi-check-circle-fill text-success fs-4"></i>
//                     <strong className="ms-2 text-success">
//                       Thêm thành công!
//                     </strong>
//                   </div>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowToast(false)}
//                   ></button>
//                 </div>
//                 <p className="mb-0 mt-2 text-dark">
//                   Đã thêm <strong>{toastProduct.name}</strong> vào giỏ hàng
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/static_home.css";
import "../../assets/css/cart_sanpham.css";

export default function BestSeller() {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const [showToast, setShowToast] = useState(false);
  const [toastProduct, setToastProduct] = useState(null);

  const API_BASE = "http://localhost:5000";

  // ----- COMMON HELPERS -----
  const parsePriceToNumber = (price) => {
    if (!price && price !== 0) return 0;
    if (typeof price === "number") return price;
    return parseInt(price.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0;
  };

  const formatVND = (value) => {
    const num = parsePriceToNumber(value);
    if (!num || num <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const normalizeImageUrl = (img) => {
    if (!img) return "/placeholder.jpg";
    if (img.startsWith("http://") || img.startsWith("https://")) return img;
    const cleaned = img.replace(/^\/+/, "");
    return `${API_BASE}/${cleaned}`;
  };

  const getProductImage = (p) => {
    const firstVariant =
      Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0] : null;

    const img =
      p.images?.[0] ||
      (firstVariant?.images && firstVariant.images[0]) ||
      p.image ||
      p.thumbnail;

    return normalizeImageUrl(img);
  };

  const getDisplayPrices = (p) => {
    const firstVariant =
      Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0] : null;

    const rawFinal =
      firstVariant?.finalPrice ||
      firstVariant?.price ||
      p.finalPrice ||
      p.price ||
      p.minPrice ||
      p.priceRange;

    const rawOriginal = firstVariant?.originalPrice || p.originalPrice || null;

    const price = parsePriceToNumber(rawFinal);
    let original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

    const discountPercentFromField = p.discountPercent || 0;

    if ((!original || original <= 0) && discountPercentFromField > 0) {
      original = Math.round((price * 100) / (100 - discountPercentFromField));
    }

    let discountPercent = discountPercentFromField;
    if (
      (!discountPercent || discountPercent <= 0) &&
      original &&
      original > price
    ) {
      discountPercent = Math.round(((original - price) / original) * 100);
    }

    const hasDiscount = discountPercent >= 1 && original && original > price;

    return {
      price,
      original,
      discountPercent: hasDiscount ? discountPercent : 0,
      hasDiscount,
    };
  };

  // ====== THÊM VÀO GIỎ HÀNG + TOAST ======
  const addToCart = (p) => {
    const { price, original } = getDisplayPrices(p);
    const img = getProductImage(p);
    const productIdReal = p._id || p.id;

    const cartItem = {
      id: `${productIdReal}-noColor-noStorage`,
      productId: productIdReal,
      name: p.name,
      color: null,
      storage: null,
      price,
      originalPrice: original || price,
      img,
      qty: 1,
    };

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      cart = saved ? JSON.parse(saved) : [];
    } catch (e) {
      cart = [];
    }

    const idx = cart.findIndex(
      (item) =>
        item.productId === cartItem.productId &&
        item.color === cartItem.color &&
        item.storage === cartItem.storage
    );

    if (idx !== -1) {
      cart[idx].qty += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("wishlistUpdated"));
    window.dispatchEvent(new Event("cartUpdated"));

    setToastProduct({ name: p.name, img });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const getProductCategoryId = (p) =>
    p.category?._id || p.categoryId?._id || p.category || p.categoryId;

  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);
    return cat?.categoryName || cat?.category_name || "Khác";
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const isExist = prev.includes(productId);
      const updatedWishlist = isExist
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];

      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
      window.dispatchEvent(new Event("wishlistUpdated"));
      return updatedWishlist;
    });
  };

  // ====== FETCH DATA - SẮP XẾP THEO LƯỢT BÁN ======
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProducts = await axios.get(
          "http://localhost:5000/api/products"
        );
        if (resProducts.data?.success) {
          let bestSellers = resProducts.data.data.filter(
            (p) => (p.sold || 0) > 0
          );

          bestSellers.sort((a, b) => (b.sold || 0) - (a.sold || 0));

          setAllProducts(bestSellers);
          setProducts(bestSellers.slice(0, 8));
        }

        const resCategories = await axios.get(
          "http://localhost:5000/api/categories"
        );
        if (resCategories.data?.success) {
          setCategories(resCategories.data.data);
        }
      } catch (err) {
        console.error("Lỗi tải dữ liệu BestSeller:", err);
      }
    };

    fetchData();
  }, []);

  // Load wishlist
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      setWishlist(saved ? JSON.parse(saved) : []);
    } catch (e) {
      setWishlist([]);
    }
  }, []);

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);

    if (catId === "all") {
      setProducts(allProducts.slice(0, 8));
      return;
    }

    const filtered = allProducts
      .filter((p) => getProductCategoryId(p) === catId)
      .slice(0, 8);
    setProducts(filtered);
  };

  // ====== HIỂN THỊ LƯỢT BÁN ======
  const renderSoldText = (product) => {
    const sold = product.sold || 0;
    if (sold <= 0) return null;

    const displayText =
      product.soldText ||
      (sold >= 1000 ? `${(sold / 1000).toFixed(1)}k` : sold.toString());

    return (
      <span className="text-muted small">
        <i className="bi bi-cart-check me-1"></i>
        Đã bán {displayText}
      </span>
    );
  };

  // ====== RENDER ======
  return (
    <>
      <section className="product-section mt-5">
        <div className="container">
          <div className="section-header d-flex justify-content-between align-items-center mb-4">
            <h2 className="title-product">Sản phẩm bán chạy</h2>
          </div>

          {/* TAB DANH MỤC */}
          <div
            className="d-flex gap-3 flex-wrap mb-4 overflow-x-auto pb-2"
            style={{ scrollbarWidth: "none" }}
          >
            <button
              className={`px-4 py-2 fw-semibold transition-all ${
                activeCategory === "all"
                  ? "bg-danger text-white shadow-sm"
                  : "bg-light text-secondary border"
              }`}
              style={{
                borderRadius: "10px",
                minWidth: "110px",
                border: activeCategory === "all" ? "none" : "1px solid #dee2e6",
                fontSize: "14px",
              }}
              onClick={() => handleCategoryClick("all")}
            >
              Tất cả
            </button>

            {categories.map((cat) => {
              const isActive = activeCategory === cat._id;

              return (
                <button
                  key={cat._id}
                  className={`px-4 py-2 fw-semibold transition-all ${
                    isActive
                      ? "bg-danger text-white shadow-sm"
                      : "bg-light text-secondary border"
                  }`}
                  style={{
                    borderRadius: "10px",
                    minWidth: "110px",
                    border: isActive ? "none" : "1px solid #dee2e6",
                    fontSize: "14px",
                  }}
                  onClick={() => handleCategoryClick(cat._id)}
                >
                  {cat.categoryName || cat.category_name}
                </button>
              );
            })}
          </div>

          {/* DANH SÁCH SẢN PHẨM */}
          <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4">
            {products.length > 0 ? (
              products.map((p) => {
                const imgUrl = getProductImage(p);
                const { price, original, discountPercent, hasDiscount } =
                  getDisplayPrices(p);

                return (
                  <div key={p._id} className="col d-flex">
                    <div className="mp-card w-100 d-flex flex-column">
                      <div className="mp-image-wrapper position-relative">
                        {/* WISHLIST */}
                        <button
                          className="wishlist-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(p._id);
                          }}
                        >
                          <i
                            className={`bi ${
                              wishlist.includes(p._id)
                                ? "bi-heart-fill text-danger"
                                : "bi-heart"
                            }`}
                          ></i>
                        </button>

                        {/* IMAGE + BADGE */}
                        <div
                          onClick={() => navigate(`/product-detail/${p._id}`)}
                          style={{ cursor: "pointer" }}
                        >
                          {hasDiscount && (
                            <span className="mp-badge-discount">
                              -{discountPercent}%
                            </span>
                          )}

                          <img
                            src={imgUrl}
                            alt={p.name}
                            className="mp-image"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder.jpg";
                            }}
                          />
                        </div>
                      </div>

                      <div className="mp-info flex-grow-1 d-flex flex-column">
                        {/* TÊN SẢN PHẨM */}
                        <h6
                          className="mp-name"
                          title={p.name}
                          onClick={() => navigate(`/product-detail/${p._id}`)}
                          style={{ cursor: "pointer" }}
                        >
                          {p.name}
                        </h6>

                        {/* 👈👈 DANH MỤC (TRÁI) + LƯỢT BÁN (PHẢI) TRÊN CÙNG 1 HÀNG */}
                        <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                          {/* DANH MỤC - BÊN TRÁI */}
                          <div className="text-muted small">
                            {getCategoryName(p)}
                          </div>

                          {/* LƯỢT BÁN - BÊN PHẢI */}
                          <div className="text-muted small text-end">
                            {renderSoldText(p)}
                          </div>
                        </div>

                        {/* GIÁ */}
                        <div className="mp-prices mb-3">
                          <span className="mp-price">{formatVND(price)}</span>
                          {hasDiscount && original && (
                            <span className="mp-original ms-2">
                              {formatVND(original)}
                            </span>
                          )}
                        </div>

                        {/* NÚT */}
                        <div className="mp-buttons mt-auto d-flex gap-2">
                          <button
                            className="mp-btn mp-btn-buy flex-fill"
                            onClick={() => addToCart(p)}
                          >
                            Mua ngay
                          </button>
                          <button
                            className="mp-btn mp-btn-detail flex-fill"
                            onClick={() => navigate(`/product-detail/${p._id}`)}
                          >
                            Chi tiết
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-12">
                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{ minHeight: "400px" }}
                >
                  <div className="text-center">
                    <i className="bi bi-inbox fs-1 text-muted opacity-50 mb-4"></i>
                    <p className="text-muted fs-4 fw-medium mb-3">
                      Hiện tại chưa có sản phẩm bán chạy
                    </p>
                    <p className="text-muted small">
                      Hãy quay lại sau hoặc khám phá các sản phẩm khác nhé!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TOAST */}
      {showToast && toastProduct && (
        <div
          className="position-fixed bottom-0 end-0 p-4"
          style={{ zIndex: 9999 }}
        >
          <div
            className="toast show align-items-center border-0 shadow-lg rounded-4 overflow-hidden"
            style={{
              minWidth: "340px",
              background: "white",
            }}
          >
            <div className="d-flex">
              <img
                src={toastProduct.img}
                alt={toastProduct.name}
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <div className="p-3 flex-grow-1">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <i className="bi bi-check-circle-fill text-success fs-4"></i>
                    <strong className="ms-2 text-success">
                      Thêm thành công!
                    </strong>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowToast(false)}
                  ></button>
                </div>
                <p className="mb-0 mt-2 text-dark">
                  Đã thêm <strong>{toastProduct.name}</strong> vào giỏ hàng
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}