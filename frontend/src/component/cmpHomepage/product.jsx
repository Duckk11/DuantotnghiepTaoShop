

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/static_home.css";
// import "../../assets/css/cart_sanpham.css";

// export default function Product() {
//   const [products, setProducts] = useState([]);
//   const [wishlist, setWishlist] = useState([]);
//   const navigate = useNavigate();

//   const API_BASE = "http://localhost:5000";

//   // ====== GIỐNG HẾT BESTSELLER ======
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
//       p.thumbnail ||
//       p.imageUrl?.[0] ||
//       p.imageUrl;

//     return normalizeImageUrl(img);
//   };

//   // GIỐNG HẾT BESTSELLER – TÍNH GIÁ CHUẨN 100%
//   const getDisplayPrices = (p) => {
//     const firstVariant =
//       Array.isArray(p.variants) && p.variants.length > 0 ? p.variants[0] : null;

//     const rawFinal =
//       firstVariant?.finalPrice ||
//       firstVariant?.price ||
//       p.finalPrice ||
//       p.price ||
//       p.flashSalePrice;

//     const rawOriginal =
//       firstVariant?.originalPrice || p.originalPrice || null;

//     const price = parsePriceToNumber(rawFinal);
//     let original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

//     const discountPercentFromField = p.discountPercent || 0;

//     if ((!original || original <= 0) && discountPercentFromField > 0) {
//       original = Math.round((price * 100) / (100 - discountPercentFromField));
//     }

//     let discountPercent = discountPercentFromField;
//     if ((!discountPercent || discountPercent <= 0) && original && original > price) {
//       discountPercent = Math.round(((original - price) / original) * 100);
//     }

//     const hasDiscount = discountPercent > 0 && original && original > price;

//     return {
//       price,
//       original,
//       discountPercent: hasDiscount ? discountPercent : 0,
//       hasDiscount,
//     };
//   };

//   // GIỐNG HẾT BESTSELLER – LẤY DANH MỤC
//   const getCategoryName = (p) => {
//     return (
//       p.categoryName ||
//       p.category?.categoryName ||
//       p.category?.name ||
//       p.danhMuc?.tenDanhMuc ||
//       "Khác"
//     );
//   };

//   // ====== THÊM GIỎ HÀNG (giống BestSeller) ======
//   const addToCart = (p) => {
//     const { price, original } = getDisplayPrices(p);
//     const img = getProductImage(p);

//     const cartItem = {
//       id: `${p._id}-noColor-noStorage`,
//       productId: p._id,
//       name: p.name,
//       price,
//       originalPrice: original || price,
//       img,
//       qty: 1,
//     };

//     let cart = JSON.parse(localStorage.getItem("cart") || "[]");
//     const existing = cart.find(item => item.productId === p._id);

//     if (existing) existing.qty += 1;
//     else cart.push(cartItem);

//     localStorage.setItem("cart", JSON.stringify(cart));
//     window.dispatchEvent(new Event("cartUpdated"));
//     alert(`Đã thêm "${p.name}" vào giỏ hàng!`);
//   };

//   const toggleWishlist = (id) => {
//     setWishlist(prev =>
//       prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
//     );
//   };

//   // ====== LOAD FLASH SALE ======
//   useEffect(() => {
//     const fetchFlashSale = async () => {
//       try {
//         console.log("Gọi API Flash Sale...");
//         const res = await axios.get(`${API_BASE}/api/products/flash-sale`);

//         let list = [];
//         if (res.data?.success && Array.isArray(res.data.data)) {
//           list = res.data.data;
//         } else if (Array.isArray(res.data)) {
//           list = res.data;
//         }

//         // Sắp xếp giảm giá nhiều nhất lên đầu (giống BestSeller)
//         const sorted = list.sort((a, b) => 
//           (b.discountPercent || 0) - (a.discountPercent || 0)
//         );

//         setProducts(sorted.slice(0, 8));
//       } catch (err) {
//         console.error("Lỗi Flash Sale:", err.response?.data || err.message);
//         setProducts([]);
//       }
//     };

//     fetchFlashSale();
//   }, []);

//   return (
//     <section className="product-section mt-5">
//       <div className="container">
//         <div className="section-header d-flex justify-content-between align-items-center mb-4">
//           <h2 className="title-product">Dành Cho Bạn</h2>
//         </div>

//         <div className="row g-3">
//           {products.length > 0 ? (
//             products.map((p) => {
//               const imgUrl = getProductImage(p);
//               const { price, original, discountPercent, hasDiscount } = getDisplayPrices(p);

//               return (
//                 <div key={p._id} className="col-6 col-md-4 col-lg-3">
//                   <div className="sc-product-card h-100 d-flex flex-column">

