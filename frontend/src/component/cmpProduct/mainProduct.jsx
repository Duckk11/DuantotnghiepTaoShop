// src/component/pages/Product.jsx (hoặc đường dẫn Product của bạn)
import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import "../../assets/css/static-products.css"; // CSS riêng cho trang này

const API_BASE = "http://localhost:5000";

export default function Product() {
  const location = useLocation();
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const categoryFromQuery = queryParams.get("category");
  const searchFromQuery = queryParams.get("search") || "";


  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromQuery || categoryId || "all"
  );
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("featured");
  const [searchKeyword, setSearchKeyword] = useState(searchFromQuery);


  const INITIAL_COUNT = 16;
  const LOAD_MORE_STEP = 16;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  // ====== HELPER CHUNG ======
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

  // Tính giá hiển thị + % giảm
  const getDisplayPrices = (p) => {
    const firstVariant =
      Array.isArray(p.variants) && p.variants.length > 0
        ? p.variants[0]
        : null;

    const rawFinal =
      firstVariant?.finalPrice ||
      firstVariant?.price ||
      p.finalPrice ||
      p.price ||
      p.basePrice;

    const rawOriginal =
      firstVariant?.originalPrice ||
      p.originalPrice ||
      p.basePrice ||
      null;

    const price = parsePriceToNumber(rawFinal);
    let original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

    // Nếu có field discountPercent từ API thì ưu tiên
    const discountPercentFromField = p.discountPercent || p.discount || 0;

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

  const getProductCategoryId = (p) =>
    p.category?._id || p.categoryId?._id || p.category || p.categoryId;

  const getCategoryName = (p) => {
    const id = getProductCategoryId(p);
    const cat = categories.find((c) => c._id === id);
    return cat?.categoryName || cat?.category_name || "Khác";
  };

  // ====== CALL API ======
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        if (res.data.success) setCategories(res.data.data);
      } catch (err) {
        console.error("Lỗi khi lấy category:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/products");
        if (res.data.success) {
          setAllProducts(res.data.data);
          setFilteredProducts(res.data.data);
        }
      } catch (err) {
        console.error("Lỗi khi lấy sản phẩm:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Cập nhật category từ query string
  useEffect(() => {
  const queryParams = new URLSearchParams(location.search);
  const categoryFromQuery = queryParams.get("category");
  const searchQuery = queryParams.get("search") || "";

  if (categoryFromQuery) setSelectedCategory(categoryFromQuery);
  setSearchKeyword(searchQuery);
}, [location.search]);


  // Filter + sort
  useEffect(() => {
  if (!allProducts || allProducts.length === 0) return;

  let filtered = [...allProducts];

  // 1️⃣ FILTER THEO CATEGORY
  if (selectedCategory !== "all") {
    filtered = filtered.filter(
      (p) => getProductCategoryId(p) === selectedCategory
    );
  }

  // 2️⃣ FILTER THEO SEARCH
  if (searchKeyword.trim()) {
    const keyword = searchKeyword.toLowerCase();
    filtered = filtered.filter((p) =>
      p.name?.toLowerCase().includes(keyword)
    );
  }

  // 3️⃣ SORT
  if (sortType === "asc")
    filtered.sort(
      (a, b) => getDisplayPrices(a).price - getDisplayPrices(b).price
    );
  else if (sortType === "desc")
    filtered.sort(
      (a, b) => getDisplayPrices(b).price - getDisplayPrices(a).price
    );
  else if (sortType === "view")
    filtered.sort((a, b) => (b.views || 0) - (a.views || 0));

  setFilteredProducts(filtered);
  setVisibleCount(INITIAL_COUNT);
}, [selectedCategory, allProducts, sortType, searchKeyword]);


  const handleSelectCategory = (catId) => setSelectedCategory(catId);
  const handleSortClick = (type) => setSortType(type);

  const handleLoadMoreToggle = () => {
    if (visibleCount >= filteredProducts.length) {
      setVisibleCount(INITIAL_COUNT);
    } else {
      setVisibleCount((prev) =>
        Math.min(prev + LOAD_MORE_STEP, filteredProducts.length)
      );
    }
  };

  // ====== RENDER ======
  return (
    <main>
      {/* thêm class padding-mainproduct để tránh bị header che, bạn chỉnh margin-top trong CSS */}
      <div className="container padding-mainproduct">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-3">
            <li className="breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="breadcrumb-item">
              <a href="#!">Categories</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {selectedCategory === "all"
                ? "Tất cả sản phẩm"
                : categories.find((c) => c._id === selectedCategory)
                    ?.category_name || "Đang tải..."}
            </li>
          </ol>
        </nav>

        {/* Category Filter */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button
            className={`btn btn-sm ${
              selectedCategory === "all"
                ? "btn-primary"
                : "btn-outline-secondary"
            }`}
            onClick={() => handleSelectCategory("all")}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              className={`btn btn-sm ${
                selectedCategory === cat._id
                  ? "btn-primary"
                  : "btn-outline-secondary"
              }`}
              onClick={() => handleSelectCategory(cat._id)}
            >
              {cat.category_name || cat.categoryName}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="d-flex align-items-center gap-2 mb-4">
          <span>Sắp xếp theo:</span>
          <button
            className={`btn btn-sm ${
              sortType === "featured" ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handleSortClick("featured")}
          >
            Nổi bật
          </button>
          <button
            className={`btn btn-sm ${
              sortType === "view" ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handleSortClick("view")}
          >
            Xem nhiều
          </button>
          <button
            className={`btn btn-sm ${
              sortType === "asc" ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handleSortClick("asc")}
          >
            Giá thấp → cao
          </button>
          <button
            className={`btn btn-sm ${
              sortType === "desc" ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => handleSortClick("desc")}
          >
            Giá cao → thấp
          </button>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div
  className="d-flex justify-content-center align-items-center"
  style={{ minHeight: "300px" }}
>
  <div className="text-center text-muted">
    <div className="spinner-border text-danger mb-3" />
    <p className="mb-0">Đang tải sản phẩm...</p>
  </div>
</div>

        ) : filteredProducts.length === 0 ? (
          <div
  className="d-flex justify-content-center align-items-center"
  style={{ minHeight: "400px", width: "100%" }}
>
  <div className="text-center text-muted">
    <i
      className="bi bi-box-seam mb-3"
      style={{ fontSize: "64px", opacity: 0.6 }}
    ></i>
    <h5 className="fw-semibold mb-2">Không có sản phẩm nào</h5>
    <p className="small mb-0">
      Vui lòng thử danh mục khác hoặc thay đổi bộ lọc.
    </p>
  </div>
</div>

        ) : (
          <>
            <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4">
              {filteredProducts.slice(0, visibleCount).map((product) => {
                const imgUrl = getProductImage(product);
                const {
                  price,
                  original,
                  discountPercent,
                  hasDiscount,
                } = getDisplayPrices(product);

                return (
                  <div key={product._id} className="col d-flex">
                    <div className="mp-card w-100 d-flex flex-column">
                      <div
                        className="mp-image-wrapper"
                        onClick={() =>
                          navigate(`/product-detail/${product._id}`)
                        }
                      >
                        {hasDiscount && (
                          <span className="mp-badge-discount">
                            -{discountPercent}%
                          </span>
                        )}

                        <img
                          src={imgUrl}
                          alt={product.name}
                          className="mp-image"
                          onError={(e) => {
                            e.currentTarget.src = "/placeholder.jpg";
                          }}
                        />
                      </div>

                      <div className="mp-info flex-grow-1 d-flex flex-column">
                        <h6
                          className="mp-name"
                          title={product.name}
                          onClick={() =>
                            navigate(`/product-detail/${product._id}`)
                          }
                        >
                          {product.name}
                        </h6>
                        <p className="mp-category">
                          {getCategoryName(product)}
                        </p>

                        <div className="mp-prices mb-3">
                          <span className="mp-price">
                            {formatVND(price)}
                          </span>
                          {hasDiscount && original && (
                            <span className="mp-original">
                              {formatVND(original)}
                            </span>
                          )}
                        </div>

                        <div className="mp-buttons mt-auto d-flex gap-2">
                          <button
                            className="mp-btn mp-btn-buy flex-fill"
                            onClick={() =>
                              navigate(`/product-detail/${product._id}`)
                            }
                          >
                            Mua ngay
                          </button>
                          <button
                            className="mp-btn mp-btn-detail flex-fill"
                            onClick={() =>
                              navigate(`/product-detail/${product._id}`)
                            }
                          >
                            Chi tiết
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="load-more-container mt-4 text-center">
              <button
                className="load-more-btn d-flex align-items-center justify-content-center gap-2"
                onClick={handleLoadMoreToggle}
              >
                {visibleCount >= filteredProducts.length
                  ? "Thu gọn sản phẩm"
                  : "Xem thêm sản phẩm"}
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {visibleCount >= filteredProducts.length ? (
                    <polyline points="18 15 12 9 6 15" />
                  ) : (
                    <polyline points="6 9 12 15 18 9" />
                  )}
                </svg>
              </button>
            </div>
          </>
        )}
      </div>

      {/* phần FAQ / News của bạn giữ nguyên bên dưới nếu muốn */}
    </main>
  );
}
