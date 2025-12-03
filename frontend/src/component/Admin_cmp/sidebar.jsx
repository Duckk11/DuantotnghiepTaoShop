// // src/components/AdminSidebar.jsx  (hoặc src/component/Admin_cmp/sidebar.jsx)
// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";

// export default function AdminSidebar() {
//   const location = useLocation();

//   // Tự quản lý trạng thái mở/đóng menu sản phẩm
//   const [openProducts, setOpenProducts] = useState(true);

//   // Hàm kiểm tra active
//   const isActive = (path) => location.pathname.startsWith(path);
//   const isExactActive = (path) => location.pathname === path;

//   // Props mặc định để tránh lỗi khi không truyền
//   const allCategories = []; // nếu không truyền thì rỗng → không lỗi map
//   const categorySlug = "";   // nếu không có thì không highlight

//   return (
//     <ul
//       className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion"
//       id="accordionSidebar"
//     >
//       {/* Brand */}
//       <Link
//         className="sidebar-brand d-flex align-items-center justify-content-center"
//         to="/admin"
//       >
//         <div className="sidebar-brand-icon rotate-n-15">
//           <i className="fas fa-apple-alt"></i>
//         </div>
//         <div className="sidebar-brand-text mx-3">
//           TÁO SHOP <sup>Admin</sup>
//         </div>
//       </Link>

//       <hr className="sidebar-divider my-0" />

//       {/* Dashboard */}
//       <li className={`nav-item ${isExactActive("/admin") ? "active" : ""}`}>
//         <Link className="nav-link" to="/admin">
//           <i className="fas fa-fw fa-tachometer-alt"></i>
//           <span>Dashboard</span>
//         </Link>
//       </li>

//       <hr className="sidebar-divider" />

//       <div className="sidebar-heading">Thông tin</div>

//       {/* Cá nhân */}
//       <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
//         <Link className="nav-link" to="/admin/user">
//           <i className="fas fa-user"></i>
//           <span> Quản lý người dùng</span>
//         </Link>
//       </li>

//       <hr className="sidebar-divider" />

//       <div className="sidebar-heading">Quản lý</div>

//       {/* Sản phẩm – Có thể mở rộng danh mục động */}
//       <li className="nav-item">
//         <a
//           className={`nav-link collapsed ${openProducts ? "show" : ""}`}
//           href="#"
//           onClick={(e) => {
//             e.preventDefault();
//             setOpenProducts(!openProducts);
//           }}
//           aria-expanded={openProducts}
//         >
//           <i className="fas fa-box-open"></i>
//           <span> Sản phẩm</span>
//         </a>
//         <div className={`collapse ${openProducts ? "show" : ""}`}>
//           <div className="bg-white py-2 collapse-inner rounded">
//             <h6 className="collapse-header">Danh mục:</h6>

//             {/* Danh sách động – AN TOÀN 100% dù allCategories = undefined */}
//             {(allCategories || []).map((cat) => (
//               <Link
//                 key={cat._id || cat.id}
//                 to={`/admin/products/${cat.slug || cat._id}`}
//                 className={`collapse-item ${
//                   categorySlug &&
//                   (cat.slug === categorySlug || String(cat._id) === categorySlug)
//                     ? "active"
//                     : ""
//                 }`}
//               >
//                 {cat.category_name || cat.name || "Không tên"}
//               </Link>
//             ))}

//             {/* Nếu không có danh mục → vẫn hiển thị các link cố định */}
//             {(allCategories || []).length === 0 && (
//               <>
//                 <Link to="/admin/products/iphone" className="collapse-item">
//                   iPhone
//                 </Link>
//                 <Link to="/admin/products/macbook" className="collapse-item">
//                   MacBook
//                 </Link>
//                 <Link to="/admin/products/ipad" className="collapse-item">
//                   iPad
//                 </Link>
//                 <Link to="/admin/products/watch" className="collapse-item">
//                   Apple Watch
//                 </Link>
//                 <Link to="/admin/products/airpods" className="collapse-item">
//                   AirPods
//                 </Link>
//                 <Link to="/admin/products/phukien" className="collapse-item">
//                   Phụ kiện
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </li>

//       {/* Các menu khác */}
//       <li className={`nav-item ${isActive("/admin/donhang") ? "active" : ""}`}>
//         <Link className="nav-link" to="/admin/donhang">
//           <i className="fas fa-shopping-cart"></i>
//           <span> Đơn hàng</span>
//         </Link>
//       </li>

