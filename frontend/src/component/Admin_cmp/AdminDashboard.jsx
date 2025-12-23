// // frontend/src/component/Admin_cmp/AdminDashboard.jsx
// import React, { useState, useEffect } from "react";
// import AdminSidebar from "./sidebar.jsx";
// import "../../assets/css/sb-admin-2.css";
// import "../../assets/css/sb-admin-2.min.css";

// // Format tiền tệ VNĐ
// const currencyVN = (n) => {
//   const num = Number(n) || 0;
//   return num.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
// };

// // Format số
// const formatNumber = (n) => {
//   const num = Number(n) || 0;
//   return num.toLocaleString("vi-VN");
// };

// // API thống kê
// const API_THONGKE = "http://localhost:5000/api/admindonhang/thongke";

// export default function AdminDashboard() {
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch dữ liệu thống kê
//   const fetchStats = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const res = await fetch(API_THONGKE);
//       if (!res.ok) throw new Error(`HTTP ${res.status}`);
//       const json = await res.json();

//       if (json.success && json.data) {
//         setStats(json.data);
//       } else {
//         setError("Không nhận được dữ liệu hợp lệ từ server");
//       }
//     } catch (err) {
//       console.error("Lỗi kết nối API thống kê:", err);
//       setError("Không thể tải dữ liệu thống kê. Vui lòng kiểm tra backend.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStats();
//     const interval = setInterval(fetchStats, 5 * 60 * 1000); // Cập nhật mỗi 5 phút
//     return () => clearInterval(interval);
//   }, []);

//   // 4 KPI chính
//   const kpis = stats
//     ? [
//         {
//           color: "primary",
//           title: "DOANH THU HÔM QUA",
//           value: stats.doanhThuNgay?.homQua || 0,
//           icon: "fa-wallet",
//         },
//         {
//           color: "success",
//           title: "DOANH THU HÔM NAY",
//           value: stats.doanhThuNgay?.homNay || 0,
//           icon: "fa-calendar-day",
//           trend: stats.doanhThuNgay?.tangTruong || 0,
//         },
//         {
//           color: "info",
//           title: `DOANH THU THÁNG ${stats.thangHienTai || "?"}`,
//           value: stats.doanhThuThang?.doanhThu || 0,
//           icon: "fa-calendar-alt",
//         },
//         {
//           color: "warning",
//           title: `DOANH THU NĂM ${stats.namHienTai || "?"}`,
//           value: stats.doanhThuNam?.doanhThu || 0,
//           icon: "fa-calendar",
//         },
//       ]
//     : [
//         { color: "primary", title: "DOANH THU HÔM QUA", value: 0, icon: "fa-wallet" },
//         { color: "success", title: "DOANH THU HÔM NAY", value: 0, icon: "fa-calendar-day" },
//         { color: "info", title: "DOANH THU THÁNG NÀY", value: 0, icon: "fa-calendar-alt" },
//         { color: "warning", title: "DOANH THU NĂM NAY", value: 0, icon: "fa-calendar" },
//       ];

//   return (
//     <div id="page-top">
//       <div id="wrapper">
//         <AdminSidebar />

//         <div id="content-wrapper" className="d-flex flex-column">
//           <div id="content">
//             {/* Topbar */}
//             <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
//               <form className="d-none d-sm-inline-block form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
//                 <div className="input-group">
//                   <input
//                     type="text"
//                     className="form-control bg-light border-0 small"
//                     placeholder="Tìm kiếm..."
//                   />
//                   <div className="input-group-append">
//                     <button className="btn btn-primary" type="button">
//                       <i className="fas fa-search fa-sm"></i>
//                     </button>
//                   </div>
//                 </div>
//               </form>

//               <ul className="navbar-nav ml-auto">
//                 <li className="nav-item dropdown no-arrow">
//                   <button
//                     className="nav-link dropdown-toggle btn btn-link"
//                     onClick={() => setShowUserMenu((s) => !s)}
//                   >
//                     <span className="mr-2 d-none d-lg-inline text-gray-600 small">
//                       Cao Đức Quý
//                     </span>
//                     <img
//                       className="img-profile rounded-circle"
//                       src="img/undraw_profile.svg"
//                       alt="profile"
//                     />
//                   </button>
//                   {showUserMenu && (
//                     <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in show">
//                       <a className="dropdown-item" href="#"><i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i> Cá Nhân</a>
//                       <a className="dropdown-item" href="#"><i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i> Cài Đặt</a>
//                       <div className="dropdown-divider"></div>
//                       <a className="dropdown-item text-danger" href="#"><i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i> Đăng Xuất</a>
//                     </div>
//                   )}
//                 </li>
//               </ul>
//             </nav>

