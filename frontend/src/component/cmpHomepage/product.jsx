import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/static_home.css";
import "../../assets/css/cart_sanpham.css";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const API_BASE = "http://localhost:5000";

  // ====== FORMAT TIỀN VND ======
  const parsePriceToNumber = (value) => {
    if (value === null || value === undefined) return 0;
    if (typeof value === "number") return value;
    return (
      parseInt(
        value
          .toString()
          .replace(/[^\d]/g, "") // bỏ hết ký tự không phải số
          , 10
      ) || 0
    );
  };

  const formatVND = (value) => {
    const number = parsePriceToNumber(value);
    if (!number || number <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(number);
  };

  // ====== XỬ LÝ ẢNH ======
  const normalizeImageUrl = (img) => {
    if (!img) return "/placeholder.jpg";
    if (img.startsWith("http://") || img.startsWith("https://")) return img;
    const cleaned = img.replace(/^\/+/, "");
    return `${API_BASE}/${cleaned}`;
  };

  const getProductImage = (p) => {
    const img =
      (Array.isArray(p.imageUrl) && p.imageUrl[0]) ||
      p.imageUrl ||
      (Array.isArray(p.images) && p.images[0]) ||
      p.images ||
      p.thumbnail ||
      p.image;

    return normalizeImageUrl(img);
  };

  // ====== TÍNH GIÁ FLASH SALE (CHẮC ĂN, ÍT LỖI) ======
  const getDisplayPrices = (p) => {
    // giá gốc ưu tiên originalPrice, sau đó price
    const rawOriginal = p.originalPrice ?? p.price ?? 0;
    // giá sau giảm ưu tiên flashSalePrice, finalPrice rồi tới price
    const rawFinal = p.flashSalePrice ?? p.finalPrice ?? p.price ?? 0;

    let original = parsePriceToNumber(rawOriginal);
    let final = parsePriceToNumber(rawFinal);

    // nếu original chưa có mà có discountPercent thì suy ra
    const discountFromField = parsePriceToNumber(p.discountPercent);

    if ((!original || original <= 0) && discountFromField > 0 && final > 0) {
      original = Math.round((final * 100) / (100 - discountFromField));
    }

    // nếu final chưa có thì gán = original
    if (!final || final <= 0) {
      final = original;
    }

    // tính % giảm từ 2 giá
    let discountPercent = 0;
    if (original && final && original > final) {
      discountPercent = Math.round(((original - final) / original) * 100);
    }

    // nếu vẫn = 0 mà backend có discountPercent thì dùng luôn
    if (!discountPercent && discountFromField > 0) {
      discountPercent = discountFromField;
      if (original && (!final || final <= 0)) {
        final = Math.round(original * (100 - discountPercent) / 100);
      }
    }

    const hasDiscount =
      discountPercent > 0 && original > 0 && final > 0 && original > final;

    // nếu không giảm giá thì original hiển thị trùng final, không cần gạch ngang
    return {
      price: original || final,         // giá gốc
      flashPrice: hasDiscount ? final : final || original, // giá hiển thị
      discountPercent: hasDiscount ? discountPercent : 0,
      hasDiscount,
    };
  };

  // ====== TÊN DANH MỤC ======
  const getCategoryName = (p) => {
    if (p.categoryName) return p.categoryName;
    if (p.category?.name) return p.category.name;
    if (p.category?.categoryName) return p.category.categoryName;
    return "Danh mục";
  };

  // ====== THÊM VÀO GIỎ HÀNG ======
  const addToCart = (p) => {
    const { flashPrice, price } = getDisplayPrices(p);
    const img = getProductImage(p);
    const productIdReal = p._id || p.id;

    const color = null;
    const storage = null;

    const cartItem = {
      id: `${productIdReal}-noColor-noStorage`,
      productId: productIdReal,
      name: p.name,
      color,
      storage,
      price: flashPrice,
      originalPrice: price,
      img,
      qty: 1,
    };

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      cart = saved ? JSON.parse(saved) : [];
    } catch {
      cart = [];
    }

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

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    alert(`Đã thêm "${p.name}" vào giỏ hàng`);
  };

  // ====== LOAD FLASH SALE ======
  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/products/flash-sale"
        );
        if (res.data?.success) {
          setProducts(res.data.data.slice(0, 8));
        }
      } catch (err) {
        console.error("Flash Sale API error:", err);
      }
    };
    fetchFlashSale();
  }, []);

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section className="product-section mt-5">
      <div className="container">
        <div className="section-header d-flex justify-content-between align-items-center mb-4">
          <h2 className="title-product">🔥 Ưu đãi trong ngày</h2>
          <div>
            <span className="clock text-danger">
              <i className="bi bi-clock"></i>
            </span>{" "}
            <span id="dealtimer">00:00:00:00</span>
          </div>
        </div>

        <div className="row">
          {products.length > 0 ? (
            products.map((p) => {
              const imgUrl = getProductImage(p);
              const {
                price,
                flashPrice,
                discountPercent,
                hasDiscount,
              } = getDisplayPrices(p);

              const categoryName = getCategoryName(p);

              return (
                <div key={p._id} className="col-6 col-md-3 mb-4">
                  <div className="sc-product-card">
                    <div
                      className="sc-product-image-wrapper"
                      onClick={() => navigate(`/product-detail/${p._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={imgUrl}
                        alt={p.name}
                        className="sc-product-image"
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder.jpg";
                        }}
                      />

                      {hasDiscount && (
                        <span className="sc-badge-discount">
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

                    <div className="sc-product-info">
                      <h5
                        className="sc-product-name"
                        onClick={() => navigate(`/product-detail/${p._id}`)}
                        style={{ cursor: "pointer" }}
                      >
                        {p.name}
                      </h5>

                      <p className="sc-product-category">{categoryName}</p>

                      <div className="sc-product-prices">
                        <span className="sc-product-price">
                          {formatVND(flashPrice)}
                        </span>
                        {hasDiscount && (
                          <span className="sc-product-price-original">
                            {formatVND(price)}
                          </span>
                        )}
                      </div>

                      <div className="sc-product-buttons">
                        <button
                          className="sc-btn sc-btn-buy"
                          onClick={() => addToCart(p)}
                        >
                          Mua ngay
                        </button>

                        <button
                          className="sc-btn sc-btn-detail"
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
            <p className="text-center text-muted py-5 w-100">
              Hiện chưa có sản phẩm Flash Sale.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
