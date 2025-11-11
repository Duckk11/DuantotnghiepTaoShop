

// /* eslint-disable no-unused-vars */
// import "../assets/css/bootstrap.min.css";
// import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../assets/plugin/nice-select/nice-select.css";
// import "../assets/plugin/nouislider/nouislider.min.css";
// import "../assets/css/slick.min.css";
// import "../assets/plugin/slick/slick.css";
// import "../assets/css/style.css";

// import { Link, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function Header() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showUserDropdown, setShowUserDropdown] = useState(false); // ✅ state hover

//   // ✅ Lấy user từ localStorage
//   useEffect(() => {
//     const localUser = JSON.parse(localStorage.getItem("user"));
//     setUser(localUser);
//   }, []);

//   // ✅ Gọi API category
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         if (res.data.success && Array.isArray(res.data.data)) {
//           setCategories(res.data.data);
//         }
//       } catch (error) {
//         console.error("❌ Lỗi lấy category:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchCategories();
//   }, []);

//   // ✅ Logout
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/");
//   };

//   return (
//     <header>
//       <div className="border-bottom">
//         {/* --------------------------------------------------------------------
//           ✅ TOP BAR
//         -------------------------------------------------------------------- */}
//         <div className="bg-light py-1">
//           <div className="container">
//             <div className="row">
//               <div className="col-md-6 col-12 text-center text-md-start">
//                 <span>Super Deals Today - 10% Off All Category</span>
//               </div>

//               <div className="col-6 text-end d-none d-md-block">
//                 <select className="nice-option">
//                   <option value="English">English</option>
//                   <option value="Vietnamese">Vietnamese</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* --------------------------------------------------------------------
//           ✅ LOGO + SEARCH + ICONS
//         -------------------------------------------------------------------- */}
//         <div className="py-4">
//           <div className="container">
//             <div className="row w-100 align-items-center gx-lg-2 gx-0">
//               {/* ✅ Logo */}
//               <div className="col-xxl-2 col-lg-3 col-md-6 col-5">
//                 <Link className="navbar-brand d-none d-lg-block" to="/">
//                   <img src="/assets/images/logo.png" alt="eCommerce Template" />
//                 </Link>
//               </div>

//               {/* ✅ Search bar */}
//               <div className="col-xxl-8 col-lg-7 d-none d-lg-block">
//                 <form action="#">
//                   <div className="input-group">
//                     <input
//                       className="form-control"
//                       type="search"
//                       placeholder="Search for products"
//                     />
//                     <button className="btn bg-white border border-start-0 rounded-end">
//                       <i className="bi bi-search"></i>
//                     </button>
//                   </div>
//                 </form>
//               </div>

//               {/* ✅ Icons */}
//               <div className="col-lg-2 col-xxl-2 text-end col-md-6 col-7">
//                 <div className="d-flex justify-content-end align-items-center">
//                   {/* Wishlist */}
//                   <Link to="/wishlist" className="me-3 me-lg-4 position-relative">
//                     <i className="bi bi-heart"></i>
//                     <span className="badge bg-success position-absolute top-0 start-100 translate-middle">
//                       5
//                     </span>
//                   </Link>

//                   {/* ✅ User Dropdown hover */}
//                   <div
//                     className="dropdown me-3 me-lg-4"
//                     onMouseEnter={() => setShowUserDropdown(true)}
//                     onMouseLeave={() => setShowUserDropdown(false)}
//                   >
//                     <button className="btn btn-light" >
//                       <i className="bi bi-person"></i>
//                     </button>

//                     <ul className={`dropdown-menu ${showUserDropdown ? "show" : ""}`}>
//                       {user ? (
//                         <>
//                           <li className="dropdown-header">{user.name || user.email}</li>

//                           {user.role === "admin" && (
//                             <li>
//                               <Link className="dropdown-item" to="/admin">
//                                 Trang quản lý
//                               </Link>
//                             </li>
//                           )}

//                           <li>
//                             <Link className="dropdown-item" to="/profile">
//                               Profile
//                             </Link>
//                           </li>

//                           <li>
//                             <button className="dropdown-item" onClick={handleLogout}>
//                               Logout
//                             </button>
//                           </li>
//                         </>
//                       ) : (
//                         <>
//                           <li>
//                             <Link className="dropdown-item" to="/login">
//                               Login
//                             </Link>
//                           </li>
//                           <li>
//                             <Link className="dropdown-item" to="/signup">
//                               Sign Up
//                             </Link>
//                           </li>
//                         </>
//                       )}
//                     </ul>
//                   </div>

//                   {/* Cart */}
//                   <Link to="/cart" className="text-muted position-relative">
//                     <i className="bi bi-cart"></i>
//                     <span className="badge bg-success position-absolute top-0 start-100 translate-middle">
//                       1
//                     </span>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* --------------------------------------------------------------------
//           ✅ NAVBAR
//         -------------------------------------------------------------------- */}
//         <nav className="navbar navbar-expand-lg navbar-light navbar-default py-0 pb-lg-2">
//           <div className="container">
//             {/* ✅ CATEGORY BUTTON */}
//             <div className="dropdown me-4">
//               <button
//                 className="btn btn-primary px-4 py-2 rounded-3 fw-semibold d-flex align-items-center"
//                 id="dropdownMenuButton1"
//                 data-bs-toggle="dropdown"
//               >
//                 <i className="bi bi-grid me-2"></i>
//                 Danh mục
//               </button>

//               <ul
//                 className="dropdown-menu shadow-sm border-0 mt-2 rounded-3"
//                 aria-labelledby="dropdownMenuButton1"
//               >
//                 <li>
//                   <Link className="dropdown-item fw-semibold text-primary" to="/product">
//                     🛍️ Tất cả sản phẩm
//                   </Link>
//                 </li>

//                 <li><hr className="dropdown-divider" /></li>

//                 {loading ? (
//                   <li className="dropdown-item text-muted">Đang tải...</li>
//                 ) : categories.length > 0 ? (
//                   categories.map((cat) => (
//                     <li key={cat._id}>
//                       <Link className="dropdown-item" to={`/category/${cat._id}`}>
//                         {cat.category_name}
//                       </Link>
//                     </li>
//                   ))
//                 ) : (
//                   <li className="dropdown-item text-muted">Không có dữ liệu</li>
//                 )}
//               </ul>
//             </div>

//             {/* ✅ NAV LINKS */}
//             <div className="collapse navbar-collapse">
//               <ul className="navbar-nav align-items-center">
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/">Home</Link>
//                 </li>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/about">About</Link>
//                 </li>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/contact">Contact</Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </nav>
//       </div>
//     </header>
//   );
// }


/* eslint-disable no-unused-vars */
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // ✅ Lấy user từ localStorage
  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    setUser(localUser);
  }, []);

  // ✅ Gọi API category
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        if (res.data.success && Array.isArray(res.data.data)) {
          setCategories(res.data.data);
        }
      } catch (error) {
        console.error("❌ Lỗi lấy category:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header>
      <div className="border-bottom">
        {/* TOP BAR */}
        <div className="bg-light py-1">
          <div className="container">
            <div className="row">
              <div className="col-md-6 col-12 text-center text-md-start">
                <span>Super Deals Today - 10% Off All Category</span>
              </div>

              <div className="col-6 text-end d-none d-md-block">
                <select className="nice-option">
                  <option value="English">English</option>
                  <option value="Vietnamese">Vietnamese</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* LOGO + SEARCH + ICONS */}
        <div className="py-4">
          <div className="container">
            <div className="row w-100 align-items-center gx-lg-2 gx-0">
              {/* Logo */}
              <div className="col-xxl-2 col-lg-3 col-md-6 col-5">
                <Link className="navbar-brand d-none d-lg-block" to="/">
                  <img src="/assets/images/logo.png" alt="eCommerce Template" />
                </Link>
              </div>

              {/* Search bar */}
              <div className="col-xxl-8 col-lg-7 d-none d-lg-block">
                <form action="#">
                  <div className="input-group">
                    <input
                      className="form-control"
                      type="search"
                      placeholder="Search for products"
                    />
                    <button className="btn bg-white border border-start-0 rounded-end">
                      <i className="bi bi-search"></i>
                    </button>
                  </div>
                </form>
              </div>

              {/* Icons */}
              <div className="col-lg-2 col-xxl-2 text-end col-md-6 col-7">
                <div className="d-flex justify-content-end align-items-center">
                  {/* Wishlist */}
                  <Link to="/wishlist" className="me-3 me-lg-4 position-relative">
                    <i className="bi bi-heart fs-5"></i>
                    <span className="badge bg-success position-absolute top-0 start-100 translate-middle">
                      5
                    </span>
                  </Link>

                  {/* User Dropdown hover */}
                  <div
                    className="dropdown me-3 me-lg-4"
                    onMouseEnter={() => setShowUserDropdown(true)}
                    onMouseLeave={() => setShowUserDropdown(false)}
                    style={{ position: "relative" }}
                  >
                    <button
                      className="btn btn-light d-flex align-items-center justify-content-center p-2"
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        fontSize: "1.5rem",
                      }}
                    >
                      <i className="bi bi-person"></i>
                    </button>

                    <ul
                      className={`dropdown-menu ${showUserDropdown ? "show" : ""}`}
                      style={{
                        left: "50%",
                        transform: "translateX(-50%)",
                        top: "60px", // cách icon một khoảng
                      }}
                    >
                      {user ? (
                        <>
                          <li className="dropdown-header">{user.name || user.email}</li>

                          {user.role === "admin" && (
                            <li>
                              <Link className="dropdown-item" to="/admin">
                                Trang quản lý
                              </Link>
                            </li>
                          )}

                          <li>
                            <Link className="dropdown-item" to="/profile">
                              Profile
                            </Link>
                          </li>

                          <li>
                            <button className="dropdown-item" onClick={handleLogout}>
                              Logout
                            </button>
                          </li>
                        </>
                      ) : (
                        <>
                          <li>
                            <Link className="dropdown-item" to="/login">
                              Login
                            </Link>
                          </li>
                          <li>
                            <Link className="dropdown-item" to="/signup">
                              Sign Up
                            </Link>
                          </li>
                        </>
                      )}
                    </ul>
                  </div>

                  {/* Cart */}
                  <Link to="/cart" className="text-muted position-relative">
                    <i className="bi bi-cart fs-5"></i>
                    <span className="badge bg-success position-absolute top-0 start-100 translate-middle">
                      1
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NAVBAR */}
        <nav className="navbar navbar-expand-lg navbar-light navbar-default py-0 pb-lg-2">
          <div className="container">
            {/* Category */}
            <div className="dropdown me-4">
              <button
                className="btn btn-primary px-4 py-2 rounded-3 fw-semibold d-flex align-items-center"
                id="dropdownMenuButton1"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-grid me-2"></i>
                Danh mục
              </button>

              <ul
                className="dropdown-menu shadow-sm border-0 mt-2 rounded-3"
                aria-labelledby="dropdownMenuButton1"
              >
                <li>
                  <Link className="dropdown-item fw-semibold text-primary" to="/product">
                    🛍️ Tất cả sản phẩm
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
                  <li className="dropdown-item text-muted">Không có dữ liệu</li>
                )}
              </ul>
            </div>

            {/* Nav links */}
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav align-items-center">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