//             {/* Nội dung chính */}
//             <div className="container-fluid">
//               {/* Loading */}
//               {loading && (
//                 <div className="text-center py-5">
//                   <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} />
//                   <p className="mt-3">Đang tải dữ liệu thống kê...</p>
//                 </div>
//               )}

//               {/* Error */}
//               {error && (
//                 <div className="alert alert-danger text-center py-4">
//                   <i className="fas fa-exclamation-triangle me-2"></i>
//                   <strong>Lỗi:</strong> {error}
//                   <button className="btn btn-outline-danger btn-sm ms-3" onClick={fetchStats}>
//                     Thử lại
//                   </button>
//                 </div>
//               )}

//               {/* Dashboard khi có dữ liệu */}
//               {!loading && !error && stats && (
//                 <>
//                   {/* 4 Card KPI chính */}
//                   <div className="row">
//                     {kpis.map((card, i) => (
//                       <div key={i} className="col-xl-3 col-md-6 mb-4">
//                         <div className={`card border-left-${card.color} shadow h-100 py-2`}>
//                           <div className="card-body">
//                             <div className="row no-gutters align-items-center">
//                               <div className="col mr-2">
//                                 <div className={`text-xs font-weight-bold text-${card.color} text-uppercase mb-1`}>
//                                   {card.title}
//                                 </div>
//                                 <div className="h5 mb-0 font-weight-bold text-gray-800">
//                                   {currencyVN(card.value)}
//                                 </div>
//                                 {card.trend !== undefined && (
//                                   <div className="mt-2">
//                                     <small className={`font-weight-bold ${card.trend > 0 ? "text-success" : card.trend < 0 ? "text-danger" : "text-muted"}`}>
//                                       {card.trend > 0 ? "↑" : card.trend < 0 ? "↓" : "→"} {Math.abs(card.trend)}% so với hôm qua
//                                     </small>
//                                   </div>
//                                 )}
//                               </div>
//                               <div className="col-auto">
//                                 <i className={`fas ${card.icon} fa-2x text-gray-300`}></i>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* SỐ LƯỢNG ĐƠN HÀNG */}
//                   <div className="row mb-4">
//                     <div className="col-lg-6">
//                       <div className="card shadow">
//                         <div className="card-header py-3 bg-light">
//                           <h6 className="m-0 font-weight-bold text-primary">
//                             <i className="fas fa-shopping-cart mr-2"></i>
//                             Số lượng đơn hàng
//                           </h6>
//                         </div>
//                         <div className="card-body">
//                           <div className="row text-center">
//                             <div className="col border-right">
//                               <div className="text-muted small">Hôm nay</div>
//                               <div className="h4 font-weight-bold">{formatNumber(stats.soDonHang?.homNay || 0)}</div>
//                             </div>
//                             <div className="col border-right">
//                               <div className="text-muted small">Tháng này</div>
//                               <div className="h4 font-weight-bold">{formatNumber(stats.doanhThuThang?.soDon || 0)}</div>
//                             </div>
//                             <div className="col">
//                               <div className="text-muted small">Năm nay</div>
//                               <div className="h4 font-weight-bold">{formatNumber(stats.doanhThuNam?.soDon || 0)}</div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* SỐ LƯỢNG KHÁCH HÀNG */}
//                     <div className="col-lg-6">
//                       <div className="card shadow">
//                         <div className="card-header py-3 bg-light">
//                           <h6 className="m-0 font-weight-bold text-primary">
//                             <i className="fas fa-users mr-2"></i>
//                             Số lượng khách hàng
//                           </h6>
//                         </div>
//                         <div className="card-body">
//                           <div className="row text-center">
//                             <div className="col border-right">
//                               <div className="text-muted small">Hôm nay</div>
//                               <div className="h4 font-weight-bold">{formatNumber(stats.soKhachHang?.homNay || 0)}</div>
//                             </div>
//                             <div className="col">
//                               <div className="text-muted small">Hôm qua</div>
//                               <div className="h4 font-weight-bold">{formatNumber(stats.soKhachHang?.homQua || 0)}</div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* TRẠNG THÁI ĐƠN HÀNG HIỆN TẠI */}
//                   <div className="card shadow mb-4">
//                     <div className="card-header py-3">
//                       <h6 className="m-0 font-weight-bold text-primary">
//                         <i className="fas fa-tasks mr-2"></i>
//                         Trạng thái đơn hàng hiện tại
//                       </h6>
//                     </div>
//                     <div className="card-body">
//                       <div className="row text-center">
//                         {Object.entries(stats.trangThaiDonHang || {}).map(([key, value]) => (
//                           <div key={key} className="col-md-2 col-6 mb-3">
//                             <div className="border rounded p-3 bg-light">
//                               <div className="small text-muted text-capitalize">
//                                 {key.replace(/-/g, " ")}
//                               </div>
//                               <div className="h4 font-weight-bold mb-0">{formatNumber(value)}</div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   {/* TỔNG QUAN TUẦN NÀY - DỮ LIỆU THỰC TỪ API */}
//                   <div className="card shadow mb-4 nice-card">
//                     <div className="card-header py-3 d-flex justify-content-between align-items-center">
//                       <h6 className="m-0 font-weight-bold text-primary">
//                         <i className="fas fa-chart-line mr-2"></i>
//                         Tổng quan tuần này
//                       </h6>
//                       <span className="text-xs text-muted">
//                         <i className="fas fa-clock mr-1"></i>
//                         Cập nhật realtime
//                       </span>
//                     </div>
//                     <div className="card-body">
//                       <div className="row">
//                         {[
//                           {
//                             label: "Doanh thu tuần này",
//                             value: stats.doanhThuTuan?.doanhThu || 0,
//                             isCurrency: true,
//                             percent: 75,
//                             bar: "primary",
//                             trend: "+18% so với tuần trước",
//                             trendClass: "text-success",
//                             icon: "fa-coins",
//                           },
//                           {
//                             label: "Đơn hàng tuần này",
//                             value: stats.doanhThuTuan?.soDon || 0,
//                             isCurrency: false,
//                             percent: 68,
//                             bar: "success",
//                             trend: "+12% so với tuần trước",
//                             trendClass: "text-success",
//                             icon: "fa-shopping-bag",
//                           },
//                           {
//                             label: "Khách hàng tuần này",
//                             value: stats.soKhachHang?.tuanNay || 0,
//                             isCurrency: false,
//                             percent: 62,
//                             bar: "info",
//                             trend: "+8% so với tuần trước",
//                             trendClass: "text-success",
//                             icon: "fa-users",
//                           },
//                         ].map((m, i) => (
//                           <div key={i} className="col-md-4 mb-3">
//                             <div className="border rounded p-3 h-100 soft-card">
//                               <div className="d-flex align-items-center mb-2">
//                                 <div className="kpi-mini-icon mr-2">
//                                   <i className={`fas ${m.icon}`}></i>
//                                 </div>
//                                 <div className="text-xs text-muted font-weight-600">{m.label}</div>
//                               </div>
//                               <div className="h5 mb-2 font-weight-bold text-gray-800">
//                                 {m.isCurrency ? currencyVN(m.value) : formatNumber(m.value)}
//                               </div>
//                               <div className="progress" style={{ height: 8, borderRadius: 10 }}>
//                                 <div
//                                   className={`progress-bar bg-${m.bar}`}
//                                   style={{ width: `${m.percent}%`, borderRadius: 10 }}
//                                 />
//                               </div>
//                               <div className={`text-xs mt-2 ${m.trendClass} font-weight-600`}>
//                                 <i className="fas fa-arrow-up mr-1"></i>
//                                 {m.trend}
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>

