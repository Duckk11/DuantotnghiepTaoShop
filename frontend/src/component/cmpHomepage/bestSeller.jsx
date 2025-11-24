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
  const formatVND = (value) => {
    if (!value) return "0₫";
    const num =
      typeof value === "string"
        ? parseInt(value.replace(/[^0-9]/g, ""), 10)
        : value;
    if (isNaN(num) || num <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Thêm vào giỏ hàng
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existed = cart.find((item) => item._id === product._id);
    if (existed) {
      existed.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng!");
  };

  // Lấy ID danh mục từ product (hỗ trợ nhiều kiểu dữ liệu)
  const getProductCategoryId = (p) =>
    p.category?._id || p.categoryId?._id || p.category || p.categoryId;

  // Lấy tên danh mục
  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);
    return cat?.categoryName || cat?.category_name || "Khác";
  };

  // Toggle yêu thích
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Lấy dữ liệu khi component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Lấy sản phẩm
        const resProducts = await axios.get(
          "http://localhost:5000/api/products"
        );
        if (resProducts.data?.success) {
          // Sắp xếp theo % giảm giá cao nhất trước (bán chạy + khuyến mãi)
          const sorted = resProducts.data.data.sort(
            (a, b) => (b.discountPercent || 0) - (a.discountPercent || 0)
          );
          setAllProducts(sorted);
          setProducts(sorted.slice(0, 8)); // Hiển thị 8 sản phẩm đầu
        }

        // Lấy danh mục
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

  // Xử lý lọc theo danh mục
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

  return (
    <section className="product-section mt-5">
      <div className="container">
        {/* Tiêu đề */}
        <div className="section-header d-flex justify-content-between align-items-center mb-4">
          <h2 className="title-product">Sản phẩm bán chạy</h2>
        </div>

        {/* Tab danh mục */}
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

        {/* Danh sách sản phẩm */}
        <div className="row g-3">
          {products.length > 0 ? (
            products.map((p) => {
              const hasDiscount = (p.discountPercent || 0) > 0;

              return (
                <div key={p._id} className="col-6 col-md-4 col-lg-3">
                  <div className="sc-product-card h-100 d-flex flex-column">
                    {/* Ảnh + badge + wishlist */}
                    <div
                      className="sc-product-image-wrapper position-relative"
                      onClick={() => navigate(`/product-detail/${p._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={p.images?.[0] || "/placeholder.jpg"}
                        alt={p.name}
                        className="sc-product-image w-100"
                        style={{ objectFit: "cover" }}
                      />

                      {/* Badge giảm giá góc trái trên */}
                      {hasDiscount && (
                        <span className="sc-badge-discount-top-left">
                          -{p.discountPercent}%
                        </span>
                      )}

                      {/* Nút yêu thích */}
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

                    {/* Thông tin sản phẩm */}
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

                      {/* Giá */}
                      <div className="sc-product-prices mb-3">
                        {/* Giá sau giảm - to đùng đỏ */}
                        <div className="fw-bold text-danger fs-5">
                          {formatVND(
                            p.flashSalePrice || p.finalPrice || p.price
                          )}{" "}
                        </div>

                        {/* Giá gốc - gạch ngang nếu có giảm */}
                        {hasDiscount && p.originalPrice && (
                          <div className="text-muted text-decoration-line-through small">
                            {formatVND(p.originalPrice)}{" "}
                          </div>
                        )}
                      </div>

                      {/* Nút hành động */}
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
