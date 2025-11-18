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
  const [wishlist, setWishlist] = useState([]); // <-- thêm dòng này

  const navigate = useNavigate();

  // ================== ADD TO CART LOCALSTORAGE ===================
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existed = cart.find((item) => item._id === product._id);

    if (existed) {
      existed.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Đã thêm sản phẩm vào giỏ hàng!");
  };
  // ==============================================================

  const formatVND = (value) => {
    const number = Number(value);
    if (isNaN(number) || number <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(number);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resProducts = await axios.get(
          "http://localhost:5000/api/products/flash-sale"
        );
        if (resProducts.data?.success) {
          setAllProducts(resProducts.data.data);
          setProducts(resProducts.data.data.slice(0, 8));
        }

        const resCategories = await axios.get(
          "http://localhost:5000/api/categories"
        );
        if (resCategories.data?.success) {
          setCategories(resCategories.data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const getProductCategoryId = (p) => {
    return p.categoryId?._id || p.categoryId || p.category?._id || p.category;
  };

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

  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);

    return cat?.categoryName || cat?.category_name || "Không có danh mục";
  };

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
          <h2 className="title-product">🔥 Sản phẩm bán chạy</h2>
          <a href="#" className="view-all">
            Xem tất cả <i className="bi bi-chevron-right"></i>
          </a>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs mb-3">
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

        {/* Product Grid */}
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
