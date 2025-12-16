/* src/components/Header.jsx hoặc src/layout/Header.jsx */
import "../assets/css/static_home.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/css/cart_sanpham.css";

const API_BASE = "http://localhost:5000";

// Tạo axios instance riêng để có interceptor refresh token
const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

// Biến toàn cục tránh gọi refresh token nhiều lần
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve(token);
  });
  failedQueue = [];
};

// Interceptor tự động refresh token khi nhận 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        const refreshToken = userData.refreshToken;

        if (!refreshToken) throw new Error("Không có refresh token");

        const res = await axios.post(`${API_BASE}/api/auth/refresh-token`, {
          refreshToken,
        });

        if (!res.data.success) throw new Error("Refresh thất bại");

        const { accessToken, refreshToken: newRefreshToken } = res.data;

        // Cập nhật lại localStorage
        const updatedUser = {
          ...userData,
          accessToken,
          refreshToken: newRefreshToken,
        };
        localStorage.setItem("user", JSON.stringify(updatedUser));

        // Cập nhật header mặc định
        api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;

        processQueue(null, accessToken);
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);

        // Refresh thất bại → đăng xuất hoàn toàn
        localStorage.removeItem("user");
        delete api.defaults.headers.common["Authorization"];
        window.dispatchEvent(new Event("userLoggedOut"));

        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
const [showSuggest, setShowSuggest] = useState(false);



  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  const categoryRef = useRef(null);
  const userRef = useRef(null);

const updateWishlistCount = () => {
  try {
    const saved = localStorage.getItem("wishlist");
    const list = saved ? JSON.parse(saved) : [];
    setWishlistCount(Array.isArray(list) ? list.length : 0);
  } catch {
    setWishlistCount(0);
  }
};


  // Cập nhật số lượng giỏ hàng
  const updateCartCount = () => {
    try {
      const saved = localStorage.getItem("cart");
      const cart = saved ? JSON.parse(saved) : [];
      const count = Array.isArray(cart)
        ? cart.reduce((sum, item) => sum + (item.qty || 1), 0)
        : 0;
      setCartCount(count);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      setCartCount(0);
    }
  };

  // Lắng nghe sự kiện đăng xuất khi refresh token hết hạn
  useEffect(() => {
    const handleForceLogout = () => {
      setUser(null);
      if (!window.location.pathname.includes("/login")) {
        navigate("/login", { replace: true });
      }
    };
    window.addEventListener("userLoggedOut", handleForceLogout);
    return () => window.removeEventListener("userLoggedOut", handleForceLogout);
  }, [navigate]);

useEffect(() => {
  // load lần đầu
  updateWishlistCount();

  const handler = () => updateWishlistCount();

  window.addEventListener("wishlistUpdated", handler);
  window.addEventListener("storage", (e) => {
    if (e.key === "wishlist") updateWishlistCount();
  });

  return () => {
    window.removeEventListener("wishlistUpdated", handler);
  };
}, []);


