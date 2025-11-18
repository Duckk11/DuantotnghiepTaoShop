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

  // Format tiền VND
  const formatVND = (value) => {
    const number = Number(value);
    if (isNaN(number) || number <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(number);
  };

  // Dummy category nếu API không trả về
  const getCategoryName = (p) => {
    if (p.categoryName) return p.categoryName;
    if (p.category?.name) return p.category.name;
    return "Danh mục";
  };

  // Dummy Add to Cart
  const addToCart = (product) => {
    console.log("Added To Cart:", product);
    alert(`Đã thêm ${product.name} vào giỏ hàng`);
  };

  // Load Flash Sale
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
          <h2 className="title-product">🔥 Deal Of The Day</h2>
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
              const price = Number(p.price) || 0;
              const flashPrice = Number(p.flashSalePrice) || price;
              const discountPercent =
                flashPrice < price
                  ? Math.round(((price - flashPrice) / price) * 100)
                  : 0;

              const categoryName = getCategoryName(p);

              return (
                <div key={p._id} className="col-6 col-md-3 mb-4">
                  <div className="sc-product-card">
                    {/* <div
                      className="sc-product-image-wrapper"
                      onClick={() => navigate(`/product-detail/${p._id}`)}
                    >
                      <img
                        src={p.imageUrl?.[0] || p.imageUrl}
                        alt={p.name}
                        className="sc-product-image"
                      />
                      {discountPercent > 0 && (
                        <span className="sc-badge-discount">
                          -{discountPercent}%
                        </span>
                      )}
                    </div> */}

                    <div
                      className="sc-product-image-wrapper"
                      onClick={() => navigate(`/product-detail/${p._id}`)}
                    >
                      <img
                        src={p.imageUrl?.[0] || p.imageUrl}
                        alt={p.name}
                        className="sc-product-image"
                      />

                      {discountPercent > 0 && (
                        <span className="sc-badge-discount">
                          -{discountPercent}%
                        </span>
                      )}

                      <button
                        className={`sc-btn-wishlist ${
                          wishlist.includes(p._id) ? "active" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation(); // tránh click ảnh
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
                      >
                        {p.name}
                      </h5>

                      <p className="sc-product-category">{categoryName}</p>

                      <div className="sc-product-prices">
                        <span className="sc-product-price">
                          {formatVND(flashPrice)}
                        </span>

                        {flashPrice < price && (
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
                          Mua Ngay
                        </button>

                        <button
                          className="sc-btn sc-btn-detail"
                          onClick={() => navigate(`/product-detail/${p._id}`)}
                        >
                          Chi Tiết
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-muted py-5">
              Không có sản phẩm Best Seller.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