//                   {/* Các phần còn lại (hoạt động gần đây, tỉ trọng danh mục, top sản phẩm) */}
//                   <div className="row">
//                     <div className="col-xl-8 col-lg-7">
//                       {/* Hoạt động gần đây */}
//                       <div className="card shadow mb-4 nice-card">
//                         <div className="card-header py-3 d-flex justify-content-between align-items-center">
//                           <h6 className="m-0 font-weight-bold text-primary">
//                             <i className="fas fa-history mr-2"></i>
//                             Hoạt động gần đây
//                           </h6>
//                           <a className="text-xs text-primary" href="#" style={{ textDecoration: "none" }}>
//                             Xem tất cả <i className="fas fa-arrow-right ml-1"></i>
//                           </a>
//                         </div>
//                         <div className="card-body">
//                           {[
//                             { dot: "primary", title: "Đơn #DH-1246", desc: "Khách hàng Nguyễn Duy Cung đã thanh toán", time: "2 phút trước" },
//                             { dot: "success", title: "Nhập kho", desc: "Nhập thêm 50 chiếc iPhone 15 Pro Max", time: "28 phút trước" },
//                             { dot: "info", title: "Tạo tài khoản", desc: "Khách hàng Trần Hải đăng ký mới", time: "1 giờ trước" },
//                             { dot: "warning", title: "Đơn chờ giao", desc: "Còn 3 đơn đang chờ giao", time: "Hôm nay 10:12" },
//                           ].map((t, i) => (
//                             <div key={i} className="timeline-item">
//                               <div className={`timeline-dot bg-${t.dot}`}></div>
//                               <div className="timeline-content">
//                                 <div className="font-weight-semibold">{t.title}</div>
//                                 <div className="text-xs text-muted">{t.desc}</div>
//                                 <div className="text-xxs text-muted mt-1">{t.time}</div>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="col-xl-4 col-lg-5">
//                       {/* Tỉ trọng danh mục */}
//                       <div className="card shadow mb-4 nice-card">
//                         <div className="card-header py-3">
//                           <h6 className="m-0 font-weight-bold text-primary">
//                             <i className="fas fa-pie-chart mr-2"></i>
//                             Tỉ trọng danh mục
//                           </h6>
//                         </div>
//                         <div className="card-body">
//                           {[
//                             { name: "iPhone", pct: 62, bar: "primary" },
//                             { name: "MacBook", pct: 26, bar: "success" },
//                             { name: "Phụ kiện", pct: 12, bar: "info" },
//                           ].map((c, i) => (
//                             <div key={i} className="mb-3">
//                               <div className="d-flex justify-content-between mb-1">
//                                 <span className="small">{c.name}</span>
//                                 <span className="small font-weight-bold">{c.pct}%</span>
//                               </div>
//                               <div className="progress" style={{ height: 8 }}>
//                                 <div className={`progress-bar bg-${c.bar}`} style={{ width: `${c.pct}%` }} />
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* Top sản phẩm hôm nay */}
//                       <div className="card shadow mb-4 nice-card">
//                         <div className="card-header py-3">
//                           <h6 className="m-0 font-weight-bold text-primary">
//                             <i className="fas fa-trophy mr-2"></i>
//                             Top sản phẩm hôm nay
//                           </h6>
//                         </div>
//                         <div className="list-group list-group-flush">
//                           {[
//                             { name: "iPhone 15 Pro Max 256GB", sold: 32 },
//                             { name: 'MacBook Pro 14" M3', sold: 18 },
//                             { name: "AirPods Pro USB-C", sold: 15 },
//                             { name: "Apple Watch Ultra 2", sold: 12 },
//                           ].map((p, idx) => (
//                             <div key={idx} className="list-group-item d-flex align-items-center justify-content-between soft-row">
//                               <div className="d-flex align-items-center">
//                                 <div className="rounded-circle badge-avatar mr-3">
//                                   {p.name.slice(0, 2).toUpperCase()}
//                                 </div>
//                                 <div className="small">{p.name}</div>
//                               </div>
//                               <span className="badge badge-light">
//                                 Đã bán: <b>{p.sold}</b>
//                               </span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="text-center small text-muted mt-4 mb-2">
//                     Copyright © TáoShop 2025
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* CSS giữ nguyên */}
//       <style>{`
//         .kpi-card { border-radius: 16px; transition: all .3s; }
//         .kpi-title { font-size: .75rem; text-transform: uppercase; font-weight:600; }
//         .kpi-value { font-size: 1.4rem; font-weight:700; color:#1f2937; }
//         .nice-card { border-radius: 12px; border:none; overflow:hidden; }
//         .soft-card { border: 1.5px solid rgba(0,0,0,.06); border-radius: 12px; }
//         .timeline-item { position: relative; padding-left: 32px; margin-bottom: 16px; }
//         .timeline-dot { position:absolute; left:8px; top:8px; width:12px; height:12px; border-radius:50%; }
//         .timeline-item::after { content: ""; position:absolute; left:13px; top:20px; bottom:-12px; width:2px; background: rgba(0,0,0,.06); }
//         .badge-avatar { width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700; }
//       `}</style>
//     </div>
//   );
// }