//                     {/* ẢNH + BADGE + WISHLIST */}
//                     <div
//                       className="sc-product-image-wrapper position-relative"
//                       onClick={() => navigate(`/product-detail/${p._id}`)}
//                       style={{ cursor: "pointer" }}
//                     >
//                       <img
//                         src={imgUrl}
//                         alt={p.name}
//                         className="sc-product-image w-100"
//                         style={{ height: "220px", objectFit: "cover" }}
//                         onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
//                       />

//                       {hasDiscount && (
//                         <span className="sc-badge-discount-top-left">
//                           -{discountPercent}%
//                         </span>
//                       )}

//                       <button
//                         className={`sc-btn-wishlist ${wishlist.includes(p._id) ? "active" : ""}`}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           toggleWishlist(p._id);
//                         }}
//                       >
//                         {wishlist.includes(p._id) ? "Filled Heart" : "Empty Heart"}
//                       </button>
//                     </div>

//                     {/* THÔNG TIN – GIỐNG HẾT BESTSELLER */}
//                     <div className="sc-product-info mt-3 flex-grow-1 d-flex flex-column">
//                       <h5
//                         className="sc-product-name text-truncate"
//                         onClick={() => navigate(`/product-detail/${p._id}`)}
//                         style={{ cursor: "pointer" }}
//                         title={p.name}
//                       >
//                         {p.name}
//                       </h5>

//                       <p className="sc-product-category text-muted small mb-2">
//                         {getCategoryName(p)}
//                       </p>

//                       <div className="sc-product-prices mb-3">
//                         <div className="fw-bold text-danger fs-5">
//                           {formatVND(price)}
//                         </div>
//                         {hasDiscount && original && (
//                           <div className="text-muted text-decoration-line-through small">
//                             {formatVND(original)}
//                           </div>
//                         )}
//                       </div>

//                       <div className="sc-product-buttons mt-auto d-flex gap-2">
//                         <button
//                           className="sc-btn sc-btn-buy flex-fill"
//                           onClick={() => addToCart(p)}
//                         >
//                           Mua ngay
//                         </button>
//                         <button
//                           className="sc-btn sc-btn-detail flex-fill"
//                           onClick={() => navigate(`/product-detail/${p._id}`)}
//                         >
//                           Chi tiết
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })
//           ) : (
//             <div className="col-12 text-center py-5">
//               <p className="text-muted fs-4">Không có sản phẩm Flash Sale nào.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/static_home.css";
import "../../assets/css/cart_sanpham.css";