//       <li className={`nav-item ${isActive("/admin/baiviet") ? "active" : ""}`}>
//         <Link className="nav-link" to="/admin/baiviet">
//           <i className="fas fa-newspaper"></i>
//           <span> Tin tức</span>
//         </Link>
//       </li>

//       <hr className="sidebar-divider d-none d-md-block" />

//       {/* Nút thu gọn sidebar */}
//       <div className="text-center d-none d-md-inline">
//         <button className="rounded-circle border-0" id="sidebarToggle"></button>
//       </div>
//     </ul>
//   );
// }

// src/component/Admin_cmp/sidebar.jsx   (file .jsx hoặc .js)

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

// ĐÚNG – CHỈ CẦN 1 DÒNG NÀY
export default function AdminSidebar() {
  const location = useLocation();
  const [openProducts, setOpenProducts] = useState(true);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentSlug = location.pathname.split("/")[3] || "";

  const isActive = (path) => location.pathname.startsWith(path);
  const isExactActive = (path) => location.pathname === path;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        const cats = res.data.categories || res.data.data || res.data || [];
        setCategories(Array.isArray(cats) ? cats : []);
      } catch (err) {
        console.error("Lỗi tải danh mục:", err);
        setCategories([
          { _id: "iphone", slug: "iphone", category_name: "iPhone" },
          { _id: "macbook", slug: "macbook", category_name: "MacBook" },
          { _id: "ipad", slug: "ipad", category_name: "iPad" },
          { _id: "watch", slug: "watch", category_name: "Apple Watch" },
          { _id: "airpods", slug: "airpods", category_name: "AirPods" },
          { _id: "phukien", slug: "phukien", category_name: "Phụ kiện" },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <ul
      className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion"
      id="accordionSidebar"
    >
      {/* Brand */}
      <Link
        className="sidebar-brand d-flex align-items-center justify-content-center"
        to="/admin"
      >
        <div class="sidebar-brand-icon rotate-n-15">
          <i class="fas fa-apple-alt"></i>
        </div>
        <div class="sidebar-brand-text mx-3">
          TÁO SHOP <sup>Admin</sup>
        </div>
      </Link>

      <hr class="sidebar-divider my-0" />

      <li className={`nav-item ${isExactActive("/admin") ? "active" : ""}`}>
        <Link class="nav-link" to="/admin">
          <i class="fas fa-fw fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </Link>
      </li>
      {/* Cá nhân */}
      <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
        <Link className="nav-link" to="/admin/user">
          <i className="fas fa-user"></i>
          <span> Quản lý người dùng</span>
        </Link>
      </li>
      <hr class="sidebar-divider" />
      <div class="sidebar-heading">Quản lý</div>

      {/* SẢN PHẨM */}
      <li class="nav-item">
        <a
          className={`nav-link ${openProducts ? "" : "collapsed"}`}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpenProducts(!openProducts);
          }}
          aria-expanded={openProducts}
        >
          <i class="fas fa-box-open"></i>
          <span>Sản phẩm</span>
        </a>

        <div className={`collapse ${openProducts ? "show" : ""}`}>
          <div class="bg-white py-2 collapse-inner rounded">
            <h6 class="collapse-header">Danh mục:</h6>

            {loading ? (
              <div class="collapse-item text-center text-muted">
                <i class="fas fa-spinner fa-spin"></i> Đang tải...
              </div>
            ) : (
              categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/admin/products/${cat.slug || cat._id}`}
                  className={`collapse-item ${
                    (cat.slug || cat._id) === currentSlug ? "active" : ""
                  }`}
                >
                  {cat.category_name || "Không tên"}
                </Link>
              ))
            )}

            {!loading && categories.length === 0 && (
              <div class="collapse-item text-muted">Chưa có danh mục</div>
            )}
          </div>
        </div>
      </li>

      {/* Đơn hàng & Tin tức */}
      <li className={`nav-item ${isActive("/admin/donhang") ? "active" : ""}`}>
        <Link class="nav-link" to="/admin/donhang">
          <i class="fas fa-shopping-cart"></i>
          <span>Đơn hàng</span>
        </Link>
      </li>

      <li className={`nav-item ${isActive("/admin/baiviet") ? "active" : ""}`}>
        <Link class="nav-link" to="/admin/baiviet">
          <i class="fas fa-newspaper"></i>
          <span>Tin tức</span>
        </Link>
      </li>

      <hr class="sidebar-divider d-none d-md-block" />
      <div class="text-center d-none d-md-inline">
        <button class="rounded-circle border-0" id="sidebarToggle"></button>
      </div>
    </ul>
  );
}