// frontend/src/component/Admin_cmp/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import AdminSidebar from "./sidebar.jsx";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

// Format tiền tệ VNĐ
const currencyVN = (n) => {
  const num = Number(n) || 0;
  return num.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

// Format số
const formatNumber = (n) => {
  const num = Number(n) || 0;
  return num.toLocaleString("vi-VN");
};

// API thống kê
const API_THONGKE = "http://localhost:5000/api/admindonhang/thongke";

export default function AdminDashboard() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dữ liệu thống kê
  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API_THONGKE);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      if (json.success && json.data) {
        setStats(json.data);
      } else {
        setError("Không nhận được dữ liệu hợp lệ từ server");
      }
    } catch (err) {
      console.error("Lỗi kết nối API thống kê:", err);
      setError("Không thể tải dữ liệu thống kê. Vui lòng kiểm tra backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5 * 60 * 1000); // Cập nhật mỗi 5 phút
    return () => clearInterval(interval);
  }, []);

  // 4 KPI chính (Doanh thu hôm qua, hôm nay, tháng, năm)
  const kpis = stats
    ? [
        {
          color: "primary",
          title: "DOANH THU HÔM QUA",
          value: stats.doanhThuNgay?.homQua || 0,
          icon: "fa-wallet",
        },
        {
          color: "success",
          title: "DOANH THU HÔM NAY",
          value: stats.doanhThuNgay?.homNay || 0,
          icon: "fa-calendar-day",
          trend: stats.doanhThuNgay?.tangTruong || 0,
        },
        {
          color: "info",
          title: `DOANH THU THÁNG ${stats.thangHienTai || "?"}`,
          value: stats.doanhThuThang?.doanhThu || 0,
          icon: "fa-calendar-alt",
        },
        {
          color: "warning",
          title: `DOANH THU NĂM ${stats.namHienTai || "?"}`,
          value: stats.doanhThuNam?.doanhThu || 0,
          icon: "fa-calendar",
        },
      ]
    : [
        { color: "primary", title: "DOANH THU HÔM QUA", value: 0, icon: "fa-wallet" },
        { color: "success", title: "DOANH THU HÔM NAY", value: 0, icon: "fa-calendar-day" },
        { color: "info", title: "DOANH THU THÁNG NÀY", value: 0, icon: "fa-calendar-alt" },
        { color: "warning", title: "DOANH THU NĂM NAY", value: 0, icon: "fa-calendar" },
      ];

  // Tính % động cho Tổng quan tuần này (so với mục tiêu tuần)
  const targetDoanhThuTuan = 300000000; 
  const targetDonHangTuan = 200;
  const targetKhachTuan = 180;

  const calculatePercent = (current, target) => {
    if (!target || current === 0) return 0;
    return Math.min(100, Math.round((current / target) * 100));
  };

  const tongQuanTuan = stats
    ? [
        {
          label: "Doanh thu tuần này",
          value: stats.doanhThuTuan?.doanhThu || 0,
          isCurrency: true,
          percent: calculatePercent(stats.doanhThuTuan?.doanhThu || 0, targetDoanhThuTuan),
          bar: "primary",
          trend: "+18% so với tuần trước", 
          trendClass: "text-success",
          icon: "fa-coins",
        },
        {
          label: "Đơn hàng tuần này",
          value: stats.doanhThuTuan?.soDon || 0,
          isCurrency: false,
          percent: calculatePercent(stats.doanhThuTuan?.soDon || 0, targetDonHangTuan),
          bar: "success",
          trend: "+12% so với tuần trước",
          trendClass: "text-success",
          icon: "fa-shopping-bag",
        },
        {
          label: "Khách hàng tuần này",
          value: stats.soKhachHang?.tuanNay || 0,
          isCurrency: false,
          percent: calculatePercent(stats.soKhachHang?.tuanNay || 0, targetKhachTuan),
          bar: "info",
          trend: "+8% so với tuần trước",
          trendClass: "text-success",
          icon: "fa-users",
        },
      ]
    : [
        { label: "Doanh thu tuần này", value: 0, isCurrency: true, percent: 0, bar: "primary", trend: "Chưa có dữ liệu", trendClass: "text-muted", icon: "fa-coins" },
        { label: "Đơn hàng tuần này", value: 0, isCurrency: false, percent: 0, bar: "success", trend: "Chưa có dữ liệu", trendClass: "text-muted", icon: "fa-shopping-bag" },
        { label: "Khách hàng tuần này", value: 0, isCurrency: false, percent: 0, bar: "info", trend: "Chưa có dữ liệu", trendClass: "text-muted", icon: "fa-users" },
      ];

  return (
    <div id="page-top">
      <div id="wrapper">
        <AdminSidebar />

        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            {/* Topbar */}
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <form className="d-none d-sm-inline-block form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control bg-light border-0 small"
                    placeholder="Tìm kiếm..."
                  />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button">
                      <i className="fas fa-search fa-sm"></i>
                    </button>
                  </div>
                </div>
              </form>

              <ul className="navbar-nav ml-auto">
                <li className="nav-item dropdown no-arrow">
                  <button
                    className="nav-link dropdown-toggle btn btn-link"
                    onClick={() => setShowUserMenu((s) => !s)}
                  >
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                      Cao Đức Quý
                    </span>
                    <img
                      className="img-profile rounded-circle"
                      src="img/undraw_profile.svg"
                      alt="profile"
                    />
                  </button>
                  {showUserMenu && (
                    <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in show">
                      <a className="dropdown-item" href="#"><i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i> Cá Nhân</a>
                      <a className="dropdown-item" href="#"><i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i> Cài Đặt</a>
                      <div className="dropdown-divider"></div>
                      <a className="dropdown-item text-danger" href="#"><i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i> Đăng Xuất</a>
                    </div>
                  )}
                </li>
              </ul>
            </nav>

            {/* Nội dung chính */}
            <div className="container-fluid">
              {/* Loading */}
              {loading && (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} />
                  <p className="mt-3">Đang tải dữ liệu thống kê...</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="alert alert-danger text-center py-4">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  <strong>Lỗi:</strong> {error}
                  <button className="btn btn-outline-danger btn-sm ms-3" onClick={fetchStats}>
                    Thử lại
                  </button>
                </div>
              )}

              {/* Dashboard khi có dữ liệu */}
              {!loading && !error && stats && (
                <>
                  {/* 4 Card KPI chính */}
                  <div className="row">
                    {kpis.map((card, i) => (
                      <div key={i} className="col-xl-3 col-md-6 mb-4">
                        <div className={`card border-left-${card.color} shadow h-100 py-2`}>
                          <div className="card-body">
                            <div className="row no-gutters align-items-center">
                              <div className="col mr-2">
                                <div className={`text-xs font-weight-bold text-${card.color} text-uppercase mb-1`}>
                                  {card.title}
                                </div>
                                <div className="h5 mb-0 font-weight-bold text-gray-800">
                                  {currencyVN(card.value)}
                                </div>
                                {card.trend !== undefined && (
                                  <div className="mt-2">
                                    <small className={`font-weight-bold ${card.trend > 0 ? "text-success" : card.trend < 0 ? "text-danger" : "text-muted"}`}>
                                      {card.trend > 0 ? "↑" : card.trend < 0 ? "↓" : "→"} {Math.abs(card.trend)}% so với hôm qua
                                    </small>
                                  </div>
                                )}
                              </div>
                              <div className="col-auto">
                                <i className={`fas ${card.icon} fa-2x text-gray-300`}></i>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Số lượng đơn hàng */}
                  <div className="row mb-4">
                    <div className="col-lg-6">
                      <div className="card shadow">
                        <div className="card-header py-3 bg-light">
                          <h6 className="m-0 font-weight-bold text-primary">
                            <i className="fas fa-shopping-cart mr-2"></i>
                            Số lượng đơn hàng
                          </h6>
                        </div>
                        <div className="card-body">
                          <div className="row text-center">
                            <div className="col border-right">
                              <div className="text-muted small">Hôm nay</div>
                              <div className="h4 font-weight-bold">{formatNumber(stats.soDonHang?.homNay || 0)}</div>
                            </div>
                            <div className="col border-right">
                              <div className="text-muted small">Tháng này</div>
                              <div className="h4 font-weight-bold">{formatNumber(stats.doanhThuThang?.soDon || 0)}</div>
                            </div>
                            <div className="col">
                              <div className="text-muted small">Năm nay</div>
                              <div className="h4 font-weight-bold">{formatNumber(stats.doanhThuNam?.soDon || 0)}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Số lượng khách hàng */}
                    <div className="col-lg-6">
                      <div className="card shadow">
                        <div className="card-header py-3 bg-light">
                          <h6 className="m-0 font-weight-bold text-primary">
                            <i className="fas fa-users mr-2"></i>
                            Số lượng khách hàng
                          </h6>
                        </div>
                        <div className="card-body">
                          <div className="row text-center">
                            <div className="col border-right">
                              <div className="text-muted small">Hôm nay</div>
                              <div className="h4 font-weight-bold">{formatNumber(stats.soKhachHang?.homNay || 0)}</div>
                            </div>
                            <div className="col">
                              <div className="text-muted small">Hôm qua</div>
                              <div className="h4 font-weight-bold">{formatNumber(stats.soKhachHang?.homQua || 0)}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trạng thái đơn hàng hiện tại */}
                  <div className="card shadow mb-4">
                    <div className="card-header py-3">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-tasks mr-2"></i>
                        Trạng thái đơn hàng hiện tại
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row text-center">
                        {Object.entries(stats.trangThaiDonHang || {}).map(([key, value]) => (
                          <div key={key} className="col-md-2 col-6 mb-3">
                            <div className="border rounded p-3 bg-light">
                              <div className="small text-muted text-capitalize">
                                {key.replace(/-/g, " ")}
                              </div>
                              <div className="h4 font-weight-bold mb-0">{formatNumber(value)}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tổng quan tuần này - DỮ LIỆU THỰC + TỶ LỆ ĐỘNG */}
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3 d-flex justify-content-between align-items-center">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-chart-line mr-2"></i>
                        Tổng quan tuần này
                      </h6>
                      <span className="text-xs text-muted">
                        <i className="fas fa-clock mr-1"></i>
                        Cập nhật realtime
                      </span>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        {tongQuanTuan.map((m, i) => (
                          <div key={i} className="col-md-4 mb-3">
                            <div className="border rounded p-3 h-100 soft-card">
                              <div className="d-flex align-items-center mb-2">
                                <div className="kpi-mini-icon mr-2">
                                  <i className={`fas ${m.icon}`}></i>
                                </div>
                                <div className="text-xs text-muted font-weight-600">{m.label}</div>
                              </div>
                              <div className="h5 mb-2 font-weight-bold text-gray-800">
                                {m.isCurrency ? currencyVN(m.value) : formatNumber(m.value)}
                              </div>
                              <div className="progress" style={{ height: 8, borderRadius: 10 }}>
                                <div
                                  className={`progress-bar bg-${m.bar}`}
                                  style={{ width: `${m.percent}%`, borderRadius: 10 }}
                                />
                              </div>
                              <div className={`text-xs mt-2 ${m.trendClass} font-weight-600`}>
                                <i className="fas fa-arrow-up mr-1"></i>
                                {m.trend}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Các phần còn lại (hoạt động gần đây, tỉ trọng danh mục, top sản phẩm) */}
                  <div className="row">
                    <div className="col-xl-8 col-lg-7">
                      {/* Hoạt động gần đây */}
                      <div className="card shadow mb-4 nice-card">
                        <div className="card-header py-3 d-flex justify-content-between align-items-center">
                          <h6 className="m-0 font-weight-bold text-primary">
                            <i className="fas fa-history mr-2"></i>
                            Hoạt động gần đây
                          </h6>
                          <a className="text-xs text-primary" href="#" style={{ textDecoration: "none" }}>
                            Xem tất cả <i className="fas fa-arrow-right ml-1"></i>
                          </a>
                        </div>
                        <div className="card-body">
                          {[
                            { dot: "primary", title: "Đơn #DH-1246", desc: "Khách hàng Nguyễn Duy Cung đã thanh toán", time: "2 phút trước" },
                            { dot: "success", title: "Nhập kho", desc: "Nhập thêm 50 chiếc iPhone 15 Pro Max", time: "28 phút trước" },
                            { dot: "info", title: "Tạo tài khoản", desc: "Khách hàng Trần Hải đăng ký mới", time: "1 giờ trước" },
                            { dot: "warning", title: "Đơn chờ giao", desc: "Còn 3 đơn đang chờ giao", time: "Hôm nay 10:12" },
                          ].map((t, i) => (
                            <div key={i} className="timeline-item">
                              <div className={`timeline-dot bg-${t.dot}`}></div>
                              <div className="timeline-content">
                                <div className="font-weight-semibold">{t.title}</div>
                                <div className="text-xs text-muted">{t.desc}</div>
                                <div className="text-xxs text-muted mt-1">{t.time}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-xl-4 col-lg-5">
                      {/* Tỉ trọng danh mục */}
                      <div className="card shadow mb-4 nice-card">
                        <div className="card-header py-3">
                          <h6 className="m-0 font-weight-bold text-primary">
                            <i className="fas fa-pie-chart mr-2"></i>
                            Tỉ trọng danh mục
                          </h6>
                        </div>
                        <div className="card-body">
                          {[
                            { name: "iPhone", pct: 62, bar: "primary" },
                            { name: "MacBook", pct: 26, bar: "success" },
                            { name: "Phụ kiện", pct: 12, bar: "info" },
                          ].map((c, i) => (
                            <div key={i} className="mb-3">
                              <div className="d-flex justify-content-between mb-1">
                                <span className="small">{c.name}</span>
                                <span className="small font-weight-bold">{c.pct}%</span>
                              </div>
                              <div className="progress" style={{ height: 8 }}>
                                <div className={`progress-bar bg-${c.bar}`} style={{ width: `${c.pct}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Top sản phẩm hôm nay */}
                      <div className="card shadow mb-4 nice-card">
                        <div className="card-header py-3">
                          <h6 className="m-0 font-weight-bold text-primary">
                            <i className="fas fa-trophy mr-2"></i>
                            Top sản phẩm hôm nay
                          </h6>
                        </div>
                        <div className="list-group list-group-flush">
                          {[
                            { name: "iPhone 15 Pro Max 256GB", sold: 32 },
                            { name: 'MacBook Pro 14" M3', sold: 18 },
                            { name: "AirPods Pro USB-C", sold: 15 },
                            { name: "Apple Watch Ultra 2", sold: 12 },
                          ].map((p, idx) => (
                            <div key={idx} className="list-group-item d-flex align-items-center justify-content-between soft-row">
                              <div className="d-flex align-items-center">
                                <div className="rounded-circle badge-avatar mr-3">
                                  {p.name.slice(0, 2).toUpperCase()}
                                </div>
                                <div className="small">{p.name}</div>
                              </div>
                              <span className="badge badge-light">
                                Đã bán: <b>{p.sold}</b>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center small text-muted mt-4 mb-2">
                    Copyright © TáoShop 2025
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CSS giữ nguyên */}
      <style>{`
        .kpi-card { border-radius: 16px; transition: all .3s; }
        .kpi-title { font-size: .75rem; text-transform: uppercase; font-weight:600; }
        .kpi-value { font-size: 1.4rem; font-weight:700; color:#1f2937; }
        .nice-card { border-radius: 12px; border:none; overflow:hidden; }
        .soft-card { border: 1.5px solid rgba(0,0,0,.06); border-radius: 12px; }
        .timeline-item { position: relative; padding-left: 32px; margin-bottom: 16px; }
        .timeline-dot { position:absolute; left:8px; top:8px; width:12px; height:12px; border-radius:50%; }
        .timeline-item::after { content: ""; position:absolute; left:13px; top:20px; bottom:-12px; width:2px; background: rgba(0,0,0,.06); }
        .badge-avatar { width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700; }
      `}</style>
    </div>
  );
}