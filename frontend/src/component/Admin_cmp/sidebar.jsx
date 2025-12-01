

// // src/components/AdminSidebar.jsx
// import React from "react";
// import { Link } from "react-router-dom";

//   const isActive = (path) => location.pathname.startsWith(path);
// export default function AdminSidebar({
//   openProducts,
//   setOpenProducts,
//   allCategories,
//   categorySlug, // nhận thêm để highlight đúng mục
// }) {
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
//         <div className="sidebar-brand-text mx-3">
//           TÁO SHOP <sup>Admin</sup>
//         </div>
//       </Link>

//       <hr className="sidebar-divider my-0" />

//       <li className="nav-item active">
//         <Link className="nav-link" to="/admin">
//           Dashboard
//         </Link>
//       </li>
//        <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
//                   <Link className="nav-link" to="/admin/user"><i className="fas fa-user" /><span> Cá Nhân</span></Link>
//                 </li>
      

//       <hr className="sidebar-divider" />

//       <div className="sidebar-heading">Quản lý</div>

//       {/* === PHẦN SẢN PHẨM – GIỮ NGUYÊN 100% === */}
//       <li className={`nav-item ${openProducts ? "active" : ""}`}>
//         <a
//           className="nav-link collapsed"
//           href="#"
//           onClick={(e) => {
//             e.preventDefault();
//             setOpenProducts(!openProducts);
//           }}
//         >
//           <span>Sản phẩm</span>
//         </a>
//         <div className={`collapse ${openProducts ? "show" : ""}`}>
//           <div className="bg-white py-2 collapse-inner rounded">
//             <h6 className="collapse-header">Danh mục:</h6>
//             {allCategories.map((cat) => (
//               <Link
//                 key={cat._id}
//                 to={`/admin/products/${cat.slug || cat._id}`}
//                 className={`collapse-item ${
//                   categorySlug &&
//                   (cat.slug === categorySlug ||
//                     String(cat._id) === categorySlug)
//                     ? "active"
//                     : ""
//                 }`}
//               >
//                 {cat.category_name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </li>
//       {/* === KẾT THÚC PHẦN GIỮ NGUYÊN === */}
//     </ul>
//   );
// }


// src/components/AdminSidebar.jsx  (hoặc src/component/Admin_cmp/sidebar.jsx)
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
  const location = useLocation();

  // Tự quản lý trạng thái mở/đóng menu sản phẩm
  const [openProducts, setOpenProducts] = useState(true);

  // Hàm kiểm tra active
  const isActive = (path) => location.pathname.startsWith(path);
  const isExactActive = (path) => location.pathname === path;

  // Props mặc định để tránh lỗi khi không truyền
  const allCategories = []; // nếu không truyền thì rỗng → không lỗi map
  const categorySlug = "";   // nếu không có thì không highlight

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
        <div className="sidebar-brand-icon rotate-n-15">
          <i className="fas fa-apple-alt"></i>
        </div>
        <div className="sidebar-brand-text mx-3">
          TÁO SHOP <sup>Admin</sup>
        </div>
      </Link>

      <hr className="sidebar-divider my-0" />

      {/* Dashboard */}
      <li className={`nav-item ${isExactActive("/admin") ? "active" : ""}`}>
        <Link className="nav-link" to="/admin">
          <i className="fas fa-fw fa-tachometer-alt"></i>
          <span>Dashboard</span>
        </Link>
      </li>

      <hr className="sidebar-divider" />

      <div className="sidebar-heading">Thông tin</div>

      {/* Cá nhân */}
      <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
        <Link className="nav-link" to="/admin/user">
          <i className="fas fa-user"></i>
          <span> Quản lý người dùng</span>
        </Link>
      </li>

      <hr className="sidebar-divider" />

      <div className="sidebar-heading">Quản lý</div>

      {/* Sản phẩm – Có thể mở rộng danh mục động */}
      <li className="nav-item">
        <a
          className={`nav-link collapsed ${openProducts ? "show" : ""}`}
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpenProducts(!openProducts);
          }}
          aria-expanded={openProducts}
        >
          <i className="fas fa-box-open"></i>
          <span> Sản phẩm</span>
        </a>
        <div className={`collapse ${openProducts ? "show" : ""}`}>
          <div className="bg-white py-2 collapse-inner rounded">
            <h6 className="collapse-header">Danh mục:</h6>

            {/* Danh sách động – AN TOÀN 100% dù allCategories = undefined */}
            {(allCategories || []).map((cat) => (
              <Link
                key={cat._id || cat.id}
                to={`/admin/products/${cat.slug || cat._id}`}
                className={`collapse-item ${
                  categorySlug &&
                  (cat.slug === categorySlug || String(cat._id) === categorySlug)
                    ? "active"
                    : ""
                }`}
              >
                {cat.category_name || cat.name || "Không tên"}
              </Link>
            ))}

            {/* Nếu không có danh mục → vẫn hiển thị các link cố định */}
            {(allCategories || []).length === 0 && (
              <>
                <Link to="/admin/products/iphone" className="collapse-item">
                  iPhone
                </Link>
                <Link to="/admin/products/macbook" className="collapse-item">
                  MacBook
                </Link>
                <Link to="/admin/products/ipad" className="collapse-item">
                  iPad
                </Link>
                <Link to="/admin/products/watch" className="collapse-item">
                  Apple Watch
                </Link>
                <Link to="/admin/products/airpods" className="collapse-item">
                  AirPods
                </Link>
                <Link to="/admin/products/phukien" className="collapse-item">
                  Phụ kiện
                </Link>
              </>
            )}
          </div>
        </div>
      </li>

      {/* Các menu khác */}
      <li className={`nav-item ${isActive("/admin/donhang") ? "active" : ""}`}>
        <Link className="nav-link" to="/admin/donhang">
          <i className="fas fa-shopping-cart"></i>
          <span> Đơn hàng</span>
        </Link>
      </li>

      <li className={`nav-item ${isActive("/admin/baiviet") ? "active" : ""}`}>
        <Link className="nav-link" to="/admin/baiviet">
          <i className="fas fa-newspaper"></i>
          <span> Tin tức</span>
        </Link>
      </li>

      <hr className="sidebar-divider d-none d-md-block" />

      {/* Nút thu gọn sidebar */}
      <div className="text-center d-none d-md-inline">
        <button className="rounded-circle border-0" id="sidebarToggle"></button>
      </div>
    </ul>
  );
}