import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import "../../assets/css/static-products.css";

export default function Product() {
  const location = useLocation();
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const categoryFromQuery = queryParams.get("category");

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromQuery || categoryId || "all"
  );
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("featured");

  const INITIAL_COUNT = 16;
  const LOAD_MORE_STEP = 16;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  // Lấy categories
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

  // Lấy sản phẩm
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
    if (categoryFromQuery) setSelectedCategory(categoryFromQuery);
  }, [location.search]);

  // Filter products theo category
  useEffect(() => {
    if (!allProducts || allProducts.length === 0) return;

    let filtered =
      selectedCategory === "all"
        ? allProducts
        : allProducts.filter(
            (p) => (p.category?._id || p.category) === selectedCategory
          );

    // Sắp xếp theo sortType
    if (sortType === "asc") filtered.sort((a, b) => a.price - b.price);
    else if (sortType === "desc") filtered.sort((a, b) => b.price - a.price);
    else if (sortType === "view")
      filtered.sort((a, b) => (b.views || 0) - (a.views || 0));

    setFilteredProducts(filtered);
    setVisibleCount(INITIAL_COUNT); // reset khi đổi category
  }, [selectedCategory, allProducts, sortType]);

  const handleSelectCategory = (catId) => setSelectedCategory(catId);

  const handleSortClick = (type) => setSortType(type);

  const handleLoadMoreToggle = () => {
    if (visibleCount >= filteredProducts.length) {
      // Thu gọn về ban đầu
      setVisibleCount(INITIAL_COUNT);
    } else {
      // Load thêm
      setVisibleCount((prev) =>
        Math.min(prev + LOAD_MORE_STEP, filteredProducts.length)
      );
    }
  };

  return (
    <main>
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
              {cat.category_name}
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
          <p>Đang tải sản phẩm...</p>
        ) : filteredProducts.length === 0 ? (
          <p>Không có sản phẩm nào.</p>
        ) : (
          <>
            <div className="row g-4 row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <div key={product._id} className="col d-flex">
                  <div className="card product-card w-100 position-relative">
                    {product.discount && (
                      <span className="badge bg-danger position-absolute m-2">
                        {product.discount}% OFF
                      </span>
                    )}
                    <a href={`/product-detail/${product._id}`}>
                      <img
                        src={product.imageUrl?.[0]}
                        className="card-img-top p-3"
                        alt={product.name}
                        style={{ objectFit: "contain", height: "200px" }}
                      />
                    </a>
                    <div className="card-body text-center">
                      <h6 className="fw-semibold text-truncate">
                        {product.name}
                      </h6>
                      <p className="text-danger fw-bold">{product.price}₫</p>
                    </div>
                    <div className="product-buttons mt-2 d-flex gap-2">
                      <button className="btn btn-buy flex-grow-1 button-buy-now">
                        Mua Ngay
                      </button>
                      <button
                        className="btn btn-detail flex-grow-1 button-details"
                        onClick={() =>
                          navigate(`/product-detail/${product._id}`)
                        }
                      >
                        Chi Tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More / Collapse Button */}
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
                    // mũi tên lên khi thu gọn
                    <polyline points="18 15 12 9 6 15" />
                  ) : (
                    // mũi tên xuống khi xem thêm
                    <polyline points="6 9 12 15 18 9" />
                  )}
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
      <section className="info-section">
        <div className="container">
          <div className="info-grid">
            {/* FAQ Column */}
            <div
              className="faq-column"
              style={{ maxHeight: "600px", overflowY: "auto" }}
            >
              <h2 className="section-title">Câu hỏi thường gặp</h2>
              {[
                {
                  q: "Chính sách bảo hành của sản phẩm Apple như thế nào?",
                  a: "Tất cả sản phẩm Apple chính hãng đều được bảo hành 12 tháng tại trung tâm ủy quyền Apple tại VN. Có thể mua thêm AppleCare+.",
                },
                {
                  q: "Làm thế nào để kiểm tra sản phẩm Apple chính hãng?",
                  a: "Truy cập checkcoverage.apple.com và nhập Serial hoặc IMEI. Sản phẩm cửa hàng có hóa đơn VAT và tem chính hãng.",
                },
                {
                  q: "Có chính sách đổi trả sản phẩm không?",
                  a: "Hỗ trợ đổi trả trong 14 ngày, sản phẩm còn seal và đầy đủ phụ kiện. Sản phẩm đã kích hoạt có thể đổi sang tương đương hoặc cao hơn.",
                },
                {
                  q: "Các hình thức thanh toán được chấp nhận?",
                  a: "Tiền mặt, chuyển khoản, thẻ tín dụng/ghi nợ, ví điện tử (Momo, ZaloPay, VNPay) và trả góp 0%.",
                },
                {
                  q: "Thời gian giao hàng trong bao lâu?",
                  a: "Nội thành 2-4h, các tỉnh 1-3 ngày. Miễn phí giao hàng đơn trên 5 triệu.",
                },
                {
                  q: "Có hỗ trợ thu cũ đổi mới không?",
                  a: "Có, máy cũ được định giá dựa trên tình trạng, thời gian sử dụng và thị trường.",
                },
              ].map((item, idx) => (
                <div key={idx} className="faq-item">
                  <button className="faq-question">
                    <span>{item.q}</span>
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* News Column */}
            <div
              className="news-column"
              style={{ maxHeight: "600px", overflowY: "auto" }}
            >
              <h2 className="section-title">Tin tức mới nhất</h2>
              {[
                {
                  img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200",
                  title: "iPhone 15 chính thức ra mắt tại Việt Nam",
                  date: "15/11/2024",
                },
                {
                  img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200",
                  title: "MacBook Pro M3 - Hiệu năng vượt trội",
                  date: "12/11/2024",
                },
                {
                  img: "https://images.unsplash.com/photo-1585790050230-5dd28404f905?w=200",
                  title: "iPad Air mới với chip M2 mạnh mẽ",
                  date: "10/11/2024",
                },
                {
                  img: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=200",
                  title: "AirPods Pro Gen 2 giảm giá sốc",
                  date: "08/11/2024",
                },
                {
                  img: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=200",
                  title: "Apple Watch Series 9 tính năng mới",
                  date: "05/11/2024",
                },
              ].map((item, idx) => (
                <article key={idx} className="news-item">
                  <img src={item.img} alt={item.title} />
                  <div className="news-content">
                    <h3>{item.title}</h3>
                    <span className="news-date">{item.date}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
