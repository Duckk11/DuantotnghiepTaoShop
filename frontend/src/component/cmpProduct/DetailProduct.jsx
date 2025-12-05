/* eslint-disable no-unused-vars */
// DetailProduct.jsx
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
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // review
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [overallRating, setOverallRating] = useState(5);
  const [perfRating, setPerfRating] = useState(5);
  const [batteryRating, setBatteryRating] = useState(5);
  const [cameraRating, setCameraRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewFilter, setReviewFilter] = useState("all");

  // add-to-cart toast
  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const [lastCartItem, setLastCartItem] = useState(null);
  const [autoHideTimerId, setAutoHideTimerId] = useState(null);

  const API_BASE = "http://localhost:5000";

  const normalizeImageUrl = (img) => {
    if (!img) return "https://via.placeholder.com/600x600.png?text=Không+có+ảnh";
    if (typeof img !== "string") return String(img);
    if (img.startsWith("http://") || img.startsWith("https://")) return img;
    return `${API_BASE}/${img.replace(/^\/+/, "")}`;
  };

  const parsePriceToNumber = (priceString) => {
    if (!priceString) return 0;
    if (typeof priceString === "number") return priceString;
    return parseInt(String(priceString).replace(/[đ₫.,\s]/g, ""), 10) || 0;
  };

  const formatVND = (price) => {
    if (typeof price !== "number" || isNaN(price) || price < 0) return "0đ";
    return Math.floor(price).toLocaleString("vi-VN") + "đ";
  };

  // --- IMPORTANT: fetchRelatedProducts defined before useEffect so it's callable
  const fetchRelatedProducts = async (prod) => {
    const tries = [];
    tries.push(`${API_BASE}/api/products/related/${productId}`);
    tries.push(`${API_BASE}/api/products/${productId}/related`);
    if (prod?.category) tries.push(`${API_BASE}/api/products?category=${encodeURIComponent(prod.category)}&limit=8`);
    if (prod?.brand) tries.push(`${API_BASE}/api/products?brand=${encodeURIComponent(prod.brand)}&limit=8`);
    tries.push(`${API_BASE}/api/products?limit=8`);

    for (const url of tries) {
      try {
        const r = await axios.get(url);
        const list = Array.isArray(r.data?.data) ? r.data.data : Array.isArray(r.data) ? r.data : null;
        if (Array.isArray(list) && list.length > 0) {
          const normalized = list
            .filter((p) => (p._id || p.id) !== (prod?._id || prod?.id))
            .slice(0, 8)
            .map((p) => ({
              id: p._id || p.id,
              name: p.name || p.title || "Không tên",
              price: p.price || p.basePrice || p.finalPrice || "",
              img:
                (Array.isArray(p.images) && p.images[0]) ||
                (Array.isArray(p.imageUrl) && p.imageUrl[0]) ||
                p.thumbnail ||
                null,
            }));
          setRelatedProducts(normalized);
          setCarouselIndex(0);
          return;
        }
      } catch (e) {
        // try next endpoint silently
      }
    }

    setRelatedProducts([]);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products/${productId}`);
        const data = Array.isArray(res.data?.data) ? res.data.data[0] : res.data?.data || res.data;
        setProduct(data || null);

        if (data?.variants && data.variants.length > 0) {
          const first = data.variants[0];
          const color = first.color || first.attributes?.color || null;
          const storage = first.storage || first.attributes?.storage || null;
          setSelectedColor(color);
          setSelectedStorage(storage);
          setSelectedVariant(first);
        } else {
          const specs = data?.specifications || {};
          if (Array.isArray(specs?.Colors) && specs.Colors.length > 0) setSelectedColor(specs.Colors[0]);
          if (Array.isArray(specs?.Storages) && specs.Storages.length > 0) setSelectedStorage(specs.Storages[0]);
          setSelectedVariant(null);
        }

        await fetchRelatedProducts(data);
      } catch (err) {
        console.error("Lỗi API fetch product:", err);
      }
    };

    if (productId) fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  // availableColors: prefer specs array from API (admin) else fallback to variants
  const availableColors = useMemo(() => {
    const specsColors = product?.specifications?.Colors;
    if (Array.isArray(specsColors) && specsColors.length > 0) return specsColors;
    return [...new Set((product?.variants || []).map((v) => v.color || v.attributes?.color).filter(Boolean))];
  }, [product]);

  const availableStorages = useMemo(() => {
    const specsStorages = product?.specifications?.Storages;
    if (Array.isArray(specsStorages) && specsStorages.length > 0) return specsStorages;
    if (!product?.variants || !selectedColor) return [];
    return [
      ...new Set(
        product.variants
          .filter((v) => String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim())
          .map((v) => v.storage || v.attributes?.storage)
          .filter(Boolean)
      ),
    ];
  }, [product, selectedColor]);

  useEffect(() => {
    if (!product?.variants || !selectedColor) return;

    const variantsOfColor = product.variants.filter(
      (v) => String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim()
    );
    if (variantsOfColor.length === 0) return;

    const firstStorage = variantsOfColor[0].storage || variantsOfColor[0].attributes?.storage;

    const isCurrentValid = variantsOfColor.some(
      (v) => String(v.storage || v.attributes?.storage || "").trim() === String(selectedStorage || "").trim()
    );

    if (!isCurrentValid) setSelectedStorage(firstStorage || null);
  }, [selectedColor, product, selectedStorage]);

  useEffect(() => {
    if (!product?.variants || !selectedColor || !selectedStorage) {
      setSelectedVariant(null);
      return;
    }

    const variant = product.variants.find(
      (v) =>
        String(v.color || v.attributes?.color || "").trim() === String(selectedColor).trim() &&
        String(v.storage || v.attributes?.storage || "").trim() === String(selectedStorage).trim()
    );
    setSelectedVariant(variant || null);
  }, [selectedColor, selectedStorage, product]);

  useEffect(() => setMainImageIndex(0), [selectedVariant]);

  useEffect(() => {
    if (selectedVariant?.stock > 0 && quantity > selectedVariant.stock) {
      setQuantity(Math.min(selectedVariant.stock, 10));
    }
  }, [selectedVariant, quantity]);

  useEffect(() => {
    return () => {
      if (autoHideTimerId) clearTimeout(autoHideTimerId);
    };
  }, [autoHideTimerId]);

  const unitPrice = useMemo(() => {
    if (selectedVariant) return parsePriceToNumber(selectedVariant.finalPrice || selectedVariant.price);
    if (product?.basePrice) return parsePriceToNumber(product.basePrice);
    return parsePriceToNumber(product?.price || 0);
  }, [selectedVariant, product]);

  const unitOriginalPrice = selectedVariant?.originalPrice
    ? parsePriceToNumber(selectedVariant.originalPrice)
    : product?.originalPrice
    ? parsePriceToNumber(product.originalPrice)
    : null;

  const currentImages = useMemo(() => {
    let imgs = [];
    if (selectedVariant?.images && Array.isArray(selectedVariant.images) && selectedVariant.images.length > 0) {
      imgs = selectedVariant.images;
    } else if (product?.images && Array.isArray(product.images) && product.images.length > 0) {
      imgs = product.images;
    } else if (product?.imageUrl && Array.isArray(product.imageUrl) && product.imageUrl.length > 0) {
      imgs = product.imageUrl;
    } else if (product?.thumbnail) {
      imgs = [product.thumbnail];
    }
    return imgs.map((img) => normalizeImageUrl(img));
  }, [selectedVariant, product]);

  const thumbnails = currentImages.slice(0, 6);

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

  const addToCart = (goToCart = false) => {
    if (!product) {
      alert("Sản phẩm chưa sẵn sàng.");
      return;
    }
    if (product.variants && product.variants.length > 0 && !selectedVariant) {
      alert("Vui lòng chọn màu và dung lượng trước khi thêm giỏ hàng.");
      return;
    }

    const color = selectedColor || selectedVariant?.color || selectedVariant?.attributes?.color || null;
    const storage = selectedStorage || selectedVariant?.storage || selectedVariant?.attributes?.storage || null;
    const price = unitPrice;
    const originalPrice = unitOriginalPrice || price;

    const rawImg =
      (selectedVariant && Array.isArray(selectedVariant.images) && selectedVariant.images[0]) ||
      (Array.isArray(product.images) && product.images[0]) ||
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
      discount: originalPrice > 0 ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0,
      img,
      qty: quantity,
    };

    let cart = [];
    try {
      const saved = localStorage.getItem("cart");
      cart = saved ? JSON.parse(saved) : [];
    } catch (e) {
      cart = [];
    }

    const idx = cart.findIndex(
      (item) => item.productId === cartItem.productId && item.color === cartItem.color && item.storage === cartItem.storage
    );

    if (idx !== -1) {
      cart[idx].qty += cartItem.qty;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    setLastCartItem(cartItem);
    setShowAddSuccess(true);
    if (autoHideTimerId) clearTimeout(autoHideTimerId);
    const id = setTimeout(() => {
      setShowAddSuccess(false);
    }, 3500);
    setAutoHideTimerId(id);

    if (goToCart) {
      setTimeout(() => navigate("/cart"), 900);
    }
  };

  const renderStars = (value, onChange) => (
    <div className="star-row">
      {[1, 2, 3, 4, 5].map((i) => (
        <button key={i} type="button" className={`star-btn ${i <= value ? "active" : ""}`} onClick={() => onChange(i)}>
          <i className={i <= value ? "bi bi-star-fill" : "bi bi-star"} />
        </button>
      ))}
    </div>
  );

  const handleSubmitReview = () => {
    if (!reviewText || reviewText.trim().length < 15) {
      alert("Vui lòng nhập cảm nhận (tối thiểu 15 kí tự).");
      return;
    }
    const fakePayload = {
      productId: product._id || product.id || productId,
      overallRating,
      perfRating,
      batteryRating,
      cameraRating,
      reviewText,
    };
    console.log("Gửi đánh giá:", fakePayload);
    alert("Cảm ơn bạn đã đánh giá sản phẩm!");
    setShowReviewModal(false);
    setReviewText("");
  };

  // carousel navigation
  const canMoveLeft = carouselIndex > 0;
  const canMoveRight = carouselIndex < Math.max(0, relatedProducts.length - 4);
  const moveLeft = () => setCarouselIndex((i) => Math.max(0, i - 1));
  const moveRight = () => setCarouselIndex((i) => Math.min(Math.max(0, relatedProducts.length - 4), i + 1));

  const specs = product.specifications || {};

  return (
    <main className="main-content">
      <div className="container">
        <nav className="breadcrumb">
          <a href="/" className="breadcrumb-link">Trang chủ</a>
          <span className="breadcrumb-separator">/</span>
          <a href="/#iphone" className="breadcrumb-link">iPhone</a>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        <div className="product-detail">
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
                      <button key={i} className={`thumbnail ${mainImageIndex === i ? "active" : ""}`} onClick={() => setMainImageIndex(i)}>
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

            {availableColors.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Chọn màu sắc:</h5>
                <div className="color-grid">
                  {availableColors.map((color) => (
                    <button
                      type="button"
                      key={color}
                      className={`color-pill ${selectedColor === color ? "active" : ""}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {availableStorages.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Dung lượng:</h5>
                <div className="storage-grid">
                  {availableStorages.map((storage) => (
                    <button
                      type="button"
                      key={storage}
                      className={`storage-option ${selectedStorage === storage ? "active" : ""}`}
                      onClick={() => setSelectedStorage(storage)}
                    >
                      <span className="storage-label">{storage}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="selection-group">
              <h5 className="selection-title">Số lượng:</h5>
              <div className="quantity-control fancy">
                <button className="qty-btn" onClick={() => setQuantity((q) => Math.max(1, q - 1))} disabled={quantity <= 1}>
                  <i className="bi bi-dash-lg" />
                </button>
                <div className="qty-display">
                  <input type="number" value={quantity} readOnly />
                </div>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.min(displayStock || 10, q + 1))}
                  disabled={quantity >= Math.min(displayStock || 10, 10)}
                >
                  <i className="bi bi-plus-lg" />
                </button>
              </div>
              {displayStock > 0 && displayStock < 10 && <p className="stock-info">Còn {displayStock} sản phẩm</p>}
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary" onClick={() => addToCart(true)}>Mua ngay</button>
              <button className="btn btn-outline" onClick={() => addToCart(false)}>Thêm vào giỏ</button>
            </div>

            <div className="quick-actions">
              <button className="quick-btn">Yêu thích</button>
              <button className="quick-btn">Chia sẻ</button>
            </div>
          </div>
        </div>

        <div className="product-tabs">
          <div className="tabs-header">
            <button className={`tab-btn ${activeTab === 0 ? "active" : ""}`} onClick={() => setActiveTab(0)}>Thông tin sản phẩm</button>
            <button className={`tab-btn ${activeTab === 1 ? "active" : ""}`} onClick={() => setActiveTab(1)}>Thông số kỹ thuật</button>
          </div>

          <div className="tabs-content">
            <div className={`tab-panel ${activeTab === 0 ? "active" : ""}`}>
              <h2 className="title-product">Tính năng nổi bật</h2>
              <p>{product.description || product.shortDescription || "Không có mô tả"}</p>

              <section className="review-section mt-4">
                <div className="review-header">
                  <h3>Đánh giá {product.name} <span className="review-sub">| Chính hãng</span></h3>
                </div>

                <div className="review-filters">
                  <button className={`review-filter ${reviewFilter === "all" ? "active" : ""}`} onClick={() => setReviewFilter("all")}>Tất cả</button>
                  <button className="review-filter" onClick={() => setReviewFilter("image")}>Có hình ảnh</button>
                  <button className="review-filter" onClick={() => setReviewFilter("bought")}>Đã mua hàng</button>
                </div>

                <div className="review-empty">
                  <div className="review-empty-icon"><i className="bi bi-emoji-smile" /></div>
                  <p className="mb-1">Hiện chưa có đánh giá nào.</p>
                  <p className="mb-3">Bạn sẽ là người đầu tiên đánh giá sản phẩm này chứ?</p>
                  <button className="btn-review-primary" onClick={() => setShowReviewModal(true)}>Đánh giá ngay</button>
                </div>
              </section>
            </div>

            <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
              <h2 className="title-product">Thông số kỹ thuật chi tiết</h2>
              <table className="specs-table">
                <tbody>
                  <tr><th>Chip xử lý</th><td>{specs?.chipset || specs?.chip || "-"}</td></tr>
                  <tr><th>Màn hình</th><td>{specs?.screen || "-"}</td></tr>
                  <tr><th>Camera sau</th><td>{specs?.camera || "-"}</td></tr>
                  <tr><th>Camera trước</th><td>{specs?.frontCamera || specs?.front_camera || "-"}</td></tr>
                  <tr><th>Pin</th><td>{specs?.battery || "-"}</td></tr>
                  <tr><th>Màu sắc</th><td>{Array.isArray(specs?.Colors) ? specs.Colors.join(", ") : (availableColors.join(", ") || "-")}</td></tr>
                  <tr><th>Dung lượng</th><td>{Array.isArray(specs?.Storages) ? specs.Storages.join(", ") : (availableStorages.join(", ") || "-")}</td></tr>
                  <tr><th>Hệ điều hành</th><td>{specs?.os || "-"}</td></tr>
                  <tr><th>RAM</th><td>{specs?.ram || "-"}</td></tr>
                  <tr><th>Bảo hành</th><td>{specs?.warranty || specs?.warrantyPeriod || "12 tháng"}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <section className="related-products mt-4">
          <div className="section-header"><h2 className="title-product">Sản phẩm liên quan</h2></div>

          {relatedProducts && relatedProducts.length > 0 ? (
            <div className="related-carousel-wrapper">
              <button className={`carousel-btn left ${!canMoveLeft ? "disabled" : ""}`} onClick={moveLeft} disabled={!canMoveLeft}><i className="bi bi-chevron-left" /></button>

              <div className="related-carousel">
                {relatedProducts.slice(carouselIndex, carouselIndex + 4).map((p) => (
                  <div key={p.id} className="related-item" style={{ padding: 8 }}>
                    <div className="product-card">
                      <div
                        className="product-image-wrapper"
                        onClick={() => { navigate(`/product-detail/${p.id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                        style={{ cursor: "pointer" }}
                      >
                        <img src={normalizeImageUrl(p.img)} alt={p.name} className="product-image" />
                      </div>

                      <div className="product-info">
                        <h5 className="product-name" onClick={() => { navigate(`/product-detail/${p.id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }} style={{ cursor: "pointer" }}>{p.name}</h5>
                        <div className="product-prices"><span className="product-price">{typeof p.price === "number" ? formatVND(p.price) : p.price}</span></div>

                        <div className="product-buttons mt-2 d-flex gap-2">
                          <button className="btn btn-buy flex-grow-1 button-buy-now" onClick={() => { navigate(`/product-detail/${p.id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Mua Ngay</button>
                          <button className="btn btn-detail flex-grow-1 button-details" onClick={() => { navigate(`/product-detail/${p.id}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Chi Tiết</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className={`carousel-btn right ${!canMoveRight ? "disabled" : ""}`} onClick={moveRight} disabled={!canMoveRight}><i className="bi bi-chevron-right" /></button>
            </div>
          ) : (
            <p className="text-muted">Không có sản phẩm liên quan để hiển thị.</p>
          )}
        </section>
      </div>

      {/* Review modal */}
      {showReviewModal && (
        <div className="review-modal-backdrop">
          <div className="review-modal">
            <div className="review-modal-header">
              <h4>Đánh giá &amp; nhận xét</h4>
              <button type="button" className="btn-close-modal" onClick={() => setShowReviewModal(false)}><i className="bi bi-x-lg" /></button>
            </div>

            <div className="review-modal-body">
              <h5 className="review-product-name">{product.name} | Chính hãng</h5>

              <div className="review-block">
                <p className="review-block-title">Đánh giá chung</p>
                {renderStars(overallRating, setOverallRating)}
                <div className="review-rating-labels">
                  <span>Rất tệ</span><span>Tệ</span><span>Bình thường</span><span>Tốt</span><span>Tuyệt vời</span>
                </div>
              </div>

              <div className="review-block">
                <p className="review-block-title">Theo trải nghiệm</p>
                <div className="review-experience-row"><span>Hiệu năng</span>{renderStars(perfRating, setPerfRating)}<span className="review-exp-text">Siêu mạnh mẽ</span></div>
                <div className="review-experience-row"><span>Thời lượng pin</span>{renderStars(batteryRating, setBatteryRating)}<span className="review-exp-text">Cực khủng</span></div>
                <div className="review-experience-row"><span>Chất lượng camera</span>{renderStars(cameraRating, setCameraRating)}<span className="review-exp-text">Chụp đẹp, chuyên nghiệp</span></div>
              </div>

              <div className="review-textarea-block">
                <textarea rows={4} value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Xin mời chia sẻ một số cảm nhận về sản phẩm (nhập tối thiểu 15 kí tự)" />
              </div>
            </div>

            <div className="review-modal-footer">
              <button className="btn-review-primary w-100" onClick={() => { if (!reviewText || reviewText.trim().length < 15) { alert('Nhập tối thiểu 15 ký tự'); return; } handleSubmitReview(); }}>GỬI ĐÁNH GIÁ</button>
            </div>
          </div>
        </div>
      )}

      {/* Add-to-cart toast */}
      {showAddSuccess && lastCartItem && (
        <div className="add-success-toast-wrap" aria-live="polite">
          <div className="add-success-toast animate-pop-in">
            <div className="thumb">
              <img src={lastCartItem.img} alt={lastCartItem.name} />
            </div>
            <div className="toast-body">
              <div className="toast-title">Đã thêm vào giỏ hàng</div>
              <div className="toast-product-name">{lastCartItem.name}</div>
              <div className="toast-meta">
                <span>{lastCartItem.color ? lastCartItem.color + " · " : ""}{lastCartItem.storage || ""}</span>
                <span className="dot" />
                <span>{lastCartItem.qty} x {formatVND(lastCartItem.price)}</span>
              </div>
            </div>
            <div className="toast-actions">
              <button className="btn btn-outline btn-sm" onClick={() => setShowAddSuccess(false)} title="Đóng"><i className="bi bi-x-lg" /></button>
              <button className="btn btn-primary btn-sm" onClick={() => { setShowAddSuccess(false); navigate("/cart"); }}>Xem giỏ hàng</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