// gợi ý tìm kiếm
useEffect(() => {
  if (!searchTerm.trim()) {
    setSuggestions([]);
    setShowSuggest(false);
    return;
  }

  const timer = setTimeout(async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/products`
      );

      if (res.data.success) {
        const filtered = res.data.data
          .filter((p) =>
            p.name?.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .slice(0, 6);

        setSuggestions(filtered);
        setShowSuggest(true);
      }
    } catch (err) {
      console.error("Suggest error:", err);
    }
  }, 300); // debounce 300ms

  return () => clearTimeout(timer);
}, [searchTerm]);


  // Load user + set token header
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        if (parsed.accessToken) {
          api.defaults.headers.common["Authorization"] = `Bearer ${parsed.accessToken}`;
        }
      // eslint-disable-next-line no-unused-vars
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
    updateCartCount();
  }, []);

  // Lấy danh mục
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/api/categories");
        if (res.data.success) {
          setCategories(res.data.data || []);
        }
      } catch (err) {
        console.error("Lỗi lấy danh mục:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // Theo dõi thay đổi giỏ hàng
  useEffect(() => {
    updateCartCount();

    const handler = () => updateCartCount();
    window.addEventListener("cartUpdated", handler);
    window.addEventListener("storage", (e) => {
      if (e.key === "cart") updateCartCount();
    });

    return () => {
      window.removeEventListener("cartUpdated", handler);
    };
  }, []);

  // Đóng dropdown khi click ngoài
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setShowCategoryDropdown(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

const handleSearch = (e) => {
  e.preventDefault();
  if (!searchTerm.trim()) return;

  navigate(`/product?search=${encodeURIComponent(searchTerm.trim())}`);
};

  // Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem("user");
    delete api.defaults.headers.common["Authorization"];
    setUser(null);
    navigate("/");
    window.location.reload();
  };


//search
// ===== LẤY ẢNH CHO SEARCH GỢI Ý =====
const getSuggestImage = (product) => {
  const firstVariant =
    Array.isArray(product.variants) && product.variants.length > 0
      ? product.variants[0]
      : null;

  const img =
    product.images?.[0] ||
    firstVariant?.images?.[0] ||
    product.image ||
    product.thumbnail;

  if (!img) return "/placeholder.jpg";

  if (img.startsWith("http")) return img;

  return `${API_BASE}/${img.replace(/^\/+/, "")}`;
};


  return (
    <header className="header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container d-flex justify-content-between align-items-center">
          <a href="tel:1900.8888" className="top-bar-hotline d-flex align-items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Hotline: 1900.8888</span>
          </a>

          <div className="top-bar-right d-flex align-items-center gap-2">
            <Link to="/order-tracking" className="top-bar-link">Tra cứu đơn hàng</Link>
            <span>|</span>
            <Link to="/support" className="top-bar-link" style={{ color: "#fff" }}>Hỗ trợ</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="main-header py-3">
        <div className="container d-flex align-items-center justify-content-between">
          <Link to="/" className="logo text-decoration-none me-3">
            <h1 className="m-0 fw-bold text-danger">Tao Store</h1>
          </Link>

<div className="header-search-wrap flex-grow-1 mx-4">
  <form
    className="header-search"
    onSubmit={handleSearch}
  >
    <span className="search-icon">
      <i className="bi bi-search"></i>
    </span>

    <input
    
      type="text"
      placeholder="Tìm kiếm sản phẩm..."
      className="header-search-input"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
    {showSuggest && suggestions.length > 0 && (
  <div className="search-suggest-box">
    {suggestions.map((item) => (
      <div
        key={item._id}
        className="search-suggest-item"
        onClick={() => {
          navigate(`/product-detail/${item._id}`);
          setShowSuggest(false);
          setSearchTerm("");
        }}
      >
        <img
          src={item.image || item.thumbnail || "/placeholder.jpg"}
          alt={item.name}
        />
        <span>{item.name}</span>
      </div>
    ))}
  </div>
)}
    {showSuggest && suggestions.length > 0 && (
      <div className="search-suggest-box">
        {suggestions.map((item) => (
          <div
            key={item._id}
            className="search-suggest-item"
            onClick={() => {
              navigate(`/product-detail/${item._id}`);
              setShowSuggest(false);
              setSearchTerm("");
            }}
          >
            <img
              src={getSuggestImage(item)}
              alt={item.name}
              onError={(e) => {
                e.currentTarget.src = "/placeholder.jpg";
              }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    )}

  </form>
</div>



          <div className="header-actions d-flex align-items-center gap-3">
            {/* Wishlist */}
            <Link to="/wishlist" className="header-action position-relative text-dark">
              <i className="bi bi-heart fs-5"></i>
              {wishlistCount > 0 && (
  <span className="cart-badge">{wishlistCount}</span>
)}

            </Link>

            {/* User Dropdown */}
            <div
              className="header-action position-relative"
              ref={userRef}
              onMouseEnter={() => setShowUserDropdown(true)}
              onMouseLeave={() => setShowUserDropdown(false)}
            >
              <i className="bi bi-person fs-5"></i>

              <ul
                className={`dropdown-menu ${showUserDropdown ? "show" : ""}`}
                style={{ left: "50%", transform: "translateX(-50%)", top: "40px" }}
              >
                {user ? (
                  <>
                    <li className="dropdown-header text-center fw-semibold">
                      Xin chào, {user.name || user.email}!
                    </li>
                    {(user.role === "admin" || user.role === "Admin") && (
                      <li><Link className="dropdown-item" to="/admin">Quản trị</Link></li>
                    )}
                    <li><Link className="dropdown-item" to="/profile">Hồ sơ cá nhân</Link></li>
                    {/* <li><Link className="dropdown-item" to="/my-orders">Đơn hàng của tôi</Link></li> */}
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={handleLogout}>
                        Đăng xuất
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li><Link className="dropdown-item" to="/login">Đăng nhập</Link></li>
                    <li><Link className="dropdown-item" to="/signup">Đăng ký</Link></li>
                  </>
                )}
              </ul>
            </div>

            {/* Giỏ hàng */}
            <Link to="/cart" className="header-action position-relative text-dark">
              <i className="bi bi-cart fs-5"></i>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="nav mt-3">
        <div className="container d-flex align-items-center gap-3">
          <div className="dropdown" ref={categoryRef}>
            <button
              className="btn btn-primary fw-semibold d-flex align-items-center"
              onClick={() => setShowCategoryDropdown((p) => !p)}
            >
              <i className="bi bi-grid me-2"></i> Danh mục
            </button>

            <ul
              className={`dropdown-menu shadow-sm border-0 mt-2 rounded-3 ${
                showCategoryDropdown ? "show" : ""
              }`}
            >
              <li>
                <Link className="dropdown-item fw-semibold text-primary" to="/product">
                  Tất cả sản phẩm
                </Link>
              </li>
              <li><hr className="dropdown-divider" /></li>
              {loading ? (
                <li className="dropdown-item text-muted">Đang tải...</li>
              ) : categories.length > 0 ? (
                categories.map((cat) => (
                  <li key={cat._id}>
                    <Link className="dropdown-item" to={`/category/${cat._id}`}>
                      {cat.category_name}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="dropdown-item text-muted">Không có danh mục</li>
              )}
            </ul>
          </div>

          <ul className="navbar-nav d-flex flex-row align-items-center gap-3">
            <li className="nav-item"><Link className="nav-link" to="/">Trang chủ</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">Giới thiệu</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Liên hệ</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/tin-tuc">Tin tức</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}