import React, { useState, useEffect } from "react";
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
  const [quantity, setQuantity] = useState(1);

  // Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/${productId}`
        );

        const data = Array.isArray(res.data.data)
          ? res.data.data[0]
          : res.data.data;

        setProduct(data || null);
        setMainImageIndex(0);
      } catch (err) {
        console.error("❌ API Error:", err);
      }
    };

    if (productId) fetchProduct();
  }, [productId]);

  if (!product)
    return <div className="container py-5">Đang tải sản phẩm...</div>;

  // Lấy tối đa 4 ảnh
  const thumbnails = Array.isArray(product.imageUrl)
    ? product.imageUrl.slice(0, 4)
    : [product.imageUrl];

  // Fake data gợi ý
  const relatedProducts = [
    {
      name: "iPhone 15 Pro",
      price: "27.990.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg",
    },
    {
      name: "iPhone 14 Pro Max",
      price: "25.490.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg",
    },
    {
      name: "iPhone 13 Pro",
      price: "21.990.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg",
    },
    {
      name: "iPhone 12",
      price: "16.490.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/228736/iphone-12-xanh-la-thumbnew-600x600.jpg",
    },
  ];

  return (
    <main className="main-content">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <a href="/" className="breadcrumb-link">
            Trang chủ
          </a>
          <span className="breadcrumb-separator">/</span>
          <a href="/#iphone" className="breadcrumb-link">
            iPhone
          </a>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        {/* Product Detail Section */}
        <div className="product-detail">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <img
                src={thumbnails[mainImageIndex]}
                alt={product.name}
                id="mainProductImage"
              />
              {product.originalPrice && (
                <span className="discount-badge">Giảm</span>
              )}
            </div>

            <div className="thumbnail-grid">
              {thumbnails.map((img, idx) => (
                <button
                  key={idx}
                  className={`thumbnail ${
                    mainImageIndex === idx ? "active" : ""
                  }`}
                  onClick={() => setMainImageIndex(idx)}
                >
                  <img src={img} alt={`Ảnh ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-meta">
                <span className="rating">⭐ 4.8 (128 đánh giá)</span>
                <span className="stock-badge">✓ Còn hàng</span>
              </div>
            </div>

            {/* Price */}
            <div className="price-box">
              <div className="price-row">
                <span className="current-price">{product.price}₫</span>
                {product.originalPrice && (
                  <span className="original-price">
                    {product.originalPrice}₫
                  </span>
                )}
              </div>
              <p className="price-note">Giá đã bao gồm VAT</p>
            </div>

            {/* Color Selection */}
            {product.specifications?.color?.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Chọn màu sắc:</h5>
                <div className="color-grid">
                  {product.specifications.color.map((c, idx) => {
                    const colorCode = typeof c === "string" ? c : c.code;
                    const colorName = typeof c === "string" ? c : c.name;

                    return (
                      <label
                        key={idx}
                        className={`color-option ${
                          selectedColor === colorName ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="color"
                          value={colorName}
                          checked={selectedColor === colorName}
                          onChange={() => setSelectedColor(colorName)}
                        />
                        <span
                          className="color-box"
                          style={{ backgroundColor: colorCode }}
                        ></span>
                        <span className="color-name">{colorName}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Storage Selection */}
            {product.specifications?.storage && (
              <div className="selection-group">
                <h5 className="selection-title">Dung lượng:</h5>
                <div className="storage-grid">
                  {product.specifications.storage
                    .split("/")
                    .map((s) => s.trim())
                    .map((s, idx) => (
                      <label
                        key={idx}
                        className={`storage-option ${
                          selectedStorage === s ? "active" : ""
                        }`}
                      >
                        <input
                          type="radio"
                          name="storage"
                          value={s}
                          checked={selectedStorage === s}
                          onChange={() => setSelectedStorage(s)}
                        />
                        <span className="storage-label">{s}</span>
                      </label>
                    ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="selection-group">
              <h5 className="selection-title">Số lượng:</h5>
              <div className="quantity-control">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>

                <input
                  type="number"
                  value={quantity}
                  readOnly
                  min="1"
                  max="10"
                />

                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="action-buttons">
              <button className="btn btn-primary">Mua ngay</button>
              <button className="btn btn-outline">🛒 Thêm vào giỏ</button>
            </div>

            <div className="quick-actions">
              <button className="quick-btn">❤️ Yêu thích</button>
              <button className="quick-btn">📤 Chia sẻ</button>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === 0 ? "active" : ""}`}
              onClick={() => setActiveTab(0)}
            >
              Thông tin sản phẩm
            </button>

            <button
              className={`tab-btn ${activeTab === 1 ? "active" : ""}`}
              onClick={() => setActiveTab(1)}
            >
              Thông số kỹ thuật
            </button>
          </div>

          <div className="tabs-content">
            {/* Tab 1 */}
            <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
              <h2 className="title-product">Tính năng nổi bật</h2>
              <p>
                {product.description ||
                  "iPhone mang đến trải nghiệm đột phá với chip mạnh mẽ, khung titan bền bỉ và camera cải tiến."}
              </p>
            </div>

            {/* Tab 2 */}
            <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
              <h2 className="title-product">Thông số chi tiết</h2>

              {product.specifications && (
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <th>Chip xử lý</th>
                      <td>{product.specifications.chip || "Không có data"}</td>
                    </tr>
                    <tr>
                      <th>Màn hình</th>
                      <td>
                        {product.specifications.screen || "Không có data"}
                      </td>
                    </tr>
                    <tr>
                      <th>Camera</th>
                      <td>
                        {product.specifications.camera || "Không có data"}
                      </td>
                    </tr>
                    <tr>
                      <th>Pin</th>
                      <td>
                        {product.specifications.battery || "Không có data"}
                      </td>
                    </tr>
                    <tr>
                      <th>Màu sắc</th>
                      <td>
                        {product.specifications.color?.length > 0
                          ? product.specifications.color.join(", ")
                          : "Không có data"}
                      </td>
                    </tr>
                    <tr>
                      <th>Hệ điều hành</th>
                      <td>{product.specifications.os || "Không có data"}</td>
                    </tr>
                    <tr>
                      <th>RAM</th>
                      <td>{product.specifications.ram || "Không có data"}</td>
                    </tr>
                    <tr>
                      <th>Bảo hành</th>
                      <td>
                        {product.specifications.warranty || "1 Năm"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="related-products mt-4">
          <div className="section-header">
            <h2 className="title-product">Sản phẩm liên quan</h2>
          </div>

          <div className="row">
            {relatedProducts.map((p, i) => {
              const _id = p._id || i;

              return (
                <div key={_id} className="col-6 col-md-3 mb-4">
                  <div className="product-card">
                    {/* Image */}
                    <div
                      className="product-image-wrapper"
                      onClick={() => navigate(`/product-detail/${_id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="product-image"
                      />
                    </div>

                    {/* Info */}
                    <div className="product-info">
                      <h5
                        className="product-name"
                        onClick={() => navigate(`/product-detail/${_id}`)}
                      >
                        {p.name}
                      </h5>

                      <div className="product-prices d-flex justify-content-between">
                        <span className="product-price">{p.price}</span>
                      </div>

                      <div className="product-buttons mt-2 d-flex gap-2">
                        <button
                          className="btn btn-buy flex-grow-1 button-buy-now"
                        >
                          Mua Ngay
                        </button>

                        <button
                          className="btn btn-detail flex-grow-1 button-details"
                          onClick={() => navigate(`/product-detail/${_id}`)}
                        >
                          Chi Tiết
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