export default function BestSeller() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [showToast, setShowToast] = useState(false);
  const [toastProduct, setToastProduct] = useState(null);

  const navigate = useNavigate();
  const API_BASE = "http://localhost:5000";

  // Kiểm tra đăng nhập → đổi tiêu đề
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isLoggedIn = !!user?._id;
  const sectionTitle = isLoggedIn ? "Dành cho bạn" : "Sản phẩm mới";

  // Format giá
  const formatVND = (value) => {
    if (!value) return "0đ";
    const num = parseInt(String(value).replace(/[đ₫.,\s]/g, ""), 10) || 0;
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Xử lý ảnh
  const normalizeImageUrl = (img) => {
    if (!img) return "/placeholder.jpg";
    if (img.startsWith("http")) return img;
    return `${API_BASE}/${img.replace(/^\/+/, "")}`;
  };

  const getProductImage = (p) => {
    const firstVariant = p.variants?.[0] || null;
    const img = p.images?.[0] || firstVariant?.images?.[0] || p.image || p.thumbnail;
    return normalizeImageUrl(img);
  };

  // Tính giá + % giảm
  const getDisplayPrices = (p) => {
    const firstVariant = p.variants?.[0] || null;
    const price = firstVariant?.finalPrice || firstVariant?.price || p.finalPrice || p.price || 0;
    const original = firstVariant?.originalPrice || p.originalPrice;
    const parsedPrice = parseInt(String(price).replace(/[đ₫.,\s]/g, ""), 10) || 0;
    const parsedOriginal = original ? parseInt(String(original).replace(/[đ₫.,\s]/g, ""), 10) : null;

    let discountPercent = p.discountPercent || 0;
    if ((!discountPercent || discountPercent <= 0) && parsedOriginal && parsedOriginal > parsedPrice) {
      discountPercent = Math.round(((parsedOriginal - parsedPrice) / parsedOriginal) * 100);
    }

    const hasDiscount = discountPercent >= 1;

    return {
      price: parsedPrice,
      original: parsedOriginal,
      discountPercent: hasDiscount ? discountPercent : 0,
      hasDiscount,
    };
  };

  // Thêm vào giỏ hàng + hiện toast
  const addToCart = (p) => {
    const { price, original } = getDisplayPrices(p);
    const img = getProductImage(p);

    const cartItem = {
      id: `${p._id}-noColor-noStorage`,
      productId: p._id,
      name: p.name,
      color: null,
      storage: null,
      price,
      originalPrice: original || price,
      img,
      qty: 1,
    };

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const idx = cart.findIndex((i) => i.productId === cartItem.productId && i.color === null && i.storage === null);

    if (idx !== -1) cart[idx].qty += 1;
    else cart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    setToastProduct({ name: p.name, img });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Lấy danh mục
  const getProductCategoryId = (p) =>
    p.category?._id || p.categoryId?._id || p.category || p.categoryId;

  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);
    return cat?.categoryName || cat?.category_name || "Khác";
  };

  // LẤY 8 SẢN PHẨM MỚI NHẤT THEO NGÀY TẠO
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get(`${API_BASE}/api/products`),
          axios.get(`${API_BASE}/api/categories`),
        ]);

        if (prodRes.data.success) {
          const newest = prodRes.data.data
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 8);
          setProducts(newest);
        }

        if (catRes.data.success) {
          setCategories(catRes.data.data);
        }
      } catch (err) {
        console.error("Lỗi tải dữ liệu:", err);
      }
    };

    fetchData();
  }, []);

  // Lọc theo danh mục (lấy mới nhất trong danh mục)
  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    axios.get(`${API_BASE}/api/products`).then((res) => {
      if (res.data.success) {
        let filtered = res.data.data;
        if (catId !== "all") {
          filtered = filtered.filter((p) => getProductCategoryId(p) === catId);
        }
        const newest = filtered
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 8);
        setProducts(newest);
      }
    });
  };

  return (
    <>
      <section className="product-section mt-5">
        <div className="container">
          {/* Tiêu đề động */}
          <div className="section-header d-flex justify-content-between align-items-center mb-4">
            <h2 className="title-product">{sectionTitle}</h2>
          </div>

          {/* Tab danh mục */}
          <div className="d-flex gap-3 flex-wrap mb-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            <button
              className={`px-4 py-2 fw-semibold transition-all ${
                activeCategory === "all" ? "bg-danger text-white shadow-sm" : "bg-light text-secondary border"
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
                    isActive ? "bg-danger text-white shadow-sm" : "bg-light text-secondary border"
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

          {/* Danh sách 8 sản phẩm mới nhất */}
          <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4">
            {products.length > 0 ? (
              products.map((p) => {
                const imgUrl = getProductImage(p);
                const { price, original, discountPercent, hasDiscount } = getDisplayPrices(p);

                return (
                  <div key={p._id} className="col d-flex">
                    <div className="mp-card w-100 d-flex flex-column">
                      <div
                        className="mp-image-wrapper position-relative"
                        onClick={() => navigate(`/product-detail/${p._id}`)}
                        style={{ cursor: "pointer" }}
                      >
                        {hasDiscount && (
                          <span className="mp-badge-discount">-{discountPercent}%</span>
                        )}
                        <img
                          src={imgUrl}
                          alt={p.name}
                          className="mp-image"
                          onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
                        />
                      </div>

                      <div className="mp-info flex-grow-1 d-flex flex-column">
                        <h6
                          className="mp-name"
                          title={p.name}
                          onClick={() => navigate(`/product-detail/${p._id}`)}
                          style={{ cursor: "pointer" }}
                        >
                          {p.name}
                        </h6>
                        <p className="mp-category">{getCategoryName(p)}</p>

                        <div className="mp-prices mb-3">
                          <span className="mp-price">{formatVND(price)}</span>
                          {hasDiscount && original && (
                            <span className="mp-original">{formatVND(original)}</span>
                          )}
                        </div>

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
              <div className="col-12" style={{ width: "100%" }}>
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "400px", width: "100%" }}>
                  <div className="text-center">
                    <i className="bi bi-box fs-1 text-muted opacity-50 mb-4"></i>
                    <p className="text-muted fs-4 fw-medium mb-3">
                      Chưa có sản phẩm mới
                    </p>
                    <p className="text-muted small">
                      Hãy quay lại sau để xem sản phẩm mới nhất nhé!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Toast góc phải dưới */}
      {showToast && toastProduct && (
        <div className="position-fixed bottom-0 end-0 p-4" style={{ zIndex: 9999 }}>
          <div className="toast show shadow-lg rounded-4 overflow-hidden border-0" style={{ minWidth: "340px", background: "white" }}>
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
                    <strong className="ms-2 text-success">Thêm thành công!</strong>
                  </div>
                  <button type="button" className="btn-close" onClick={() => setShowToast(false)}></button>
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