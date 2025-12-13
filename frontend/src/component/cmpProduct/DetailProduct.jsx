

/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/static-product-detail.css";

// ==================== COMPONENT ĐÁNH GIÁ RIÊNG ====================
const ReviewSection = ({
  productId,
  productName,
  onOpenReviewModal,
  normalizeImageUrl,
  refreshTrigger,
}) => {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ count: 0, avgRating: "0.0" });
  const [loading, setLoading] = useState(true);
  const API_BASE = "http://localhost:5000";

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${API_BASE}/api/danhgia/product/${productId}`
        );
        if (res.data.success) {
          setReviews(res.data.data || []);
          setStats({
            count: res.data.count || res.data.data.length,
            avgRating: res.data.avgRating || "0.0",
          });
        }
      } catch (err) {
        console.error("Lỗi tải đánh giá:", err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) fetchReviews();
  }, [productId, refreshTrigger]);

  const StarRating = ({ rating, size = "16px" }) => (
    <div className="d-flex align-items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <i
          key={i}
          className={`bi ${
            i <= rating ? "bi-star-fill text-warning" : "bi-star text-muted"
          }`}
          style={{ fontSize: size }}
        />
      ))}
    </div>
  );

  if (loading) {
    return (
      <section className="review-section mt-5 text-center py-5">
        <div
          className="spinner-border text-primary"
          style={{ width: "3rem", height: "3rem" }}
        >
          <span className="visually-hidden">Đang tải đánh giá...</span>
        </div>
      </section>
    );
  }

  if (reviews.length === 0) {
    return (
      <section className="review-section mt-5">
        <div className="review-header d-flex justify-content-between align-items-center mb-4">
          <h3>
            Đánh giá sản phẩm{" "}
            <span className="text-muted fw-normal">| {productName}</span>
          </h3>
          <button className=" btn-primary btn-sm" onClick={onOpenReviewModal}>
            Viết đánh giá
          </button>
        </div>
        <div className="text-center py-5 bg-light rounded">
          <i className="bi bi-chat-square-text display-1 text-muted mb-3"></i>
          <p className="text-muted mb-2 h5">
            Chưa có đánh giá nào cho sản phẩm này
          </p>
          <p className="text-muted">
            Hãy là người đầu tiên chia sẻ trải nghiệm của bạn!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="review-section mt-5">
      <div className="review-header d-flex justify-content-between align-items-center mb-4">
        <h3>
          Đánh giá sản phẩm{" "}
          <span className="text-muted fw-normal">| {productName}</span>
        </h3>
        <button className=" btn-primary btn-sm" onClick={onOpenReviewModal}>
          <i className="bi bi-pencil me-1"></i> Viết đánh giá
        </button>
      </div>

      <div className="row mb-5 g-4">
        <div className="col-lg-4 text-center">
          <div className="p-4 bg-light rounded shadow-sm">
            <h2 className="display-4 fw-bold text-primary mb-1">
              {stats.avgRating}
            </h2>
            <StarRating rating={parseFloat(stats.avgRating)} size="28px" />
            <p className="text-muted mt-2 mb-0">{stats.count} đánh giá</p>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="p-4 bg-light rounded shadow-sm">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews.filter((r) => r.rating === star).length;
              const percent =
                reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div
                  key={star}
                  className="d-flex align-items-center mb-2 gap-3"
                >
                  <div className="text-nowrap fw-medium">{star} sao</div>
                  <div
                    className="progress flex-grow-1"
                    style={{ height: "10px" }}
                  >
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                  <div
                    className="text-muted small fw-medium"
                    style={{ minWidth: "50px", textAlign: "right" }}
                  >
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="review-list">
        {reviews.map((review) => (
          <div key={review._id} className="border-bottom pb-4 mb-4">
            <div className="d-flex gap-3">
              <div className="flex-shrink-0">
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                  style={{ width: 48, height: 48, fontSize: "20px" }}
                >
                  {(review.user?.name?.[0] || "K").toUpperCase()}
                </div>
              </div>
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <strong className="d-block">
                      {review.user?.name || "Khách hàng"}
                    </strong>
                    <small className="text-muted">
                      {new Date(review.createdAt).toLocaleDateString("vi-VN")}
                    </small>
                  </div>
                  <StarRating rating={review.rating} size="18px" />
                </div>
                <p className="mb-0 text-dark">{review.comment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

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

  const [showReviewModal, setShowReviewModal] = useState(false);
  const [overallRating, setOverallRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewTrigger, setReviewTrigger] = useState(0);

  // NEW: Popup thành công khi đánh giá
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);
  const [reviewSuccessTimerId, setReviewSuccessTimerId] = useState(null);

  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const [lastCartItem, setLastCartItem] = useState(null);
  const [autoHideTimerId, setAutoHideTimerId] = useState(null);

  const API_BASE = "http://localhost:5000";

  // ==================== LẤY _id USER TỪ STORAGE ====================
  const getCurrentUserId = () => {
    try {
      const stored =
        localStorage.getItem("user") || sessionStorage.getItem("user");
      if (stored) {
        const user = JSON.parse(stored);
        if (user?._id) return user._id;
      }
    } catch (e) {
      console.error("Lỗi parse user từ storage:", e);
    }
    return null;
  };

  const normalizeImageUrl = (img) => {
    if (!img)
      return "https://via.placeholder.com/600x600.png?text=Không+có+ảnh";
    if (typeof img !== "string") return String(img);
    if (img.startsWith("http")) return img;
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

  // ==================== FETCH SẢN PHẨM ====================
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products/${productId}`);
        const data = res.data?.data || res.data;
        if (!data) return;

        setProduct(data);

        if (data.variants?.length > 0) {
          const first = data.variants[0];
          setSelectedColor(first.color || first.attributes?.color);
          setSelectedStorage(first.storage || first.attributes?.storage);
          setSelectedVariant(first);
        }

        setMainImageIndex(0);
        fetchRelatedProducts(data);
      } catch (err) {
        console.error("Lỗi fetch sản phẩm:", err);
      }
    };

    if (productId) fetchProduct();
  }, [productId]);

  // ==================== FETCH SẢN PHẨM LIÊN QUAN ====================
  const fetchRelatedProducts = async (prod) => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/products/${prod._id || prod.id || productId}/related`
      );

      const list = Array.isArray(res.data?.data) ? res.data.data : [];

      if (list.length === 0) {
        setRelatedProducts([]);
        return;
      }

      const normalized = list
        .filter((p) => (p._id || p.id) !== (prod?._id || prod?.id))
        .slice(0, 8)
        .map((p) => ({
          id: p._id || p.id,
          name: p.name || "Không tên",
          price: p.finalPrice || p.price || 0,
          img: (Array.isArray(p.images) && p.images[0]) || p.thumbnail || null,
        }));

      setRelatedProducts(normalized);
      setCarouselIndex(0);
    } catch (err) {
      console.error("Lỗi load sản phẩm liên quan:", err);
      setRelatedProducts([]);
    }
  };

  const availableColors = useMemo(() => {
    if (!product?.variants) return [];
    return [
      ...new Set(
        product.variants
          .map((v) => v.color || v.attributes?.color)
          .filter(Boolean)
      ),
    ];
  }, [product]);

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

  useEffect(() => setMainImageIndex(0), [selectedVariant]);

  const unitPrice = useMemo(() => {
    if (selectedVariant)
      return parsePriceToNumber(
        selectedVariant.finalPrice || selectedVariant.price
      );
    return parsePriceToNumber(product?.price || product?.basePrice || 0);
  }, [selectedVariant, product]);

  const unitOriginalPrice = selectedVariant?.originalPrice
    ? parsePriceToNumber(selectedVariant.originalPrice)
    : product?.originalPrice
    ? parsePriceToNumber(product.originalPrice)
    : null;

  const currentImages = useMemo(() => {
    let imgs = [];
    if (selectedVariant?.images?.length > 0) imgs = selectedVariant.images;
    else if (product?.images?.length > 0) imgs = product.images;
    else if (product?.thumbnail) imgs = [product.thumbnail];
    return imgs.map(normalizeImageUrl);
  }, [selectedVariant, product]);

  const thumbnails = currentImages.slice(0, 6);

  const addToCart = (goToCart = false) => {
    if (!product) return alert("Sản phẩm chưa sẵn sàng.");
    if (product.variants?.length > 0 && !selectedVariant) {
      return alert("Vui lòng chọn màu và dung lượng!");
    }

    const color =
      selectedColor ||
      selectedVariant?.color ||
      selectedVariant?.attributes?.color ||
      null;
    const storage =
      selectedStorage ||
      selectedVariant?.storage ||
      selectedVariant?.attributes?.storage ||
      null;
    const price = unitPrice;
    const originalPrice = unitOriginalPrice || price;

    const rawImg =
      selectedVariant?.images?.[0] ||
      product?.images?.[0] ||
      product?.thumbnail ||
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
        originalPrice > price
          ? Math.round(((originalPrice - price) / originalPrice) * 100)
          : 0,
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
      (item) =>
        item.productId === cartItem.productId &&
        item.color === cartItem.color &&
        item.storage === cartItem.storage
    );

    if (idx !== -1) cart[idx].qty += cartItem.qty;
    else cart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    setLastCartItem(cartItem);
    setShowAddSuccess(true);
    if (autoHideTimerId) clearTimeout(autoHideTimerId);
    const id = setTimeout(() => setShowAddSuccess(false), 3500);
    setAutoHideTimerId(id);

    if (goToCart) setTimeout(() => navigate("/cart"), 900);
  };

  // ==================== GỬI ĐÁNH GIÁ – POPUP THÀNH CÔNG ====================
  const submitReview = async () => {
    if (!reviewText.trim() || reviewText.trim().length < 15) {
      alert("Vui lòng viết đánh giá ít nhất 15 ký tự!");
      return;
    }

    const userId = getCurrentUserId();
    if (!userId) {
      alert("Bạn cần đăng nhập để đánh giá sản phẩm!");
      navigate("/dang-nhap");
      return;
    }

    setSubmittingReview(true);
    try {
      const response = await axios.post(
        `${API_BASE}/api/danhgia`,
        {
          productId: product._id || product.id || productId,
          userId: userId,
          rating: overallRating,
          comment: reviewText.trim(),
          images: [],
        },
        { headers: { "Content-Type": "application/json" } }
      );

      // Đóng modal + reset form
      setShowReviewModal(false);
      setOverallRating(5);
      setReviewText("");

      // HIỆN POPUP THÀNH CÔNG
      setShowReviewSuccess(true);
      if (reviewSuccessTimerId) clearTimeout(reviewSuccessTimerId);
      const timer = setTimeout(() => setShowReviewSuccess(false), 4000);
      setReviewSuccessTimerId(timer);

      // Refresh danh sách đánh giá
      setReviewTrigger((prev) => prev + 1);
    } catch (err) {
      console.error("Lỗi gửi đánh giá:", err.response?.data || err);
      const msg =
        err.response?.data?.message ||
        "Gửi đánh giá thất bại, vui lòng thử lại!";
      alert(msg);
    } finally {
      setSubmittingReview(false);
    }
  };

  const renderStars = (value, onChange) => (
    <div className="star-row d-flex justify-content-center gap-3 my-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          className="border-0 bg-transparent"
          onClick={() => onChange(i)}
        >
          <i
            className={`bi ${
              i <= value ? "bi-star-fill text-warning fs-2" : "bi-star fs-2"
            }`}
          />
        </button>
      ))}
    </div>
  );

  const canMoveLeft = carouselIndex > 0;
  const canMoveRight = carouselIndex < Math.max(0, relatedProducts.length - 4);
  const moveLeft = () => setCarouselIndex((i) => Math.max(0, i - 1));
  const moveRight = () =>
    setCarouselIndex((i) =>
      Math.min(Math.max(0, relatedProducts.length - 4), i + 1)
    );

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

        {/* Chi tiết sản phẩm */}
        <div className="product-detail">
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
                  <span className="original-price">{displayOriginalPrice}</span>
                )}
              </div>
              <p className="price-note">Giá đã bao gồm VAT</p>
            </div>

            {availableColors.length > 0 && (
              <div className="selection-group">
                <h5 className="selection-title">Chọn màu sắc:</h5>
                <div className="color-grid">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`color-pill ${
                        selectedColor === color ? "active" : ""
                      }`}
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
                      key={storage}
                      type="button"
                      className={`storage-option ${
                        selectedStorage === storage ? "active" : ""
                      }`}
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
                <button
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <i className="bi bi-dash-lg" />
                </button>
                <div className="qty-display">
                  <input type="number" value={quantity} readOnly />
                </div>
                <button
                  className="qty-btn"
                  onClick={() =>
                    setQuantity((q) => Math.min(displayStock || 10, q + 1))
                  }
                  disabled={quantity >= Math.min(displayStock || 10, 10)}
                >
                  <i className="bi bi-plus-lg" />
                </button>
              </div>
              {displayStock > 0 && displayStock < 10 && (
                <p className="stock-info">Còn {displayStock} sản phẩm</p>
              )}
            </div>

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

        {/* Tab thông tin & thông số */}
        <div className="product-tabs mt-4">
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
                  product.shortDescription ||
                  "Không có mô tả"}
              </p>
            </div>
            <div className={`tab-panel ${activeTab === 1 ? "active" : ""}`}>
              <h2 className="title-product">Thông số kỹ thuật chi tiết</h2>
              <table className="specs-table">
                <tbody>
                  <tr>
                    <th>Chip xử lý</th>
                    <td>{product.specifications?.chipset || "-"}</td>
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
                    <td>{availableColors.join(", ") || "-"}</td>
                  </tr>
                  <tr>
                    <th>Dung lượng</th>
                    <td>{availableStorages.join(", ") || "-"}</td>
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

        {/* PHẦN ĐÁNH GIÁ */}
        <ReviewSection
          productId={productId}
          productName={product.name}
          onOpenReviewModal={() => setShowReviewModal(true)}
          normalizeImageUrl={normalizeImageUrl}
          refreshTrigger={reviewTrigger}
        />

        <section className="related-products mt-5">
          <div className="section-header">
            <h2 className="title-product">Sản phẩm liên quan</h2>
          </div>

          {relatedProducts.length > 0 ? (
            <div className="related-carousel-wrapper">
              {/* NÚT TRÁI */}
              <button
                className={`carousel-btn left ${
                  !canMoveLeft ? "disabled" : ""
                }`}
                onClick={moveLeft}
                disabled={!canMoveLeft}
              >
                <i className="bi bi-chevron-left" />
              </button>

              {/* DANH SẢN PHẨM */}
              <div className="related-carousel">
                {relatedProducts
                  .slice(carouselIndex, carouselIndex + 4)
                  .map((p) => (
                    <div
                      key={p.id}
                      className="related-item"
                      style={{ padding: 8 }}
                    >
                      <div className="product-card">
                        <div
                          className="product-image-wrapper"
                          onClick={() => {
                            navigate(`/product-detail/${p.id}`);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          style={{ cursor: "pointer" }}
                        >
                          <img
                            src={normalizeImageUrl(p.img)}
                            alt={p.name}
                            className="product-image"
                          />
                        </div>

                        <div className="product-info">
                          <h5
                            className="product-name"
                            onClick={() => {
                              navigate(`/product-detail/${p.id}`);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            style={{ cursor: "pointer" }}
                          >
                            {p.name}
                          </h5>

                          <div className="product-prices">
                            <span className="product-price">
                              {typeof p.price === "number"
                                ? formatVND(p.price)
                                : p.price}
                            </span>
                          </div>

                          <div className="product-buttons mt-2 d-flex gap-2">
                            <button
                              className="btn btn-buy flex-grow-1 button-buy-now"
                              onClick={() => {
                                navigate(`/product-detail/${p.id}`);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                            >
                              Mua Ngay
                            </button>

                            <button
                              className="btn btn-detail flex-grow-1 button-details"
                              onClick={() => {
                                navigate(`/product-detail/${p.id}`);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                            >
                              Chi Tiết
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              {/* NÚT PHẢI */}
              <button
                className={`carousel-btn right ${
                  !canMoveRight ? "disabled" : ""
                }`}
                onClick={moveRight}
                disabled={!canMoveRight}
              >
                <i className="bi bi-chevron-right" />
              </button>
            </div>
          ) : (
            <p className="text-muted">
              Không có sản phẩm liên quan để hiển thị.
            </p>
          )}
        </section>
      </div>

      {/* MODAL VIẾT ĐÁNH GIÁ */}
      {showReviewModal && (
        <div
          className="review-modal-backdrop"
          onClick={() => setShowReviewModal(false)}
        >
          <div className="review-modal" onClick={(e) => e.stopPropagation()}>
            <div className="review-modal-header">
              <h4>Đánh giá &amp; nhận xét</h4>
              <button
                type="button"
                className="btn-close-modal"
                onClick={() => setShowReviewModal(false)}
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>

            <div className="review-modal-body">
              <h5 className="review-product-name">
                {product.name} | Chính hãng
              </h5>

              <div className="review-block">
                <p className="review-block-title">Đánh giá chung</p>
                {renderStars(overallRating, setOverallRating)}
                <div className="review-rating-labels">
                  <span>Rất tệ</span>
                  <span>Tệ</span>
                  <span>Bình thường</span>
                  <span>Tốt</span>
                  <span>Tuyệt vời</span>
                </div>
              </div>

              <div className="review-textarea-block">
                <textarea
                  rows={5}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Xin mời chia sẻ cảm nhận của bạn (tối thiểu 15 ký tự)"
                />
              </div>
            </div>

            <div className="review-modal-footer">
              <button
                className="btn-review-primary w-100"
                onClick={submitReview}
                disabled={submittingReview}
              >
                {submittingReview ? "Đang gửi..." : "GỬI ĐÁNH GIÁ"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP ĐÁNH GIÁ THÀNH CÔNG */}
      {showReviewSuccess && (
        <div
          className="add-success-toast-wrap"
          style={{ zIndex: 9999 }}
          aria-live="polite"
        >
          <div
            className="add-success-toast animate-pop-in"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              maxWidth: "420px",
            }}
          >
            <div
              className="thumb"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              <i
                className="bi bi-check-circle-fill"
                style={{ fontSize: "40px" }}
              ></i>
            </div>
            <div className="toast-body">
              <div
                className="toast-title"
                style={{ color: "white", fontWeight: "bold" }}
              >
                Gửi đánh giá thành công!
              </div>
              <div
                className="toast-product-name"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                Cảm ơn bạn đã chia sẻ trải nghiệm
              </div>
              <div
                className="toast-meta"
                style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}
              >
                <span>Đánh giá {overallRating} sao</span>
                <span
                  className="dot"
                  style={{ background: "rgba(255,255,255,0.5)" }}
                ></span>
                <span>Đã được ghi nhận</span>
              </div>
            </div>
            <div className="toast-actions">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setShowReviewSuccess(false);
                  if (reviewSuccessTimerId) clearTimeout(reviewSuccessTimerId);
                }}
                style={{ borderColor: "rgba(255,255,255,0.5)", color: "white" }}
                title="Đóng"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast thêm vào giỏ hàng */}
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
                <span>
                  {lastCartItem.color ? lastCartItem.color + " · " : ""}
                  {lastCartItem.storage || ""}
                </span>
                <span className="dot" />
                <span>
                  {lastCartItem.qty} x {formatVND(lastCartItem.price)}
                </span>
              </div>
            </div>
            <div className="toast-actions">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setShowAddSuccess(false)}
                title="Đóng"
              >
                <i className="bi bi-x-lg" />
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setShowAddSuccess(false);
                  navigate("/cart");
                }}
              >
                Xem giỏ hàng
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
