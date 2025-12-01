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

  const API_BASE = "http://localhost:5000";

  // Chuẩn hóa đường dẫn ảnh (full URL)
  const normalizeImageUrl = (img) => {
    if (!img) {
      return "https://via.placeholder.com/600x600.png?text=Không+có+ảnh";
    }
    if (img.startsWith("http://") || img.startsWith("https://")) return img;
    const cleaned = img.replace(/^\/+/, "");
    return `${API_BASE}/${cleaned}`;
  };

  // 👉 Helper
  const parsePriceToNumber = (priceString) => {
    if (!priceString) return 0;
    if (typeof priceString === "number") return priceString;
    return (
      parseInt(priceString.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0
    );
  };

  const formatVND = (price) => {
    if (typeof price !== "number" || isNaN(price) || price < 0) return "0đ";
    return Math.floor(price).toLocaleString("vi-VN") + "đ";
  };

  // 👉 Fetch + chọn variant đầu tiên
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/${productId}`
        );
        const data = Array.isArray(res.data.data)
          ? res.data.data[0]
          : res.data.data;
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

  // 👉 Danh sách dung lượng theo màu
  const availableStorages = useMemo(() => {
    if (!product?.variants || !selectedColor) return [];
    return [
      ...new Set(
        product.variants
          .filter(
            (v) =>
              String(v.color || v.attributes?.color || "").trim() ===
              String(selectedColor).trim()
          )
          .map((v) => v.storage || v.attributes?.storage)
          .filter(Boolean)
      ),
    ];
  }, [product, selectedColor]);

  // 👉 Khi đổi màu: auto chọn dung lượng đầu tiên nếu dung lượng hiện tại không hợp lệ
  useEffect(() => {
    if (!product?.variants || !selectedColor) return;

    const variantsOfColor = product.variants.filter(
      (v) =>
        String(v.color || v.attributes?.color || "").trim() ===
        String(selectedColor).trim()
    );
    if (variantsOfColor.length === 0) return;

    const firstStorage =
      variantsOfColor[0].storage || variantsOfColor[0].attributes?.storage;

    const isCurrentValid = variantsOfColor.some(
      (v) =>
        String(v.storage || v.attributes?.storage || "").trim() ===
        String(selectedStorage || "").trim()
    );

    if (!isCurrentValid) setSelectedStorage(firstStorage || null);
  }, [selectedColor, product, selectedStorage]);

  // 👉 Tìm variant hiện tại
  useEffect(() => {
    if (!product?.variants || !selectedColor || !selectedStorage) {
      setSelectedVariant(null);
      return;
    }

    const variant = product.variants.find(
      (v) =>
        String(v.color || v.attributes?.color || "").trim() ===
          String(selectedColor).trim() &&
        String(v.storage || v.attributes?.storage || "").trim() ===
          String(selectedStorage).trim()
    );
    setSelectedVariant(variant || null);
  }, [selectedColor, selectedStorage, product]);

  // 👉 Reset ảnh & giới hạn số lượng theo stock
  useEffect(() => setMainImageIndex(0), [selectedVariant]);

  useEffect(() => {
    if (selectedVariant?.stock > 0 && quantity > selectedVariant.stock) {
      setQuantity(Math.min(selectedVariant.stock, 10));
    }
  }, [selectedVariant, quantity]);

  // 👉 Tính giá
  const unitPrice = useMemo(() => {
    if (selectedVariant)
      return parsePriceToNumber(
        selectedVariant.finalPrice || selectedVariant.price
      );
    return parsePriceToNumber(product?.price || 0);
  }, [selectedVariant, product]);

  const unitOriginalPrice = selectedVariant?.originalPrice
    ? parsePriceToNumber(selectedVariant.originalPrice)
    : product?.originalPrice
    ? parsePriceToNumber(product.originalPrice)
    : null;

  // 👉 Ảnh: ưu tiên ảnh variant, sau đó đến ảnh product
  const currentImages = useMemo(() => {
    let imgs = [];
    if (
      selectedVariant?.images &&
      Array.isArray(selectedVariant.images) &&
      selectedVariant.images.length > 0
    ) {
      imgs = selectedVariant.images;
    } else if (product?.images && Array.isArray(product.images)) {
      imgs = product.images;
    } else if (product?.imageUrl && Array.isArray(product.imageUrl)) {
      imgs = product.imageUrl;
    }
    return imgs.map((img) => normalizeImageUrl(img));
  }, [selectedVariant, product]);

  const thumbnails = currentImages.slice(0, 6);

  // 👉 Loading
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
  const displayOriginalPrice = unitOriginalPrice
    ? formatVND(unitOriginalPrice * quantity)
    : null;
  const displayStock = selectedVariant?.stock ?? product?.stock ?? 0;

  // 👉 Danh sách màu
  const availableColors = [
    ...new Set(
      (product.variants || [])
        .map((v) => v.color || v.attributes?.color)
        .filter(Boolean)
    ),
  ];

  // 👉 Hàm thêm vào giỏ dùng chung
  const addToCart = (goToCart = false) => {
    if (!product || !selectedVariant) {
      alert("Vui lòng chọn đầy đủ màu và dung lượng trước khi thêm giỏ hàng.");
      return;
    }

    const color =
      selectedColor ||
      selectedVariant.color ||
      selectedVariant.attributes?.color ||
      null;
    const storage =
      selectedStorage ||
      selectedVariant.storage ||
      selectedVariant.attributes?.storage ||
      null;

    const price = unitPrice;
    const originalPrice = unitOriginalPrice || price;

    const rawImg =
      (Array.isArray(selectedVariant.images) && selectedVariant.images[0]) ||
      (Array.isArray(product.images) && product.images[0]) ||
      (Array.isArray(product.imageUrl) && product.imageUrl[0]) ||
      product.thumbnail ||
      null;

    const img = normalizeImageUrl(rawImg);

    const productIdReal = product._id || product.id || productId;

    const cartItem = {
      id: `${productIdReal}-${color || "noColor"}-${storage || "noStorage"}`,
      productId: productIdReal,
      name: product.name,
      color,
      storage,
      price,
      originalPrice,
      discount:
        originalPrice > 0
          ? Math.round(((originalPrice - price) / originalPrice) * 100)
          : 0,
      img,
      qty: quantity,
    };

    console.log("[DetailProduct] Thêm vào giỏ:", cartItem);

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      cart = saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("[DetailProduct] Lỗi parse cart:", e);
      cart = [];
    }

    const idx = cart.findIndex(
      (item) =>
        item.productId === cartItem.productId &&
        item.color === cartItem.color &&
        item.storage === cartItem.storage
    );

    if (idx !== -1) {
      cart[idx].qty += cartItem.qty;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Đã thêm sản phẩm vào giỏ hàng!");

    if (goToCart) {
      navigate("/cart");
    }
  };

  // 👉 Sản phẩm liên quan (giữ nguyên)
  const relatedProducts = [
    {
      id: "305658",
      name: "iPhone 15 Pro Max",
      price: "33.990.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-natural-titanium-thumb-600x600.jpg",
    },
    {
      id: "289702",
      name: "iPhone 15 Pro",
      price: "27.990.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg",
    },
    {
      id: "251192",
      name: "iPhone 14 Pro Max",
      price: "25.490.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg",
    },
    {
      id: "223602",
      name: "iPhone 13 Pro Max",
      price: "21.990.000₫",
      img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg",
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

        <div className="product-detail">
          {/* GALLERY */}
          <div className="product-gallery">
            {currentImages.length > 0 ? (
              <>
                <div className="main-image">
                  <img
                    src={currentImages[mainImageIndex]}
                    alt={product.name}
                    id="mainProductImage"
                  />
                  {displayOriginalPrice && (
                    <span className="discount-badge">Giảm</span>
                  )}
                </div>

                {currentImages.length > 1 && (
                  <div className="thumbnail-grid">
                    {thumbnails.map((img, i) => (
                      <button
                        key={i}
                        className={`thumbnail ${
                          mainImageIndex === i ? "active" : ""
                        }`}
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
                <img
                  src="https://via.placeholder.com/600x600.png?text=Không+có+ảnh"
                  alt="Không có ảnh"
                />
              </div>
            )}
          </div>

          {/* INFO */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <div className="product-meta">
                <span className="rating">4.8 (128 đánh giá)</span>
                <span
                  className={`stock-badge ${
                    displayStock > 0 ? "" : "out-of-stock"
                  }`}
                >
                  {displayStock > 0 ? "Còn hàng" : "Hết hàng"}
                </span>
              </div>
            </div>

            <div className="price-box">
              <div className="price-row">
                <span className="current-price">{displayPrice}</span>
                {displayOriginalPrice && (
                  <span className="original-price">
                    {displayOriginalPrice}
                  </span>
                )}
              </div>
              <p className="price-note">Giá đã bao gồm VAT</p>
            </div>

            {/* MÀU SẮC */}
            {availableColors.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Chọn màu sắc:</h5>
                <div className="color-grid">
                  {availableColors.map((color) => (
                    <label
                      key={color}
                      className={`color-option ${
                        selectedColor === color ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="color"
                        checked={selectedColor === color}
                        onChange={() => setSelectedColor(color)}
                      />
                      <span
                        className="color-box"
                        style={{ backgroundColor: color }}
                      ></span>
                      <span className="color-name">{color}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* DUNG LƯỢNG */}
            {availableStorages.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Dung lượng:</h5>
                <div className="storage-grid">
                  {availableStorages.map((storage) => (
                    <label
                      key={storage}
                      className={`storage-option ${
                        selectedStorage === storage ? "active" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="storage"
                        checked={selectedStorage === storage}
                        onChange={() => setSelectedStorage(storage)}
                      />
                      <span className="storage-label">{storage}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* SỐ LƯỢNG */}
            <div className="selection-group">
              <h5 className="selection-title">Số lượng:</h5>
              <div className="quantity-control">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <input type="number" value={quantity} readOnly />
                <button
                  className="qty-btn"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(displayStock || 10, q + 1)
                    )
                  }
                  disabled={quantity >= Math.min(displayStock || 10, 10)}
                >
                  +
                </button>
              </div>
              {displayStock > 0 && displayStock < 10 && (
                <p className="stock-info">Còn {displayStock} sản phẩm</p>
              )}
            </div>

            {/* NÚT HÀNH ĐỘNG */}
            <div className="action-buttons">
              <button
                className="btn btn-primary"
                onClick={() => addToCart(true)}
              >
                Mua ngay
              </button>
              <button
                className="btn btn-outline"
                onClick={() => addToCart(false)}
              >
                Thêm vào giỏ
              </button>
            </div>

            <div className="quick-actions">
              <button className="quick-btn">Yêu thích</button>
              <button className="quick-btn">Chia sẻ</button>
            </div>
          </div>
        </div>

        {/* TABS */}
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
            <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
              <h2 className="title-product">Tính năng nổi bật</h2>
              <p>
                {product.description ||
                  "iPhone mang đến trải nghiệm đỉnh cao với chip A17 Pro, camera 48MP và khung titan bền bỉ."}
              </p>
            </div>

            <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
              <h2 className="title-product">Thông số kỹ thuật chi tiết</h2>
              <table className="specs-table">
                <tbody>
                  <tr>
                    <th>Chip xử lý</th>
                    <td>{product.specifications?.chip || "-"}</td>
                  </tr>
                  <tr>
                    <th>Màn hình</th>
                    <td>{product.specifications?.screen || "-"}</td>
                  </tr>
                  <tr>
                    <th>Camera sau</th>
                    <td>{product.specifications?.camera || "-"}</td>
                  </tr>
                  <tr>
                    <th>Camera trước</th>
                    <td>{product.specifications?.frontCamera || "-"}</td>
                  </tr>
                  <tr>
                    <th>Pin</th>
                    <td>{product.specifications?.battery || "-"}</td>
                  </tr>
                  <tr>
                    <th>Màu sắc</th>
                    <td>{availableColors.join(", ")}</td>
                  </tr>
                  <tr>
                    <th>Dung lượng</th>
                    <td>{availableStorages.join(", ")}</td>
                  </tr>
                  <tr>
                    <th>Hệ điều hành</th>
                    <td>{product.specifications?.os || "-"}</td>
                  </tr>
                  <tr>
                    <th>RAM</th>
                    <td>{product.specifications?.ram || "-"}</td>
                  </tr>
                  <tr>
                    <th>Bảo hành</th>
                    <td>{product.specifications?.warranty || "12 tháng"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SẢN PHẨM LIÊN QUAN */}
        <section className="related-products mt-4">
          <div className="section-header">
            <h2 className="title-product">Sản phẩm liên quan</h2>
          </div>
          <div className="row">
            {relatedProducts.map((p) => (
              <div key={p.id} className="col-6 col-md-3 mb-4">
                <div className="product-card">
                  <div
                    className="product-image-wrapper"
                    onClick={() => navigate(`/product-detail/${p.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <img src={p.img} alt={p.name} className="product-image" />
                  </div>
                  <div className="product-info">
                    <h5
                      className="product-name"
                      onClick={() => navigate(`/product-detail/${p.id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      {p.name}
                    </h5>
                    <div className="product-prices">
                      <span className="product-price">{p.price}</span>
                    </div>
                    <div className="product-buttons mt-2 d-flex gap-2">
                      <button className="btn btn-buy flex-grow-1 button-buy-now">
                        Mua Ngay
                      </button>
                      <button
                        className="btn btn-detail flex-grow-1 button-details"
                        onClick={() => navigate(`/product-detail/${p.id}`)}
                      >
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
