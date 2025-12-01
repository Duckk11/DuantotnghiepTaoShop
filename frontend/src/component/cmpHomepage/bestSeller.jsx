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

  const API_BASE = "http://localhost:5000";

  // ----- COMMON HELPERS -----
  const parsePriceToNumber = (price) => {
    if (!price && price !== 0) return 0;
    if (typeof price === "number") return price;
    return (
      parseInt(price.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0
    );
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
      Array.isArray(p.variants) && p.variants.length > 0
        ? p.variants[0]
        : null;

    const img =
      p.images?.[0] ||
      (firstVariant?.images && firstVariant.images[0]) ||
      p.image ||
      p.thumbnail;

    return normalizeImageUrl(img);
  };

  // Tính giá hiển thị giống bên Detail
  const getDisplayPrices = (p) => {
    const firstVariant =
      Array.isArray(p.variants) && p.variants.length > 0
        ? p.variants[0]
        : null;

    const rawFinal =
      firstVariant?.finalPrice ||
      firstVariant?.price ||
      p.finalPrice ||
      p.price;

    const rawOriginal =
      firstVariant?.originalPrice || p.originalPrice || null;

    const price = parsePriceToNumber(rawFinal);
    let original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

    // Nếu không có original nhưng có discountPercent thì suy ra
    const discountPercentFromField = p.discountPercent || 0;

    if ((!original || original <= 0) && discountPercentFromField > 0) {
      original = Math.round(
        (price * 100) / (100 - discountPercentFromField)
      );
    }

    let discountPercent = discountPercentFromField;
    if (
      (!discountPercent || discountPercent <= 0) &&
      original &&
      original > price
    ) {
      discountPercent = Math.round(
        ((original - price) / original) * 100
      );
    }

    const hasDiscount =
      discountPercent > 0 && original && original > price;

    return {
      price,
      original,
      discountPercent: hasDiscount ? discountPercent : 0,
      hasDiscount,
    };
  };

  // ====== THÊM VÀO GIỎ HÀNG (CÓ BẮN SỰ KIỆN CHO HEADER) ======
  const addToCart = (p) => {
    const { price, original } = getDisplayPrices(p);
    const img = getProductImage(p);
    const productIdReal = p._id || p.id;

    // vì từ BestSeller không chọn màu / dung lượng nên để null
    const color = null;
    const storage = null;

    const cartItem = {
      id: `${productIdReal}-noColor-noStorage`,
      productId: productIdReal,
      name: p.name,
      color,
      storage,
      price,
      originalPrice: original || price,
      img,
      qty: 1,
    };

    console.log("[BestSeller] Thêm vào giỏ:", cartItem);

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      cart = saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("[BestSeller] Lỗi đọc cart từ localStorage:", e);
      cart = [];
    }

    // Nếu đã có sp cùng productId + color + storage thì cộng số lượng
    const idx = cart.findIndex(
      (item) =>
        item.productId === cartItem.productId &&
        item.color === cartItem.color &&
        item.storage === cartItem.storage
    );

    if (idx !== -1) {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
    } else {
      cart.push(cartItem);
    }

    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {
      console.error("[BestSeller] Lỗi lưu cart:", e);
    }

    // cho Header biết để cập nhật badge
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Đã thêm sản phẩm vào giỏ hàng!");
  };

  const getProductCategoryId = (p) =>
    p.category?._id || p.categoryId?._id || p.category || p.categoryId;

  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);
    return cat?.categoryName || cat?.category_name || "Khác";
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // ------ FETCH DATA ------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProducts = await axios.get(
          "http://localhost:5000/api/products"
        );
        if (resProducts.data?.success) {
          const sorted = resProducts.data.data.sort(
            (a, b) => (b.discountPercent || 0) - (a.discountPercent || 0)
          );
          setAllProducts(sorted);
          setProducts(sorted.slice(0, 8));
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

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);

    if (catId === "all") {
      setProducts(allProducts.slice(0, 8));
      return;
    }

    const filtered = allProducts.filter(
      (p) => getProductCategoryId(p) === catId
    );
    setProducts(filtered.slice(0, 8));
  };

  // ------ RENDER ------
  return (
    <section className="product-section mt-5">
      <div className="container">
        <div className="section-header d-flex justify-content-between align-items-center mb-4">
          <h2 className="title-product">Sản phẩm bán chạy</h2>
        </div>

        <div className="category-tabs mb-4 d-flex gap-2 flex-wrap">
          <button
            className={`tab-btn ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => handleCategoryClick("all")}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              className={`tab-btn ${
                activeCategory === cat._id ? "active" : ""
              }`}
              onClick={() => handleCategoryClick(cat._id)}
            >
              {cat.categoryName || cat.category_name}
            </button>
          ))}
        </div>

        <div className="row g-3">
          {products.length > 0 ? (
            products.map((p) => {
              const imgUrl = getProductImage(p);
              const {
                price,
                original,
                discountPercent,
                hasDiscount,
              } = getDisplayPrices(p);

              return (
                <div key={p._id} className="col-6 col-md-4 col-lg-3">
                  <div className="sc-product-card h-100 d-flex flex-column">
                    {/* IMAGE */}
                    <div
                      className="sc-product-image-wrapper position-relative"
                      onClick={() => navigate(`/product-detail/${p._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={imgUrl}
                        alt={p.name}
                        className="sc-product-image w-100"
                        style={{ objectFit: "cover" }}
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.jpg";
                        }}
                      />

                      {hasDiscount && (
                        <span className="sc-badge-discount-top-left">
                          -{discountPercent}%
                        </span>
                      )}

                      <button
                        className={`sc-btn-wishlist ${
                          wishlist.includes(p._id) ? "active" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(p._id);
                        }}
                      >
                        {wishlist.includes(p._id) ? "❤️" : "🤍"}
                      </button>
                    </div>

                    {/* INFO */}
                    <div className="sc-product-info mt-3 flex-grow-1 d-flex flex-column">
                      <h5
                        className="sc-product-name text-truncate"
                        onClick={() => navigate(`/product-detail/${p._id}`)}
                        style={{ cursor: "pointer" }}
                        title={p.name}
                      >
                        {p.name}
                      </h5>

                      <p className="sc-product-category text-muted small mb-2">
                        {getCategoryName(p)}
                      </p>

                      {/* PRICE */}
                      <div className="sc-product-prices mb-3">
                        <div className="fw-bold text-danger fs-5">
                          {formatVND(price)}
                        </div>

                        {hasDiscount && original && (
                          <div className="text-muted text-decoration-line-through small">
                            {formatVND(original)}
                          </div>
                        )}
                      </div>

                      {/* BUTTONS */}
                      <div className="sc-product-buttons mt-auto d-flex gap-2">
                        <button
                          className="sc-btn sc-btn-buy flex-fill"
                          onClick={() => addToCart(p)}
                        >
                          Mua ngay
                        </button>
                        <button
                          className="sc-btn sc-btn-detail flex-fill"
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
            <div className="col-12 text-center py-5">
              <p className="text-muted">Không có sản phẩm nào để hiển thị.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
