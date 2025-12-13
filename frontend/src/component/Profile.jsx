// // // /* eslint-disable no-unused-vars */
// // // import React, { useState, useEffect } from "react";
// // // import "bootstrap/dist/css/bootstrap.min.css";

// // // const TOP_OFFSET = 190;
// // // const ORDERS_PER_PAGE = 10;

// // // // ==== HELPER FORMAT ==========================
// // // const formatCurrency = (value) => {
// // //   if (value === null || value === undefined) return "0";
// // //   const num = Number(value);
// // //   if (Number.isNaN(num)) return String(value);
// // //   return num.toLocaleString("vi-VN");
// // // };

// // // const formatDateTime = (value) => {
// // //   if (!value) return "";
// // //   const d = new Date(value);
// // //   if (Number.isNaN(d.getTime())) return String(value);
// // //   return d.toLocaleString("vi-VN");
// // // };

// // // const mapOrderStatus = (trangThai) => {
// // //   if (!trangThai) return "";
// // //   const s = trangThai.toLowerCase();
// // //   if (s === "hoan-thanh" || s === "hoanthanh") return "Hoàn thành";
// // //   if (s === "da-xac-nhan" || s === "daxacnhan") return "Đã xác nhận";
// // //   if (s === "dang-chuan-bi" || s === "dangchuanbi") return "Đang chuẩn bị";
// // //   if (s === "dang-giao" || s === "danggiao") return "Đang giao";
// // //   if (s === "cho-xac-nhan" || s === "choxacnhan") return "Chờ xác nhận";
// // //   if (s === "da-huy" || s === "dahuy" || s === "huy") return "Đã huỷ";
// // //   return trangThai;
// // // };

// // // const mapPaymentStatus = (trangThaiThanhToan) => {
// // //   if (!trangThaiThanhToan) return "";
// // //   const s = trangThaiThanhToan.toLowerCase();
// // //   if (s === "da-thanh-toan" || s === "dathanhtoan") return "Đã thanh toán";
// // //   if (s === "chua-thanh-toan" || s === "chuathanhtoan") return "Chưa thanh toán";
// // //   if (s === "cho-xac-nhan-chuyen-khoan" || s === "choxacnhanchuyenkhoan")
// // //     return "Chờ xác nhận chuyển khoản";
// // //   if (s === "da-hoan-tien" || s === "dahoantien") return "Đã hoàn tiền";
// // //   return trangThaiThanhToan;
// // // };

// // // const normalizeOrder = (raw) => {
// // //   const id = raw._id;
// // //   const code = raw.maDonHang || id;
// // //   const userId =
// // //     typeof raw.user === "string"
// // //       ? raw.user
// // //       : raw.user && typeof raw.user === "object"
// // //       ? raw.user._id
// // //       : "";
// // //   const total = raw.tongTien || 0;
// // //   const statusLabel = mapOrderStatus(raw.trangThai);
// // //   const paymentStatusLabel = mapPaymentStatus(
// // //     raw.trangThaiThanhToan || raw.thanhToan || raw.trangThaiThanhToanDonHang
// // //   );
// // //   const orderDate = formatDateTime(raw.createdAt);

// // //   const items = (raw.items || []).map((item, idx) => {
// // //     const name =
// // //       item.tenSanPham ||
// // //       item.name ||
// // //       item.productName ||
// // //       item.title ||
// // //       `Sản phẩm ${idx + 1}`;
// // //     const qty = item.soLuong || item.quantity || item.qty || 1;
// // //     const price = item.giaBan || item.price || 0;

// // //     return {
// // //       name,
// // //       qty,
// // //       price,
// // //       lineTotal: item.thanhTien || price * qty,
// // //     };
// // //   });

// // //   return {
// // //     raw,
// // //     id,
// // //     code,
// // //     userId,
// // //     total,
// // //     status: statusLabel,
// // //     statusRaw: raw.trangThai,
// // //     paymentStatus: paymentStatusLabel,
// // //     paymentStatusRaw:
// // //       raw.trangThaiThanhToan || raw.thanhToan || raw.trangThaiThanhToanDonHang,
// // //     orderDate,
// // //     items,
// // //   };
// // // };

// // // // ================================================================
// // // const UserProfileForm = () => {
// // //   const [activeTab, setActiveTab] = useState("profile");
// // //   const [formData, setFormData] = useState({
// // //     lastName: "", firstName: "", name: "", email: "", phoneNumber: "", address: "",
// // //   });
// // //   const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "" });
// // //   const [loading, setLoading] = useState(true);
// // //   const [orders, setOrders] = useState([]);
// // //   const [expandedOrderId, setExpandedOrderId] = useState(null);
// // //   const [reviewData, setReviewData] = useState({ rating: 5, comment: "" });
// // //   const [activeStatusTab, setActiveStatusTab] = useState("all");
// // //   const [currentPage, setCurrentPage] = useState(1);

// // //   // Modal hủy đơn
// // //   const [showCancelModal, setShowCancelModal] = useState(false);
// // //   const [orderToCancel, setOrderToCancel] = useState(null);

// // //   // Toast hủy thành công (góc phải dưới)
// // //   const [showSuccessToast, setShowSuccessToast] = useState(false);

// // //   useEffect(() => {
// // //     const localUser = JSON.parse(localStorage.getItem("user"));
// // //     if (!localUser || !localUser._id) {
// // //       setLoading(false);
// // //       return;
// // //     }

// // //     const fetchUser = async () => {
// // //       try {
// // //         const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`);
// // //         const data = await res.json();
// // //         if (data.success && data.data) {
// // //           setFormData({
// // //             lastName: data.data.lastName || "",
// // //             firstName: data.data.firstName || "",
// // //             name: data.data.name || "",
// // //             email: data.data.email || "",
// // //             phoneNumber: data.data.phoneNumber || "",
// // //             address: data.data.address || "",
// // //           });
// // //         }
// // //       } catch (err) { console.error(err); }
// // //     };

// // //     const fetchOrders = async () => {
// // //       try {
// // //         const res = await fetch("http://localhost:5000/api/admindonhang");
// // //         const data = await res.json();
// // //         let allOrders = Array.isArray(data) ? data : (data.data || []);
// // //         const normalized = allOrders.map(normalizeOrder);
// // //         const userOrders = normalized.filter(o => o.userId === localUser._id);
// // //         setOrders(userOrders);
// // //       } catch (err) { console.error(err); }
// // //     };

// // //     Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
// // //   }, []);

// // //   useEffect(() => {
// // //     setCurrentPage(1);
// // //     setExpandedOrderId(null);
// // //   }, [activeStatusTab]);

// // //   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   const handlePasswordChange = (e) => setPasswordData({ ...passwordData, [e.target.name]: e.target.value });

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const localUser = JSON.parse(localStorage.getItem("user"));
// // //     if (!localUser?._id) return alert("Không tìm thấy thông tin người dùng!");

// // //     try {
// // //       const res = await fetch(`http://localhost:5000/api/users/update/${localUser._id}`, {
// // //         method: "PUT",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify(formData),
// // //       });
// // //       const data = await res.json();
// // //       if (data.success) {
// // //         alert("Cập nhật hồ sơ thành công!");
// // //         localStorage.setItem("user", JSON.stringify(data.data));
// // //       } else alert("Cập nhật thất bại: " + data.message);
// // //     } catch (error) { alert("Có lỗi xảy ra!"); }
// // //   };

// // //   const handlePasswordSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const localUser = JSON.parse(localStorage.getItem("user"));
// // //     if (!passwordData.currentPassword || !passwordData.newPassword) return alert("Vui lòng nhập đầy đủ!");

// // //     try {
// // //       const res = await fetch(`http://localhost:5000/api/users/change-password/${localUser._id}`, {
// // //         method: "PUT",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify(passwordData),
// // //       });
// // //       const data = await res.json();
// // //       if (data.success) {
// // //         alert("Đổi mật khẩu thành công!");
// // //         setPasswordData({ currentPassword: "", newPassword: "" });
// // //       } else alert(data.message);
// // //     } catch (error) { alert("Có lỗi xảy ra!"); }
// // //   };

// // //   const toggleOrderDetail = (orderId) => {
// // //     setExpandedOrderId(prev => (prev === orderId ? null : orderId));
// // //     setReviewData({ rating: 5, comment: "" });
// // //   };

// // //   const handleReviewChange = (field, value) => {
// // //     setReviewData(prev => ({ ...prev, [field]: value }));
// // //   };

// // //   const handleSubmitReview = (e) => {
// // //     e.preventDefault();
// // //     const order = orders.find(o => o.id === expandedOrderId);
// // //     alert(`Đã gửi đánh giá cho đơn ${order.code}\nSao: ${reviewData.rating}\nNội dung: ${reviewData.comment}`);
// // //     setReviewData({ rating: 5, comment: "" });
// // //   };

// // //   // === HỦY ĐƠN HÀNG + TOAST GÓC PHẢI DƯỚI ===
// // //   const openCancelModal = (order) => {
// // //     setOrderToCancel(order);
// // //     setShowCancelModal(true);
// // //   };

// // //   const confirmCancelOrder = async () => {
// // //     if (!orderToCancel) return;

// // //     try {
// // //       const res = await fetch(`http://localhost:5000/api/admindonhang/${orderToCancel.id}`, {
// // //         method: "PUT",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ trangThai: "da-huy" })
// // //       });

// // //       const data = await res.json();

// // //       if (data.success) {
// // //         setOrders(prev => prev.map(o =>
// // //           o.id === orderToCancel.id
// // //             ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" }
// // //             : o
// // //         ));

// // //         setExpandedOrderId(null);

// // //         // HIỆN TOAST GÓC PHẢI DƯỚI
// // //         setShowSuccessToast(true);
// // //         setTimeout(() => setShowSuccessToast(false), 3000);
// // //       } else {
// // //         alert("Hủy đơn thất bại: " + (data.message || "Lỗi không xác định"));
// // //       }
// // //     } catch (err) {
// // //       alert("Lỗi hệ thống khi hủy đơn!");
// // //       console.error(err);
// // //     } finally {
// // //       setShowCancelModal(false);
// // //       setOrderToCancel(null);
// // //     }
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
// // //         <div className="spinner-border text-danger" role="status"></div>
// // //         <p className="mt-2">Đang tải thông tin...</p>
// // //       </div>
// // //     );
// // //   }

// // //   // ==== CHIP TRẠNG THÁI ===
// // //   const renderOrderStatusChip = (status) => {
// // //     const s = (status || "").toLowerCase();
// // //     let bg = "#ee4d2d", color = "#fff";
// // //     if (s.includes("hoàn thành")) bg = "#28a745";
// // //     else if (s.includes("huỷ") || s.includes("hủy")) bg = "#6c757d";
// // //     else if (s.includes("chờ xác nhận")) { bg = "#fd9725"; color = "#fff"; }
// // //     return (
// // //       <span style={{
// // //         display: "inline-flex", alignItems: "center", gap: 6,
// // //         padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem",
// // //         fontWeight: 600, backgroundColor: bg, color
// // //       }}>
// // //         {status}
// // //       </span>
// // //     );
// // //   };

// // //   const renderPaymentStatusChip = (status) => {
// // //     const s = (status || "").toLowerCase();
// // //     let bg = "#ee4d2d", color = "#fff";
// // //     if (s.includes("đã thanh toán")) bg = "#28a745";
// // //     else if (s.includes("chưa thanh toán") || s.includes("hoàn tiền")) bg = "#dc3545";
// // //     else if (s.includes("chờ xác nhận")) bg = "#fd9725";
// // //     return (
// // //       <span style={{
// // //         display: "inline-flex", alignItems: "center", gap: 6,
// // //         padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem",
// // //         fontWeight: 600, backgroundColor: bg, color
// // //       }}>
// // //         {status}
// // //       </span>
// // //     );
// // //   };

// // //   // ==== TAB PROFILE (giữ nguyên) ====
// // //   const renderProfileTab = () => (
// // //     <div className="card border-0 shadow-lg" style={{ borderRadius: 18, overflow: "hidden" }}>
// // //       <div className="d-flex align-items-center justify-content-between px-4 py-3" style={{ background: "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)", color: "#fff" }}>
// // //         <div className="d-flex align-items-center gap-3">
// // //           <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
// // //             <i className="bi bi-person-fill fs-3"></i>
// // //           </div>
// // //           <div>
// // //             <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
// // //             <small className="opacity-75">Quản lý thông tin cá nhân và bảo mật tài khoản</small>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       <div className="card-body p-4 p-lg-5">
// // //         <div className="row g-4">
// // //           <div className="col-lg-6 border-end">
// // //             <h6 className="fw-semibold mb-3 text-uppercase text-muted">Thông tin cá nhân</h6>
// // //             <form onSubmit={handleSubmit}>
// // //               <div className="mb-3">
// // //                 <label className="form-label fw-semibold">Tên đăng nhập</label>
// // //                 <input type="text" className="form-control form-control-lg" name="name" value={formData.name} onChange={handleChange} placeholder="Nhập tên đăng nhập" />
// // //               </div>
// // //               <div className="row g-3 mb-3">
// // //                 <div className="col-md-6">
// // //                   <label className="form-label fw-semibold">Họ</label>
// // //                   <input type="text" className="form-control form-control-lg" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Nhập họ" />
// // //                 </div>
// // //                 <div className="col-md-6">
// // //                   <label className="form-label fw-semibold">Tên</label>
// // //                   <input type="text" className="form-control form-control-lg" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Nhập tên" />
// // //                 </div>
// // //               </div>
// // //               <div className="mb-3">
// // //                 <label className="form-label fw-semibold">Email</label>
// // //                 <input type="email" className="form-control form-control-lg" name="email" value={formData.email} onChange={handleChange} placeholder="Nhập địa chỉ email" />
// // //                 <small className="text-muted">Dùng để nhận thông tin đơn hàng và khôi phục mật khẩu.</small>
// // //               </div>
// // //               <div className="mb-3">
// // //                 <label className="form-label fw-semibold">Số điện thoại</label>
// // //                 <input type="text" className="form-control form-control-lg" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Nhập số điện thoại" />
// // //               </div>
// // //               <div className="mb-3">
// // //                 <label className="form-label fw-semibold">Địa chỉ</label>
// // //                 <textarea className="form-control form-control-lg" name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Nhập địa chỉ nhận hàng của bạn" />
// // //               </div>
// // //               <div className="text-end mt-3">
// // //                 <button type="submit" className="btn btn-lg rounded-pill px-5 text-white" style={{ backgroundColor: "#f6891a", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(246,137,26,0.35)" }}>
// // //                   <i className="bi bi-save me-2"></i> Lưu thay đổi
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>

// // //           <div className="col-lg-6">
// // //             <h6 className="fw-semibold mb-3 text-uppercase text-muted">Bảo mật & mật khẩu</h6>
// // //             <div className="mb-4 p-3 rounded-4" style={{ background: "linear-gradient(135deg, #ffe5e7 0%, #ffecef 40%, #ffe1e3 100%)" }}>
// // //               <h5 className="fw-semibold mb-2">Bảo mật tài khoản</h5>
// // //               <p className="mb-2 text-muted small">Đổi mật khẩu thường xuyên giúp tài khoản của bạn an toàn hơn.</p>
// // //             </div>
// // //             <form onSubmit={handlePasswordSubmit}>
// // //               <div className="mb-3">
// // //                 <label className="form-label fw-semibold">Mật khẩu hiện tại</label>
// // //                 <input type="password" className="form-control form-control-lg" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} placeholder="Nhập mật khẩu hiện tại" />
// // //               </div>
// // //               <div className="mb-4">
// // //                 <label className="form-label fw-semibold">Mật khẩu mới</label>
// // //                 <input type="password" className="form-control form-control-lg" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} placeholder="Nhập mật khẩu mới" />
// // //               </div>
// // //               <div className="text-end">
// // //                 <button type="submit" className="btn btn-lg rounded-pill px-5 text-white" style={{ backgroundColor: "#dc3545", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(220,53,69,0.35)" }}>
// // //                   <i className="bi bi-shield-lock me-2"></i> Đổi mật khẩu
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );

// // //   // ==== TAB ĐƠN HÀNG + TOAST GÓC PHẢI DƯỚI ===
// // //   const renderOrdersTab = () => {
// // //     const groupedOrders = {
// // //       all: orders,
// // //       "Chờ xác nhận": orders.filter(o => o.status === "Chờ xác nhận"),
// // //       "Đang chuẩn bị": orders.filter(o => ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)),
// // //       "Đang giao": orders.filter(o => o.status === "Đang giao"),
// // //       "Hoàn thành": orders.filter(o => o.status === "Hoàn thành"),
// // //       "Đã huỷ": orders.filter(o => o.status === "Đã huỷ"),
// // //     };

// // //     const statusTabs = [
// // //       { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
// // //       { key: "Chờ xác nhận", label: "Chờ xác nhận", icon: "bi-hourglass-split", count: groupedOrders["Chờ xác nhận"].length },
// // //       { key: "Đang chuẩn bị", label: "Chuẩn bị hàng", icon: "bi-box-seam", count: groupedOrders["Đang chuẩn bị"].length },
// // //       { key: "Đang giao", label: "Đang giao", icon: "bi-truck", count: groupedOrders["Đang giao"].length },
// // //       { key: "Hoàn thành", label: "Hoàn thành", icon: "bi-check-circle-fill", count: groupedOrders["Hoàn thành"].length },
// // //       { key: "Đã huỷ", label: "Đã huỷ", icon: "bi-x-circle-fill", count: groupedOrders["Đã huỷ"].length },
// // //     ];

// // //     const currentOrdersAll = groupedOrders[activeStatusTab] || [];
// // //     const totalItems = currentOrdersAll.length;
// // //     const totalPages = Math.ceil(totalItems / ORDERS_PER_PAGE);
// // //     const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
// // //     const currentOrders = currentOrdersAll.slice(startIndex, startIndex + ORDERS_PER_PAGE);

// // //     return (
// // //       <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
// // //         {/* Header đỏ */}
// // //         <div className="px-4 py-3 d-flex align-items-center justify-content-between" style={{ background: "#ee4d2d", color: "#fff" }}>
// // //           <div className="d-flex align-items-center gap-3">
// // //             <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
// // //               <i className="bi bi-bag-check-fill fs-3"></i>
// // //             </div>
// // //             <div>
// // //               <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
// // //               <small className="opacity-75">Xem lại các đơn đã mua và trạng thái giao hàng</small>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Tabs trạng thái */}
// // //         <div className="border-bottom bg-white">
// // //           <div className="nav nav-pills flex-row overflow-x-auto px-4 pt-3" style={{ scrollbarWidth: "none" }}>
// // //             {statusTabs.map((tab) => (
// // //               <button
// // //                 key={tab.key}
// // //                 className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
// // //                   activeStatusTab === tab.key ? "bg-danger text-white shadow-sm" : "text-muted bg-light border"
// // //                 }`}
// // //                 style={{ whiteSpace: "nowrap", fontSize: "0.9rem", fontWeight: 600 }}
// // //                 onClick={() => setActiveStatusTab(tab.key)}
// // //               >
// // //                 <i className={`bi ${tab.icon}`}></i>
// // //                 {tab.label}
// // //                 {tab.count > 0 && (
// // //                   <span className="badge rounded-pill ms-Usd" style={{
// // //                     backgroundColor: activeStatusTab === tab.key ? "rgba(255,255,255,0.3)" : "#ee4d2d",
// // //                     fontSize: "0.65rem"
// // //                   }}>
// // //                     {tab.count}
// // //                   </span>
// // //                 )}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         </div>

// // //         <div className="card-body p-4 p-lg-5">
// // //           {currentOrders.length === 0 ? (
// // //             <div className="text-center py-5">
// // //               <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
// // //               <p className="mt-3 text-muted">
// // //                 {activeStatusTab === "all" ? "Chưa có đơn hàng nào." : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
// // //               </p>
// // //             </div>
// // //           ) : (
// // //             <>
// // //               <div className="table-responsive rounded-4 shadow-sm">
// // //                 <table className="table mb-0 align-middle">
// // //                   <thead style={{ backgroundColor: "#fdf4f3" }}>
// // //                     <tr>
// // //                       <th>Mã đơn hàng</th>
// // //                       <th>Ngày đặt</th>
// // //                       <th>Tổng tiền</th>
// // //                       <th>Trạng thái đơn hàng</th>
// // //                       <th>Trạng thái thanh toán</th>
// // //                       <th className="text-center">Thao tác</th>
// // //                     </tr>
// // //                   </thead>
// // //                   <tbody>
// // //                     {currentOrders.map((order) => (
// // //                       <React.Fragment key={order.id}>
// // //                         <tr style={{ backgroundColor: expandedOrderId === order.id ? "#fff8f7" : "transparent" }}>
// // //                           <td className="fw-semibold text-danger">{order.code}</td>
// // //                           <td>{order.orderDate}</td>
// // //                           <td className="text-danger fw-bold">{formatCurrency(order.total)} đ</td>
// // //                           <td>{renderOrderStatusChip(order.status)}</td>
// // //                           <td>{renderPaymentStatusChip(order.paymentStatus)}</td>
// // //                           <td className="text-center">
// // //                             <button
// // //                               className="btn btn-sm btn-outline-danger rounded-pill px-3"
// // //                               onClick={() => toggleOrderDetail(order.id)}
// // //                             >
// // //                               <i className={`bi ${expandedOrderId === order.id ? "bi-chevron-up" : "bi-chevron-down"} me-1`}></i>
// // //                               {expandedOrderId === order.id ? "Ẩn" : "Chi tiết"}
// // //                             </button>
// // //                           </td>
// // //                         </tr>

// // //                         {expandedOrderId === order.id && (
// // //                           <tr>
// // //                             <td colSpan="6" className="p-0 bg-white">
// // //                               <div className="p-4 border-top border-danger">
// // //                                 <div className="row g-4">
// // //                                   <div className="col-lg-8">
// // //                                     <h6 className="fw-semibold mb-3 text-danger">Sản phẩm trong đơn</h6>
// // //                                     <div className="bg-white rounded-3 shadow-sm">
// // //                                       <table className="table mb-0">
// // //                                         <thead className="table-light">
// // //                                           <tr>
// // //                                             <th>Sản phẩm</th>
// // //                                             <th className="text-center">SL</th>
// // //                                             <th className="text-end">Thành tiền</th>
// // //                                           </tr>
// // //                                         </thead>
// // //                                         <tbody>
// // //                                           {order.items.map((item, idx) => (
// // //                                             <tr key={idx}>
// // //                                               <td className="fw-medium">{item.name}</td>
// // //                                               <td className="text-center text-muted">x{item.qty}</td>
// // //                                               <td className="text-end text-danger">{formatCurrency(item.lineTotal)} đ</td>
// // //                                             </tr>
// // //                                           ))}
// // //                                           <tr className="table-danger text-white">
// // //                                             <td colSpan="2" className="text-end fw-bold">Tổng cộng:</td>
// // //                                             <td className="text-end fw-bold">{formatCurrency(order.total)} đ</td>
// // //                                           </tr>
// // //                                         </tbody>
// // //                                       </table>
// // //                                     </div>
// // //                                   </div>

// // //                                   <div className="col-lg-4">
// // //                                     <div className="d-grid gap-3">
// // //                                       {/* NÚT HỦY THEO TRẠNG THÁI */}
// // //                                       {order.status === "Đã huỷ" ? (
// // //                                         <button className="btn btn-secondary rounded-pill" disabled>
// // //                                           <i className="bi bi-x-circle-fill me-2"></i>Đã hủy
// // //                                         </button>
// // //                                       ) : order.status === "Hoàn thành" ? (
// // //                                         <button className="btn btn-secondary rounded-pill" disabled>
// // //                                           <i className="bi bi-lock-fill me-2"></i>Không thể hủy
// // //                                         </button>
// // //                                       ) : (
// // //                                         <button
// // //                                           className="btn btn-outline-danger rounded-pill"
// // //                                           onClick={() => openCancelModal(order)}
// // //                                         >
// // //                                           <i className="bi bi-x-circle me-2"></i>Hủy đơn hàng
// // //                                         </button>
// // //                                       )}

// // //                                       {/* ĐÁNH GIÁ – NGÔI SAO ĐẸP */}
// // //                                       <div>
// // //                                         <h6 className="fw-semibold mb-3 text-danger">Đánh giá đơn hàng</h6>
// // //                                         <form onSubmit={handleSubmitReview}>
// // //                                           <div className="mb-3">
// // //                                             <label className="form-label small text-muted">Mức độ hài lòng</label>
// // //                                             <div className="d-flex gap-3 justify-content-center">
// // //                                               {[1, 2, 3, 4, 5].map((star) => (
// // //                                                 <button
// // //                                                   key={star}
// // //                                                   type="button"
// // //                                                   className="btn p-0 border-0"
// // //                                                   style={{
// // //                                                     fontSize: "2.5rem",
// // //                                                     color: reviewData.rating >= star ? "#ffc107" : "#e9ecef",
// // //                                                     background: "none",
// // //                                                     outline: "none",
// // //                                                     boxShadow: "none",
// // //                                                     transition: "all 0.2s"
// // //                                                   }}
// // //                                                   onClick={() => handleReviewChange("rating", star)}
// // //                                                   onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.2)"}
// // //                                                   onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
// // //                                                 >
// // //                                                   ★
// // //                                                 </button>
// // //                                               ))}
// // //                                             </div>
// // //                                           </div>
// // //                                           <div className="mb-3">
// // //                                             <textarea
// // //                                               className="form-control form-control-sm"
// // //                                               rows="3"
// // //                                               placeholder="Chia sẻ trải nghiệm của bạn..."
// // //                                               value={reviewData.comment}
// // //                                               onChange={(e) => handleReviewChange("comment", e.target.value)}
// // //                                             />
// // //                                           </div>
// // //                                           <button type="submit" className="btn btn-danger btn-sm w-100 rounded-pill">
// // //                                             Gửi đánh giá
// // //                                           </button>
// // //                                         </form>
// // //                                       </div>
// // //                                     </div>
// // //                                   </div>
// // //                                 </div>
// // //                               </div>
// // //                             </td>
// // //                           </tr>
// // //                         )}
// // //                       </React.Fragment>
// // //                     ))}
// // //                   </tbody>
// // //                 </table>
// // //               </div>

// // //               {/* PHÂN TRANG */}
// // //               {totalPages > 1 && (
// // //                 <div className="d-flex justify-content-center mt-5">
// // //                   <nav>
// // //                     <ul className="pagination pagination-lg">
// // //                       <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
// // //                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
// // //                           <i className="bi bi-chevron-left"></i>
// // //                         </button>
// // //                       </li>
// // //                       {[...Array(totalPages)].map((_, i) => (
// // //                         <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
// // //                           <button
// // //                             className="page-link rounded-pill"
// // //                             style={currentPage === i + 1 ? { backgroundColor: "#ee4d2d", borderColor: "#ee4d2d" } : {}}
// // //                             onClick={() => setCurrentPage(i + 1)}
// // //                           >
// // //                             {i + 1}
// // //                           </button>
// // //                         </li>
// // //                       ))}
// // //                       <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
// // //                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
// // //                           <i className="bi bi-chevron-right"></i>
// // //                         </button>
// // //                       </li>
// // //                     </ul>
// // //                   </nav>
// // //                 </div>
// // //               )}

// // //               {/* TOAST THÀNH CÔNG – GÓC PHẢI DƯỚI */}
// // //               {showSuccessToast && (
// // //                 <div className="position-fixed" style={{ bottom: "20px", right: "20px", zIndex: 9999 }}>
// // //                   <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center animate__animated animate__fadeInUp" style={{ minWidth: "320px" }}>
// // //                     <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
// // //                     <div>
// // //                       <strong className="d-block fs-6">Hủy đơn hàng thành công!</strong>
// // //                       <small>Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"</small>
// // //                     </div>
// // //                     <button
// // //                       type="button"
// // //                       className="btn-close ms-4"
// // //                       onClick={() => setShowSuccessToast(false)}
// // //                     />
// // //                   </div>
// // //                 </div>
// // //               )}

// // //               {/* MODAL XÁC NHẬN HỦY */}
// // //               <div className={`modal fade ${showCancelModal ? "show" : ""}`} style={{ display: showCancelModal ? "block" : "none" }} tabIndex="-1">
// // //                 <div className="modal-dialog modal-dialog-centered">
// // //                   <div className="modal-content border-danger">
// // //                     <div className="modal-header border-0">
// // //                       <h5 className="modal-title text-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>Xác nhận hủy đơn hàng</h5>
// // //                       <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
// // //                     </div>
// // //                     <div className="modal-body">
// // //                       <p>Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này không?</p>
// // //                       {orderToCancel && (
// // //                         <div className="bg-light p-3 rounded">
// // //                           <strong>Mã đơn:</strong> {orderToCancel.code}<br/>
// // //                           <strong>Tổng tiền:</strong> {formatCurrency(orderToCancel.total)} đ
// // //                         </div>
// // //                       )}
// // //                       <small className="text-muted d-block mt-2">Hành động này không thể hoàn tác.</small>
// // //                     </div>
// // //                     <div className="modal-footer border-0">
// // //                       <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>
// // //                         Quay lại
// // //                       </button>
// // //                       <button type="button" className="btn btn-danger rounded-pill px-4" onClick={confirmCancelOrder}>
// // //                         <i className="bi bi-check2 me-2"></i>Xác nhận hủy
// // //                       </button>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //               {showCancelModal && <div className="modal-backdrop fade show"></div>}
// // //             </>
// // //           )}
// // //         </div>
// // //       </div>
// // //     );
// // //   };

// // //   return (
// // //     <div className="profile-page-wrapper" style={{ paddingTop: TOP_OFFSET, paddingBottom: 60, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
// // //       <div className="container" style={{ maxWidth: "100%" }}>
// // //         <div className="row g-4">
// // //           <div className="col-md-3">
// // //             <div className="card border-0 shadow-sm rounded-4 p-3">
// // //               <div className="d-flex align-items-center mb-3">
// // //                 <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 40, height: 40, backgroundColor: "#ffe3c2" }}>
// // //                   <i className="bi bi-person-circle fs-5 text-warning"></i>
// // //                 </div>
// // //                 <div>
// // //                   <div className="fw-semibold">Tài khoản của tôi</div>
// // //                   <small className="text-muted">Quản lý & cài đặt</small>
// // //                 </div>
// // //               </div>
// // //               <hr />
// // //               <button
// // //                 className={`btn w-100 text-start mb-2 rounded-pill py-2 ${activeTab === "profile" ? "btn-warning text-white shadow-sm" : "btn-outline-secondary"}`}
// // //                 onClick={() => { setActiveTab("profile"); setExpandedOrderId(null); }}
// // //               >
// // //                 <i className="bi bi-person-badge me-2"></i> Hồ sơ của tôi
// // //               </button>
// // //               <button
// // //                 className={`btn w-100 text-start rounded-pill py-2 ${activeTab === "orders" ? "btn-danger text-white shadow-sm" : "btn-outline-secondary"}`}
// // //                 onClick={() => { setActiveTab("orders"); setExpandedOrderId(null); }}
// // //               >
// // //                 <i className="bi bi-bag-check me-2"></i> Lịch sử đơn hàng
// // //               </button>
// // //             </div>
// // //           </div>

// // //           <div className="col-md-9">
// // //             {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default UserProfileForm;

// // /* eslint-disable no-unused-vars */
// // import React, { useState, useEffect } from "react";
// // import "bootstrap/dist/css/bootstrap.min.css";

// // const TOP_OFFSET = 190;
// // const ORDERS_PER_PAGE = 10;

// // // ==== HELPER FORMAT ==========================
// // const formatCurrency = (value) => {
// //   if (value === null || value === undefined) return "0";
// //   const num = Number(value);
// //   if (Number.isNaN(num)) return String(value);
// //   return num.toLocaleString("vi-VN");
// // };

// // const formatDateTime = (value) => {
// //   if (!value) return "";
// //   const d = new Date(value);
// //   if (Number.isNaN(d.getTime())) return String(value);
// //   return d.toLocaleString("vi-VN");
// // };

// // const mapOrderStatus = (trangThai) => {
// //   if (!trangThai) return "";
// //   const s = trangThai.toLowerCase();
// //   if (s === "hoan-thanh" || s === "hoanthanh") return "Hoàn thành";
// //   if (s === "da-xac-nhan" || s === "daxacnhan") return "Đã xác nhận";
// //   if (s === "dang-chuan-bi" || s === "dangchuanbi") return "Đang chuẩn bị";
// //   if (s === "dang-giao" || s === "danggiao") return "Đang giao";
// //   if (s === "cho-xac-nhan" || s === "choxacnhan") return "Chờ xác nhận";
// //   if (s === "da-huy" || s === "dahuy" || s === "huy") return "Đã huỷ";
// //   return trangThai;
// // };

// // const mapPaymentStatus = (trangThaiThanhToan) => {
// //   if (!trangThaiThanhToan) return "";
// //   const s = trangThaiThanhToan.toLowerCase();
// //   if (s === "da-thanh-toan" || s === "dathanhtoan") return "Đã thanh toán";
// //   if (s === "chua-thanh-toan" || s === "chuathanhtoan") return "Chưa thanh toán";
// //   if (s.includes("cho-xac-nhan")) return "Chờ xác nhận chuyển khoản";
// //   if (s === "da-hoan-tien" || s === "dahoantien") return "Đã hoàn tiền";
// //   return trangThaiThanhToan;
// // };

// // const normalizeOrder = (raw) => {
// //   const id = raw._id;
// //   const code = raw.maDonHang || id;
// //   const userId = typeof raw.user === "string" ? raw.user : raw.user?._id || "";
// //   const total = raw.tongTien || 0;
// //   const statusLabel = mapOrderStatus(raw.trangThai);
// //   const paymentStatusLabel = mapPaymentStatus(
// //     raw.trangThaiThanhToan || raw.thanhToan || raw.trangThaiThanhToanDonHang
// //   );
// //   const orderDate = formatDateTime(raw.createdAt);

// //   const items = (raw.items || []).map((item, idx) => ({
// //     name: item.tenSanPham || item.name || item.productName || `Sản phẩm ${idx + 1}`,
// //     qty: item.soLuong || item.quantity || 1,
// //     price: item.giaBan || item.price || 0,
// //     lineTotal: item.thanhTien || (item.giaBan || item.price || 0) * (item.soLuong || 1),
// //   }));

// //   return {
// //     raw, id, code, userId, total, status: statusLabel, statusRaw: raw.trangThai,
// //     paymentStatus: paymentStatusLabel,
// //     paymentStatusRaw: raw.trangThaiThanhToan || raw.thanhToan,
// //     orderDate, items,
// //   };
// // };

// // // API tỉnh thành
// // const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// // const UserProfileForm = () => {
// //   const [activeTab, setActiveTab] = useState("profile");
// //   const [loading, setLoading] = useState(true);
// //   const [isEditingAddress, setIsEditingAddress] = useState(false);

// //   const [formData, setFormData] = useState({
// //     lastName: "", firstName: "", name: "", email: "", phoneNumber: "",
// //   });

// //   const [addressData, setAddressData] = useState({
// //     detailAddress: "",
// //     ward: "",
// //     wardCode: "",
// //     district: "",
// //     districtCode: "",
// //     province: "",
// //     provinceCode: "",
// //   });

// //   const [provinces, setProvinces] = useState([]);
// //   const [districts, setDistricts] = useState([]);
// //   const [wards, setWards] = useState([]);

// //   const [orders, setOrders] = useState([]);
// //   const [expandedOrderId, setExpandedOrderId] = useState(null);
// //   const [activeStatusTab, setActiveStatusTab] = useState("all");
// //   const [currentPage, setCurrentPage] = useState(1);

// //   const [showCancelModal, setShowCancelModal] = useState(false);
// //   const [orderToCancel, setOrderToCancel] = useState(null);
// //   const [showSuccessToast, setShowSuccessToast] = useState(false);

// //   // Load tỉnh thành
// //   useEffect(() => {
// //     fetch(PROVINCES_API)
// //       .then(r => r.json())
// //       .then(setProvinces)
// //       .catch(() => console.log("Lỗi tải tỉnh thành"));
// //   }, []);

// //   // Load user + orders
// //   useEffect(() => {
// //     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
// //     if (!localUser?._id) {
// //       setLoading(false);
// //       return;
// //     }

// //     const fetchUser = async () => {
// //       try {
// //         const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`);
// //         const data = await res.json();
// //         if (data.success && data.data) {
// //           const u = data.data;
// //           setFormData({
// //             lastName: u.lastName || "",
// //             firstName: u.firstName || "",
// //             name: u.name || "",
// //             email: u.email || "",
// //             phoneNumber: u.phoneNumber || "",
// //           });
// //           setAddressData({
// //             detailAddress: u.diaChiChiTiet || "",
// //             ward: u.phuongXa || "",
// //             wardCode: u.maPhuongXa || "",
// //             district: u.quanHuyen || "",
// //             districtCode: u.maQuanHuyen || "",
// //             province: u.tinhThanh || "",
// //             provinceCode: u.maTinhThanh || "",
// //           });
// //         }
// //       } catch (err) {
// //         console.error("Lỗi load user:", err);
// //       }
// //     };

// //     const fetchOrders = async () => {
// //       try {
// //         const res = await fetch("http://localhost:5000/api/admindonhang");
// //         const data = await res.json();
// //         const allOrders = Array.isArray(data) ? data : (data.data || []);
// //         const normalized = allOrders.map(normalizeOrder);
// //         const userOrders = normalized.filter(o => o.userId === localUser._id);
// //         setOrders(userOrders);
// //       } catch (err) {
// //         console.error("Lỗi load đơn hàng:", err);
// //       }
// //     };

// //     Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
// //   }, []);

// //   // Tỉnh → Quận → Phường
// //   useEffect(() => {
// //     if (addressData.provinceCode && provinces.length > 0) {
// //       const sel = provinces.find(p => p.Id === addressData.provinceCode);
// //       if (sel) {
// //         setDistricts(sel.Districts || []);
// //         setAddressData(prev => ({
// //           ...prev,
// //           province: sel.Name,
// //           district: "", districtCode: "", ward: "", wardCode: ""
// //         }));
// //       }
// //     }
// //   }, [addressData.provinceCode, provinces]);

// //   useEffect(() => {
// //     if (addressData.districtCode && districts.length > 0) {
// //       const sel = districts.find(d => d.Id === addressData.districtCode);
// //       if (sel) {
// //         setWards(sel.Wards || []);
// //         setAddressData(prev => ({
// //           ...prev,
// //           district: sel.Name,
// //           ward: "", wardCode: ""
// //         }));
// //       }
// //     }
// //   }, [addressData.districtCode, districts]);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleAddressChange = (field, value) => {
// //     setAddressData(prev => ({ ...prev, [field]: value }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
// //     if (!localUser?._id) return alert("Không tìm thấy người dùng!");

// //     const fullAddress = [
// //       addressData.detailAddress,
// //       addressData.ward,
// //       addressData.district,
// //       addressData.province
// //     ].filter(Boolean).join(", ");

// //     const payload = {
// //       ...formData,
// //       diaChiChiTiet: addressData.detailAddress,
// //       phuongXa: addressData.ward,
// //       maPhuongXa: addressData.wardCode,
// //       quanHuyen: addressData.district,
// //       maQuanHuyen: addressData.districtCode,
// //       tinhThanh: addressData.province,
// //       maTinhThanh: addressData.provinceCode,
// //       address: fullAddress,
// //     };

// //     try {
// //       const res = await fetch(`http://localhost:5000/api/users/update/${localUser._id}`, {
// //         method: "PUT",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(payload),
// //       });
// //       const data = await res.json();
// //       if (data.success) {
// //         alert("Cập nhật hồ sơ thành công!");
// //         localStorage.setItem("user", JSON.stringify(data.data));
// //         setIsEditingAddress(false);
// //       } else {
// //         alert("Cập nhật thất bại: " + data.message);
// //       }
// //     } catch (error) {
// //       alert("Có lỗi xảy ra!");
// //     }
// //   };

// //   // Hủy đơn
// //   const openCancelModal = (order) => {
// //     setOrderToCancel(order);
// //     setShowCancelModal(true);
// //   };

// //   const confirmCancelOrder = async () => {
// //     if (!orderToCancel) return;

// //     try {
// //       const res = await fetch(`http://localhost:5000/api/admindonhang/${orderToCancel.id}`, {
// //         method: "PUT",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ trangThai: "da-huy" })
// //       });

// //       const data = await res.json();
// //       if (data.success) {
// //         setOrders(prev => prev.map(o => o.id === orderToCancel.id ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" } : o));
// //         setShowSuccessToast(true);
// //         setTimeout(() => setShowSuccessToast(false), 3000);
// //       }
// //     } catch (err) {
// //       alert("Lỗi hủy đơn!");
// //     } finally {
// //       setShowCancelModal(false);
// //       setOrderToCancel(null);
// //       setExpandedOrderId(null);
// //     }
// //   };

// //   const renderOrderStatusChip = (status) => {
// //     const s = (status || "").toLowerCase();
// //     let bg = "#ee4d2d", color = "#fff";
// //     if (s.includes("hoàn thành")) bg = "#28a745";
// //     else if (s.includes("huỷ")) bg = "#6c757d";
// //     else if (s.includes("chờ xác nhận")) bg = "#fd9725";
// //     return (
// //       <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, backgroundColor: bg, color }}>
// //         {status}
// //       </span>
// //     );
// //   };

// //   const renderPaymentStatusChip = (status) => {
// //     const s = (status || "").toLowerCase();
// //     let bg = "#ee4d2d", color = "#fff";
// //     if (s.includes("đã thanh toán")) bg = "#28a745";
// //     else if (s.includes("chưa thanh toán")) bg = "#dc3545";
// //     else if (s.includes("chờ xác nhận")) bg = "#fd9725";
// //     return (
// //       <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, backgroundColor: bg, color }}>
// //         {status}
// //       </span>
// //     );
// //   };

// //   // === RENDER PROFILE TAB ===
// //   const renderProfileTab = () => (
// //     <div className="card border-0 shadow-lg" style={{ borderRadius: 18, overflow: "hidden" }}>
// //       <div className="d-flex align-items-center justify-content-between px-4 py-3" style={{ background: "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)", color: "#fff" }}>
// //         <div className="d-flex align-items-center gap-3">
// //           <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
// //             <i className="bi bi-person-fill fs-3"></i>
// //           </div>
// //           <div>
// //             <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
// //             <small className="opacity-75">Quản lý thông tin cá nhân và bảo mật tài khoản</small>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="card-body p-4 p-lg-5">
// //         <form onSubmit={handleSubmit}>
// //           <div className="row g-4">
// //             <div className="col-lg-6 border-end">
// //               <h6 className="fw-semibold mb-3 text-uppercase text-muted">Thông tin cá nhân</h6>
// //               <div className="mb-3">
// //                 <label className="form-label fw-semibold">Tên đăng nhập</label>
// //                 <input type="text" className="form-control form-control-lg" name="name" value={formData.name} onChange={handleChange} disabled={!isEditingAddress} />
// //               </div>
// //               <div className="row g-3 mb-3">
// //                 <div className="col-md-6">
// //                   <label className="form-label fw-semibold">Họ</label>
// //                   <input type="text" className="form-control form-control-lg" name="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditingAddress} />
// //                 </div>
// //                 <div className="col-md-6">
// //                   <label className="form-label fw-semibold">Tên</label>
// //                   <input type="text" className="form-control form-control-lg" name="firstName" value={formData.firstName} onChange={handleChange} disabled={!isEditingAddress} />
// //                 </div>
// //               </div>
// //               <div className="mb-3">
// //                 <label className="form-label fw-semibold">Email</label>
// //                 <input type="email" className="form-control form-control-lg" name="email" value={formData.email} onChange={handleChange} disabled={!isEditingAddress} />
// //               </div>
// //               <div className="mb-3">
// //                 <label className="form-label fw-semibold">Số điện thoại</label>
// //                 <input type="text" className="form-control form-control-lg" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} disabled={!isEditingAddress} />
// //               </div>
// //             </div>

// //             <div className="col-lg-6">
// //               <div className="d-flex justify-content-between align-items-center mb-3">
// //                 <h6 className="fw-semibold mb-0 text-uppercase text-muted">Địa chỉ nhận hàng</h6>
// //                 <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setIsEditingAddress(!isEditingAddress)}>
// //                   {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
// //                 </button>
// //               </div>

// //               {isEditingAddress ? (
// //                 <>
// //                   <div className="mb-2">
// //                     <label className="form-label">Tỉnh/Thành phố *</label>
// //                     <select className="form-select form-select-sm" value={addressData.provinceCode} onChange={(e) => {
// //                       const p = provinces.find(x => x.Id === e.target.value);
// //                       handleAddressChange("provinceCode", e.target.value);
// //                       handleAddressChange("province", p?.Name || "");
// //                     }}>
// //                       <option value="">Chọn Tỉnh/Thành phố</option>
// //                       {provinces.map(p => <option key={p.Id} value={p.Id}>{p.Name}</option>)}
// //                     </select>
// //                   </div>

// //                   <div className="mb-2">
// //                     <label className="form-label">Quận/Huyện *</label>
// //                     <select className="form-select form-select-sm" value={addressData.districtCode} onChange={(e) => {
// //                       const d = districts.find(x => x.Id === e.target.value);
// //                       handleAddressChange("districtCode", e.target.value);
// //                       handleAddressChange("district", d?.Name || "");
// //                     }} disabled={!addressData.provinceCode}>
// //                       <option value="">Chọn Quận/Huyện</option>
// //                       {districts.map(d => <option key={d.Id} value={d.Id}>{d.Name}</option>)}
// //                     </select>
// //                   </div>

// //                   <div className="mb-2">
// //                     <label className="form-label">Phường/Xã *</label>
// //                     <select className="form-select form-select-sm" value={addressData.wardCode} onChange={(e) => {
// //                       const w = wards.find(x => x.Id === e.target.value);
// //                       handleAddressChange("wardCode", e.target.value);
// //                       handleAddressChange("ward", w?.Name || "");
// //                     }} disabled={!addressData.districtCode}>
// //                       <option value="">Chọn Phường/Xã</option>
// //                       {wards.map(w => <option key={w.Id} value={w.Id}>{w.Name}</option>)}
// //                     </select>
// //                   </div>

// //                   <div className="mb-3">
// //                     <label className="form-label">Số nhà, tên đường *</label>
// //                     <input type="text" className="form-control form-control-sm" placeholder="Ví dụ: 123 Đường Lê Lợi"
// //                       value={addressData.detailAddress}
// //                       onChange={(e) => handleAddressChange("detailAddress", e.target.value)} />
// //                   </div>
// //                 </>
// //               ) : (
// //                 <div className="bg-light rounded-3 p-3">
// //                   {addressData.province ? (
// //                     <p className="mb-0 small text-muted">
// //                       {addressData.detailAddress && `${addressData.detailAddress}, `}
// //                       {addressData.ward && `${addressData.ward}, `}
// //                       {addressData.district && `${addressData.district}, `}
// //                       {addressData.province}
// //                     </p>
// //                   ) : (
// //                     <p className="text-muted small">Chưa có địa chỉ</p>
// //                   )}
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {isEditingAddress && (
// //             <div className="text-end mt-4">
// //               <button type="submit" className="btn btn-lg rounded-pill px-5 text-white"
// //                 style={{ backgroundColor: "#f6891a", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(246,137,26,0.35)" }}>
// //                 <i className="bi bi-save me-2"></i> Lưu thay đổi
// //               </button>
// //             </div>
// //           )}
// //         </form>
// //       </div>
// //     </div>
// //   );

// //   // === RENDER ORDERS TAB – ĐẦY ĐỦ (đã sửa lỗi cú pháp) ===
// //   const renderOrdersTab = () => {
// //     const groupedOrders = {
// //       all: orders,
// //       "Chờ xác nhận": orders.filter(o => o.status === "Chờ xác nhận"),
// //       "Đang chuẩn bị": orders.filter(o => ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)),
// //       "Đang giao": orders.filter(o => o.status === "Đang giao"),
// //       "Hoàn thành": orders.filter(o => o.status === "Hoàn thành"),
// //       "Đã huỷ": orders.filter(o => o.status === "Đã huỷ"),
// //     };

// //     const statusTabs = [
// //       { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
// //       { key: "Chờ xác nhận", label: "Chờ xác nhận", icon: "bi-hourglass-split", count: groupedOrders["Chờ xác nhận"].length },
// //       { key: "Đang chuẩn bị", label: "Chuẩn bị hàng", icon: "bi-box-seam", count: groupedOrders["Đang chuẩn bị"].length },
// //       { key: "Đang giao", label: "Đang giao", icon: "bi-truck", count: groupedOrders["Đang giao"].length },
// //       { key: "Hoàn thành", label: "Hoàn thành", icon: "bi-check-circle-fill", count: groupedOrders["Hoàn thành"].length },
// //       { key: "Đã huỷ", label: "Đã huỷ", icon: "bi-x-circle-fill", count: groupedOrders["Đã huỷ"].length },
// //     ];

// //     const currentOrdersAll = groupedOrders[activeStatusTab] || [];
// //     const totalPages = Math.ceil(currentOrdersAll.length / ORDERS_PER_PAGE);
// //     const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
// //     const currentOrders = currentOrdersAll.slice(startIndex, startIndex + ORDERS_PER_PAGE);

// //     return (
// //       <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
// //         {/* Header đỏ */}
// //         <div className="px-4 py-3 d-flex align-items-center justify-content-between" style={{ background: "#ee4d2d", color: "#fff" }}>
// //           <div className="d-flex align-items-center gap-3">
// //             <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
// //               <i className="bi bi-bag-check-fill fs-3"></i>
// //             </div>
// //             <div>
// //               <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
// //               <small className="opacity-75">Xem lại các đơn đã mua và trạng thái giao hàng</small>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Tabs trạng thái */}
// //         <div className="border-bottom bg-white">
// //           <div className="nav nav-pills flex-row overflow-x-auto px-4 pt-3" style={{ scrollbarWidth: "none" }}>
// //             {statusTabs.map((tab) => (
// //               <button
// //                 key={tab.key}
// //                 className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
// //                   activeStatusTab === tab.key ? "bg-danger text-white shadow-sm" : "text-muted bg-light border"
// //                 }`}
// //                 style={{ whiteSpace: "nowrap", fontSize: "0.9rem", fontWeight: 600 }}
// //                 onClick={() => {
// //                   setActiveStatusTab(tab.key);
// //                   setCurrentPage(1);
// //                   setExpandedOrderId(null);
// //                 }}
// //               >
// //                 <i className={`bi ${tab.icon}`}></i>
// //                 {tab.label}
// //                 {tab.count > 0 && (
// //                   <span className="badge rounded-pill ms-2" style={{
// //                     backgroundColor: activeStatusTab === tab.key ? "rgba(255,255,255,0.3)" : "#ee4d2d",
// //                     fontSize: "0.65rem"
// //                   }}>
// //                     {tab.count}
// //                   </span>
// //                 )}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Nội dung đơn hàng */}
// //         <div className="card-body p-4 p-lg-5">
// //           {currentOrders.length === 0 ? (
// //             <div className="text-center py-5">
// //               <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
// //               <p className="mt-3 text-muted">
// //                 {activeStatusTab === "all" ? "Chưa có đơn hàng nào." : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
// //               </p>
// //             </div>
// //           ) : (
// //             <>
// //               <div className="table-responsive rounded-4 shadow-sm">
// //                 <table className="table mb-0 align-middle">
// //                   <thead style={{ backgroundColor: "#fdf4f3" }}>
// //                     <tr>
// //                       <th>Mã đơn hàng</th>
// //                       <th>Ngày đặt</th>
// //                       <th>Tổng tiền</th>
// //                       <th>Trạng thái đơn hàng</th>
// //                       <th>Trạng thái thanh toán</th>
// //                       <th className="text-center">Thao tác</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody>
// //                     {currentOrders.map((order) => (
// //                       <React.Fragment key={order.id}>
// //                         <tr style={{ backgroundColor: expandedOrderId === order.id ? "#fff8f7" : "transparent" }}>
// //                           <td className="fw-semibold text-danger">{order.code}</td>
// //                           <td>{order.orderDate}</td>
// //                           <td className="text-danger fw-bold">{formatCurrency(order.total)} đ</td>
// //                           <td>{renderOrderStatusChip(order.status)}</td>
// //                           <td>{renderPaymentStatusChip(order.paymentStatus)}</td>
// //                           <td className="text-center">
// //                             <button
// //                               className="btn btn-sm btn-outline-danger rounded-pill px-3"
// //                               onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
// //                             >
// //                               <i className={`bi ${expandedOrderId === order.id ? "bi-chevron-up" : "bi-chevron-down"} me-1`}></i>
// //                               {expandedOrderId === order.id ? "Ẩn" : "Chi tiết"}
// //                             </button>
// //                           </td>
// //                         </tr>

// //                         {expandedOrderId === order.id && (
// //                           <tr>
// //                             <td colSpan="6" className="p-0 bg-white">
// //                               <div className="p-4 border-top border-danger">
// //                                 <div className="row g-4">
// //                                   <div className="col-lg-8">
// //                                     <h6 className="fw-semibold mb-3 text-danger">Sản phẩm trong đơn</h6>
// //                                     <div className="bg-white rounded-3 shadow-sm">
// //                                       <table className="table mb-0">
// //                                         <thead className="table-light">
// //                                           <tr>
// //                                             <th>Sản phẩm</th>
// //                                             <th className="text-center">SL</th>
// //                                             <th className="text-end">Thành tiền</th>
// //                                           </tr>
// //                                         </thead>
// //                                         <tbody>
// //                                           {order.items.map((item, idx) => (
// //                                             <tr key={idx}>
// //                                               <td className="fw-medium">{item.name}</td>
// //                                               <td className="text-center text-muted">x{item.qty}</td>
// //                                               <td className="text-end text-danger">{formatCurrency(item.lineTotal)} đ</td>
// //                                             </tr>
// //                                           ))}
// //                                           <tr className="table-danger text-white">
// //                                             <td colSpan="2" className="text-end fw-bold">Tổng cộng:</td>
// //                                             <td className="text-end fw-bold">{formatCurrency(order.total)} đ</td>
// //                                           </tr>
// //                                         </tbody>
// //                                       </table>
// //                                     </div>
// //                                   </div>

// //                                   <div className="col-lg-4">
// //                                     <div className="d-grid gap-3">
// //                                       {order.status === "Đã huỷ" ? (
// //                                         <button className="btn btn-secondary rounded-pill" disabled>
// //                                           Đã hủy
// //                                         </button>
// //                                       ) : order.status === "Hoàn thành" ? (
// //                                         <button className="btn btn-secondary rounded-pill" disabled>
// //                                           Không thể hủy
// //                                         </button>
// //                                       ) : (
// //                                         <button
// //                                           className="btn btn-outline-danger rounded-pill"
// //                                           onClick={() => openCancelModal(order)}
// //                                         >
// //                                           Hủy đơn hàng
// //                                         </button>
// //                                       )}
// //                                     </div>
// //                                   </div>
// //                                 </div>
// //                               </div>
// //                             </td>
// //                           </tr>
// //                         )}
// //                       </React.Fragment>
// //                     ))}
// //                   </tbody>
// //                 </table>
// //               </div>

// //               {/* Phân trang */}
// //               {totalPages > 1 && (
// //                 <div className="d-flex justify-content-center mt-5">
// //                   <nav>
// //                     <ul className="pagination pagination-lg">
// //                       <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
// //                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
// //                           Trước
// //                         </button>
// //                       </li>
// //                       {[...Array(totalPages)].map((_, i) => (
// //                         <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
// //                           <button
// //                             className="page-link rounded-pill"
// //                             style={currentPage === i + 1 ? { backgroundColor: "#ee4d2d", borderColor: "#ee4d2d" } : {}}
// //                             onClick={() => setCurrentPage(i + 1)}
// //                           >
// //                             {i + 1}
// //                           </button>
// //                         </li>
// //                       ))}
// //                       <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
// //                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
// //                           Sau
// //                         </button>
// //                       </li>
// //                     </ul>
// //                   </nav>
// //                 </div>
// //               )}

// //               {/* Toast & Modal hủy đơn */}
// //               {showSuccessToast && (
// //                 <div className="position-fixed" style={{ bottom: "20px", right: "20px", zIndex: 9999 }}>
// //                   <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center">
// //                     <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
// //                     <div>
// //                       <strong>Hủy đơn hàng thành công!</strong>
// //                       <small>Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"</small>
// //                     </div>
// //                     <button type="button" className="btn-close ms-4" onClick={() => setShowSuccessToast(false)} />
// //                   </div>
// //                 </div>
// //               )}

// //               <div className={`modal fade ${showCancelModal ? "show" : ""}`} style={{ display: showCancelModal ? "block" : "none" }} tabIndex="-1">
// //                 <div className="modal-dialog modal-dialog-centered">
// //                   <div className="modal-content border-danger">
// //                     <div className="modal-header border-0">
// //                       <h5 className="modal-title text-danger">Xác nhận hủy đơn hàng</h5>
// //                       <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
// //                     </div>
// //                     <div className="modal-body">
// //                       <p>Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này không?</p>
// //                       {orderToCancel && (
// //                         <div className="bg-light p-3 rounded">
// //                           <strong>Mã đơn:</strong> {orderToCancel.code}<br />
// //                           <strong>Tổng tiền:</strong> {formatCurrency(orderToCancel.total)} đ
// //                         </div>
// //                       )}
// //                     </div>
// //                     <div className="modal-footer border-0">
// //                       <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>
// //                         Quay lại
// //                       </button>
// //                       <button type="button" className="btn btn-danger rounded-pill px-4" onClick={confirmCancelOrder}>
// //                         Xác nhận hủy
// //                       </button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //               {showCancelModal && <div className="modal-backdrop fade show"></div>}
// //             </>
// //           )}
// //         </div>
// //       </div>
// //     );
// //   };

// //   if (loading) {
// //     return (
// //       <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
// //         <div className="spinner-border text-danger" role="status"></div>
// //         <p className="mt-2">Đang tải thông tin...</p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <>
// //       <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

// //       <div className="profile-page-wrapper" style={{ paddingTop: TOP_OFFSET, paddingBottom: 60, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
// //         <div className="container" style={{ maxWidth: "100%" }}>
// //           <div className="row g-4">
// //             <div className="col-md-3">
// //               <div className="card border-0 shadow-sm rounded-4 p-3">
// //                 <div className="d-flex align-items-center mb-3">
// //                   <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 40, height: 40, backgroundColor: "#ffe3c2" }}>
// //                     <i className="bi bi-person-circle fs-5 text-warning"></i>
// //                   </div>
// //                   <div>
// //                     <div className="fw-semibold">Tài khoản của tôi</div>
// //                     <small className="text-muted">Quản lý & cài đặt</small>
// //                   </div>
// //                 </div>
// //                 <hr />
// //                 <button
// //                   className={`btn w-100 text-start mb-2 rounded-pill py-2 ${activeTab === "profile" ? "btn-warning text-white shadow-sm" : "btn-outline-secondary"}`}
// //                   onClick={() => { setActiveTab("profile"); setExpandedOrderId(null); }}
// //                 >
// //                   Hồ sơ của tôi
// //                 </button>
// //                 <button
// //                   className={`btn w-100 text-start rounded-pill py-2 ${activeTab === "orders" ? "btn-danger text-white shadow-sm" : "btn-outline-secondary"}`}
// //                   onClick={() => { setActiveTab("orders"); setExpandedOrderId(null); }}
// //                 >
// //                   Lịch sử đơn hàng
// //                 </button>
// //               </div>
// //             </div>

// //             <div className="col-md-9">
// //               {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default UserProfileForm;

// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const TOP_OFFSET = 190;
// const ORDERS_PER_PAGE = 10;

// // ==== HELPER FORMAT ==========================
// const formatCurrency = (value) => {
//   if (value === null || value === undefined) return "0";
//   const num = Number(value);
//   if (Number.isNaN(num)) return String(value);
//   return num.toLocaleString("vi-VN");
// };

// const formatDateTime = (value) => {
//   if (!value) return "";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return String(value);
//   return d.toLocaleString("vi-VN");
// };

// const mapOrderStatus = (trangThai) => {
//   if (!trangThai) return "";
//   const s = trangThai.toLowerCase();
//   if (s.includes("hoan-thanh")) return "Hoàn thành";
//   if (s.includes("da-xac-nhan")) return "Đã xác nhận";
//   if (s.includes("dang-chuan-bi")) return "Đang chuẩn bị";
//   if (s.includes("dang-giao")) return "Đang giao";
//   if (s.includes("cho-xac-nhan")) return "Chờ xác nhận";
//   if (s.includes("huy")) return "Đã huỷ";
//   return trangThai;
// };

// const mapPaymentStatus = (trangThaiThanhToan) => {
//   if (!trangThaiThanhToan) return "";
//   const s = trangThaiThanhToan.toLowerCase();
//   if (s.includes("da-thanh-toan")) return "Đã thanh toán";
//   if (s.includes("chua-thanh-toan")) return "Chưa thanh toán";
//   if (s.includes("cho-xac-nhan")) return "Chờ xác nhận chuyển khoản";
//   if (s.includes("hoan-tien")) return "Đã hoàn tiền";
//   return trangThaiThanhToan;
// };

// const normalizeOrder = (raw) => {
//   const id = raw._id;
//   const code = raw.maDonHang || id;
//   const userId = typeof raw.user === "string" ? raw.user : raw.user?._id || "";
//   const total = raw.tongTien || 0;
//   const statusLabel = mapOrderStatus(raw.trangThai);
//   const paymentStatusLabel = mapPaymentStatus(
//     raw.trangThaiThanhToan || raw.thanhToan
//   );
//   const orderDate = formatDateTime(raw.createdAt);

//   const items = (raw.items || []).map((item, idx) => ({
//     name: item.tenSanPham || item.name || item.productName || `Sản phẩm ${idx + 1}`,
//     qty: item.soLuong || 1,
//     price: item.giaBan || item.price || 0,
//     lineTotal: item.thanhTien || (item.giaBan || item.price || 0) * (item.soLuong || 1),
//   }));

//   return {
//     raw, id, code, userId, total, status: statusLabel, statusRaw: raw.trangThai,
//     paymentStatus: paymentStatusLabel, paymentStatusRaw: raw.trangThaiThanhToan || raw.thanhToan,
//     orderDate, items,
//   };
// };

// // API tỉnh thành
// const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// const UserProfileForm = () => {
//   const [activeTab, setActiveTab] = useState("profile");
//   const [loading, setLoading] = useState(true);
//   const [isEditingAddress, setIsEditingAddress] = useState(false);

//   const [formData, setFormData] = useState({
//     lastName: "", firstName: "", name: "", email: "", phoneNumber: "",
//   });

//   const [addressData, setAddressData] = useState({
//     detailAddress: "",
//     ward: "",
//     wardCode: "",
//     district: "",
//     districtCode: "",
//     province: "",
//     provinceCode: "",
//   });

//   const [provinces, setProvinces] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [wards, setWards] = useState([]);

//   const [orders, setOrders] = useState([]);
//   const [expandedOrderId, setExpandedOrderId] = useState(null);
//   const [activeStatusTab, setActiveStatusTab] = useState("all");
//   const [currentPage, setCurrentPage] = useState(1);

//   const [showCancelModal, setShowCancelModal] = useState(false);
//   const [orderToCancel, setOrderToCancel] = useState(null);
//   const [showSuccessToast, setShowSuccessToast] = useState(false);

//   // Load tỉnh thành
//   useEffect(() => {
//     fetch(PROVINCES_API)
//       .then(r => r.json())
//       .then(setProvinces)
//       .catch(() => console.log("Không tải được danh sách tỉnh thành phố"));
//   }, []);

//   // Load user + orders
//   useEffect(() => {
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) {
//       setLoading(false);
//       return;
//     }

//     const fetchUser = async () => {
//       try {
//         const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`);
//         const data = await res.json();
//         if (data.success && data.data) {
//           const u = data.data;
//           setFormData({
//             lastName: u.lastName || "",
//             firstName: u.firstName || "",
//             name: u.name || "",
//             email: u.email || "",
//             phoneNumber: u.phoneNumber || "",
//             address: u.address || "",
//           });

//           setAddressData({
//             detailAddress: u.diaChiChiTiet || "",
//             ward: u.phuongXa || "",
//             wardCode: u.maPhuongXa || "",
//             district: u.quanHuyen || "",
//             districtCode: u.maQuanHuyen || "",
//             province: u.tinhThanh || "",
//             provinceCode: u.maTinhThanh || "",
//           });
//         }
//       } catch (err) {
//         console.error("Lỗi load user:", err);
//       }
//     };

//     const fetchOrders = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/admindonhang");
//         const data = await res.json();
//         const allOrders = Array.isArray(data) ? data : (data.data || []);
//         const normalized = allOrders.map(normalizeOrder);
//         const userOrders = normalized.filter(o => o.userId === localUser._id);
//         setOrders(userOrders);
//       } catch (err) {
//         console.error("Lỗi load đơn hàng:", err);
//       }
//     };

//     Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
//   }, []);

//   // Tỉnh → Quận → Phường
//   useEffect(() => {
//     if (addressData.provinceCode && provinces.length > 0) {
//       const sel = provinces.find(p => p.Id === addressData.provinceCode);
//       if (sel) {
//         setDistricts(sel.Districts || []);
//         setAddressData(prev => ({
//           ...prev,
//           province: sel.Name,
//           district: "", districtCode: "", ward: "", wardCode: ""
//         }));
//       }
//     }
//   }, [addressData.provinceCode, provinces]);

//   useEffect(() => {
//     if (addressData.districtCode && districts.length > 0) {
//       const sel = districts.find(d => d.Id === addressData.districtCode);
//       if (sel) {
//         setWards(sel.Wards || []);
//         setAddressData(prev => ({
//           ...prev,
//           district: sel.Name,
//           ward: "", wardCode: ""
//         }));
//       }
//     }
//   }, [addressData.districtCode, districts]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleAddressChange = (field, value) => {
//     setAddressData(prev => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) return alert("Không tìm thấy người dùng!");

//     const fullAddress = [
//       addressData.detailAddress,
//       addressData.ward,
//       addressData.district,
//       addressData.province
//     ].filter(Boolean).join(", ");

//     const payload = {
//       ...formData,
//       diaChiChiTiet: addressData.detailAddress,
//       phuongXa: addressData.ward,
//       maPhuongXa: addressData.wardCode,
//       quanHuyen: addressData.district,
//       maQuanHuyen: addressData.districtCode,
//       tinhThanh: addressData.province,
//       maTinhThanh: addressData.provinceCode,
//       address: fullAddress,
//     };

//     try {
//       const res = await fetch(`http://localhost:5000/api/users/update/${localUser._id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//       const data = await res.json();
//       if (data.success) {
//         alert("Cập nhật hồ sơ thành công!");
//         localStorage.setItem("user", JSON.stringify(data.data));
//         setIsEditingAddress(false);
//       } else {
//         alert("Cập nhật thất bại: " + data.message);
//       }
//     } catch (error) {
//       alert("Có lỗi xảy ra!");
//     }
//   };

//   // Hủy đơn
//   const openCancelModal = (order) => {
//     setOrderToCancel(order);
//     setShowCancelModal(true);
//   };

//   const confirmCancelOrder = async () => {
//     if (!orderToCancel) return;

//     try {
//       const res = await fetch(`http://localhost:5000/api/admindonhang/${orderToCancel.id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ trangThai: "da-huy" })
//       });

//       const data = await res.json();
//       if (data.success) {
//         setOrders(prev => prev.map(o => o.id === orderToCancel.id ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" } : o));
//         setShowSuccessToast(true);
//         setTimeout(() => setShowSuccessToast(false), 3000);
//       }
//     } catch (err) {
//       alert("Lỗi hủy đơn!");
//     } finally {
//       setShowCancelModal(false);
//       setOrderToCancel(null);
//       setExpandedOrderId(null);
//     }
//   };

//   const renderOrderStatusChip = (status) => {
//     const s = (status || "").toLowerCase();
//     let bg = "#ee4d2d", color = "#fff";
//     if (s.includes("hoàn thành")) bg = "#28a745";
//     else if (s.includes("huỷ")) bg = "#6c757d";
//     else if (s.includes("chờ xác nhận")) bg = "#fd9725";
//     return (
//       <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, backgroundColor: bg, color }}>
//         {status}
//       </span>
//     );
//   };

//   const renderPaymentStatusChip = (status) => {
//     const s = (status || "").toLowerCase();
//     let bg = "#ee4d2d", color = "#fff";
//     if (s.includes("đã thanh toán")) bg = "#28a745";
//     else if (s.includes("chưa thanh toán")) bg = "#dc3545";
//     else if (s.includes("chờ xác nhận")) bg = "#fd9725";
//     return (
//       <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem", fontWeight: 600, backgroundColor: bg, color }}>
//         {status}
//       </span>
//     );
//   };

//   // === RENDER PROFILE TAB – HIỆN ĐÚNG ĐỊA CHỈ ===
//   const renderProfileTab = () => (
//     <div className="card border-0 shadow-lg" style={{ borderRadius: 18, overflow: "hidden" }}>
//       <div className="d-flex align-items-center justify-content-between px-4 py-3" style={{ background: "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)", color: "#fff" }}>
//         <div className="d-flex align-items-center gap-3">
//           <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
//             <i className="bi bi-person-fill fs-3"></i>
//           </div>
//           <div>
//             <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
//             <small className="opacity-75">Quản lý thông tin cá nhân và bảo mật tài khoản</small>
//           </div>
//         </div>
//       </div>

//       <div className="card-body p-4 p-lg-5">
//         <form onSubmit={handleSubmit}>
//           <div className="row g-4">
//             <div className="col-lg-6 border-end">
//               <h6 className="fw-semibold mb-3 text-uppercase text-muted">Thông tin cá nhân</h6>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Tên đăng nhập</label>
//                 <input type="text" className="form-control form-control-lg" name="name" value={formData.name} onChange={handleChange} disabled={!isEditingAddress} />
//               </div>
//               <div className="row g-3 mb-3">
//                 <div className="col-md-6">
//                   <label className="form-label fw-semibold">Họ</label>
//                   <input type="text" className="form-control form-control-lg" name="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditingAddress} />
//                 </div>
//                 <div className="col-md-6">
//                   <label className="form-label fw-semibold">Tên</label>
//                   <input type="text" className="form-control form-control-lg" name="firstName" value={formData.firstName} onChange={handleChange} disabled={!isEditingAddress} />
//                 </div>
//               </div>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <input type="email" className="form-control form-control-lg" name="email" value={formData.email} onChange={handleChange} disabled={!isEditingAddress} />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Số điện thoại</label>
//                 <input type="text" className="form-control form-control-lg" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} disabled={!isEditingAddress} />
//               </div>
//             </div>

//             {/* ĐỊA CHỈ */}
//         <div className="col-lg-6">
//   <div className="d-flex justify-content-between align-items-center mb-3">
//     <h6 className="fw-semibold mb-0 text-uppercase text-muted">Địa chỉ nhận hàng</h6>
//     <button
//       type="button"
//       className="btn btn-sm btn-outline-primary rounded-pill px-3"
//       onClick={() => setIsEditingAddress(!isEditingAddress)}
//     >
//       {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
//     </button>
//   </div>

//   {isEditingAddress ? (
//     <>
//       <div className="mb-2">
//         <label className="form-label fw-medium">Tỉnh/Thành phố *</label>
//         <select
//           className="form-select form-select-sm"
//           value={addressData.provinceCode}
//           onChange={(e) => {
//             const p = provinces.find(x => x.Id === e.target.value);
//             handleAddressChange("provinceCode", e.target.value);
//             handleAddressChange("province", p?.Name || "");
//             handleAddressChange("districtCode", "");
//             handleAddressChange("wardCode", "");
//           }}
//         >
//           <option value="">Chọn Tỉnh/Thành phố</option>
//           {provinces.map(p => (
//             <option key={p.Id} value={p.Id}>{p.Name}</option>
//           ))}
//         </select>
//       </div>

//       <div className="mb-2">
//         <label className="form-label fw-medium">Quận/Huyện *</label>
//         <select
//           className="form-select form-select-sm"
//           value={addressData.districtCode}
//           onChange={(e) => {
//             const d = districts.find(x => x.Id === e.target.value);
//             handleAddressChange("districtCode", e.target.value);
//             handleAddressChange("district", d?.Name || "");
//             handleAddressChange("wardCode", "");
//           }}
//           disabled={!addressData.provinceCode}
//         >
//           <option value="">Chọn Quận/Huyện</option>
//           {districts.map(d => (
//             <option key={d.Id} value={d.Id}>{d.Name}</option>
//           ))}
//         </select>
//       </div>

//       <div className="mb-2">
//         <label className="form-label fw-medium">Phường/Xã *</label>
//         <select
//           className="form-select form-select-sm"
//           value={addressData.wardCode}
//           onChange={(e) => {
//             const w = wards.find(x => x.Id === e.target.value);
//             handleAddressChange("wardCode", e.target.value);
//             handleAddressChange("ward", w?.Name || "");
//           }}
//           disabled={!addressData.districtCode}
//         >
//           <option value="">Chọn Phường/Xã</option>
//           {wards.map(w => (
//             <option key={w.Id} value={w.Id}>{w.Name}</option>
//           ))}
//         </select>
//       </div>

//       <div className="mb-3">
//         <label className="form-label fw-medium">Số nhà, tên đường, thôn/xóm *</label>
//         <input
//           type="text"
//           className="form-control form-control-sm"
//           placeholder="Ví dụ: 123 Đường Lê Lợi, Thôn ABC"
//           value={addressData.detailAddress}
//           onChange={(e) => handleAddressChange("detailAddress", e.target.value)}
//         />
//       </div>
//     </>
//   ) : (
//     <div className="bg-light rounded-4 p-4 border" style={{ minHeight: "120px" }}>
//       {addressData.province ? (
//         <div className="d-flex flex-column gap-2">
//           <div className="d-flex align-items-center gap-2">
//             <i className="bi bi-person-fill text-primary"></i>
//             <strong className="text-dark">{formData.name || "Khách hàng"}</strong>
//             <span className="text-muted ms-2">|</span>
//             <span className="text-dark">{formData.phoneNumber || "Chưa có số điện thoại"}</span>
//           </div>

//           <div className="d-flex align-items-start gap-2 text-muted small">
//             <i className="bi bi-geo-alt-fill text-danger mt-1"></i>
//             <div>
//               {addressData.detailAddress && <span>{addressData.detailAddress}, </span>}
//               {addressData.ward && <span>{addressData.ward}, </span>}
//               {addressData.district && <span>{addressData.district}, </span>}
//               <span className="text-dark fw-medium">{addressData.province}</span>
//             </div>
//           </div>

//           <div className="mt-2">
//             <span className="badge bg-success text-white px-3 py-2 rounded-pill small">
//               <i className="bi bi-check-lg me-1"></i>
//               Địa chỉ mặc định
//             </span>
//           </div>
//         </div>
//       ) : (
//         <div className="text-center py-4">
//           <i className="bi bi-house-door display-4 text-muted opacity-50 mb-3"></i>
//           <p className="text-muted mb-0">Chưa có địa chỉ nhận hàng</p>
//           <small className="text-danger">Vui lòng thêm địa chỉ để đặt hàng</small>
//         </div>
//       )}
//     </div>
//   )}
// </div>
//           </div>

//           {isEditingAddress && (
//             <div className="text-end mt-4">
//               <button type="submit" className="btn btn-lg rounded-pill px-5 text-white"
//                 style={{ backgroundColor: "#f6891a", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(246,137,26,0.35)" }}>
//                 Lưu thay đổi
//               </button>
//             </div>
//           )}
//         </form>
//       </div>
//     </div>
//   );

//   // === RENDER ORDERS TAB – ĐẦY ĐỦ ===
//   const renderOrdersTab = () => {
//     const groupedOrders = {
//       all: orders,
//       "Chờ xác nhận": orders.filter(o => o.status === "Chờ xác nhận"),
//       "Đang chuẩn bị": orders.filter(o => ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)),
//       "Đang giao": orders.filter(o => o.status === "Đang giao"),
//       "Hoàn thành": orders.filter(o => o.status === "Hoàn thành"),
//       "Đã huỷ": orders.filter(o => o.status === "Đã huỷ"),
//     };

//     const statusTabs = [
//       { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
//       { key: "Chờ xác nhận", label: "Chờ xác nhận", icon: "bi-hourglass-split", count: groupedOrders["Chờ xác nhận"].length },
//       { key: "Đang chuẩn bị", label: "Chuẩn bị hàng", icon: "bi-box-seam", count: groupedOrders["Đang chuẩn bị"].length },
//       { key: "Đang giao", label: "Đang giao", icon: "bi-truck", count: groupedOrders["Đang giao"].length },
//       { key: "Hoàn thành", label: "Hoàn thành", icon: "bi-check-circle-fill", count: groupedOrders["Hoàn thành"].length },
//       { key: "Đã huỷ", label: "Đã huỷ", icon: "bi-x-circle-fill", count: groupedOrders["Đã huỷ"].length },
//     ];

//     const currentOrdersAll = groupedOrders[activeStatusTab] || [];
//     const totalPages = Math.ceil(currentOrdersAll.length / ORDERS_PER_PAGE);
//     const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
//     const currentOrders = currentOrdersAll.slice(startIndex, startIndex + ORDERS_PER_PAGE);

//     return (
//       <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
//         <div className="px-4 py-3 d-flex align-items-center justify-content-between" style={{ background: "#ee4d2d", color: "#fff" }}>
//           <div className="d-flex align-items-center gap-3">
//             <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
//               <i className="bi bi-bag-check-fill fs-3"></i>
//             </div>
//             <div>
//               <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
//               <small className="opacity-75">Xem lại các đơn đã mua và trạng thái giao hàng</small>
//             </div>
//           </div>
//         </div>

//         <div className="border-bottom bg-white">
//           <div className="nav nav-pills flex-row overflow-x-auto px-4 pt-3" style={{ scrollbarWidth: "none" }}>
//             {statusTabs.map((tab) => (
//               <button
//                 key={tab.key}
//                 className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
//                   activeStatusTab === tab.key ? "bg-danger text-white shadow-sm" : "text-muted bg-light border"
//                 }`}
//                 style={{ whiteSpace: "nowrap", fontSize: "0.9rem", fontWeight: 600 }}
//                 onClick={() => {
//                   setActiveStatusTab(tab.key);
//                   setCurrentPage(1);
//                   setExpandedOrderId(null);
//                 }}
//               >
//                 <i className={`bi ${tab.icon}`}></i>
//                 {tab.label}
//                 {tab.count > 0 && (
//                   <span className="badge rounded-pill ms-2" style={{
//                     backgroundColor: activeStatusTab === tab.key ? "rgba(255,255,255,0.3)" : "#ee4d2d",
//                     fontSize: "0.65rem"
//                   }}>
//                     {tab.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="card-body p-4 p-lg-5">
//           {currentOrders.length === 0 ? (
//             <div className="text-center py-5">
//               <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
//               <p className="mt-3 text-muted">
//                 {activeStatusTab === "all" ? "Chưa có đơn hàng nào." : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
//               </p>
//             </div>
//           ) : (
//             <>
//               <div className="table-responsive rounded-4 shadow-sm">
//                 <table className="table mb-0 align-middle">
//                   <thead style={{ backgroundColor: "#fdf4f3" }}>
//                     <tr>
//                       <th>Mã đơn hàng</th>
//                       <th>Ngày đặt</th>
//                       <th>Tổng tiền</th>
//                       <th>Trạng thái đơn hàng</th>
//                       <th>Trạng thái thanh toán</th>
//                       <th className="text-center">Thao tác</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {currentOrders.map((order) => (
//                       <React.Fragment key={order.id}>
//                         <tr style={{ backgroundColor: expandedOrderId === order.id ? "#fff8f7" : "transparent" }}>
//                           <td className="fw-semibold text-danger">{order.code}</td>
//                           <td>{order.orderDate}</td>
//                           <td className="text-danger fw-bold">{formatCurrency(order.total)} đ</td>
//                           <td>{renderOrderStatusChip(order.status)}</td>
//                           <td>{renderPaymentStatusChip(order.paymentStatus)}</td>
//                           <td className="text-center">
//                             <button
//                               className="btn btn-sm btn-outline-danger rounded-pill px-3"
//                               onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
//                             >
//                               <i className={`bi ${expandedOrderId === order.id ? "bi-chevron-up" : "bi-chevron-down"} me-1`}></i>
//                               {expandedOrderId === order.id ? "Ẩn" : "Chi tiết"}
//                             </button>
//                           </td>
//                         </tr>

//                         {expandedOrderId === order.id && (
//                           <tr>
//                             <td colSpan="6" className="p-0 bg-white">
//                               <div className="p-4 border-top border-danger">
//                                 <div className="row g-4">
//                                   <div className="col-lg-8">
//                                     <h6 className="fw-semibold mb-3 text-danger">Sản phẩm trong đơn</h6>
//                                     <div className="bg-white rounded-3 shadow-sm">
//                                       <table className="table mb-0">
//                                         <thead className="table-light">
//                                           <tr>
//                                             <th>Sản phẩm</th>
//                                             <th className="text-center">SL</th>
//                                             <th className="text-end">Thành tiền</th>
//                                           </tr>
//                                         </thead>
//                                         <tbody>
//                                           {order.items.map((item, idx) => (
//                                             <tr key={idx}>
//                                               <td className="fw-medium">{item.name}</td>
//                                               <td className="text-center text-muted">x{item.qty}</td>
//                                               <td className="text-end text-danger">{formatCurrency(item.lineTotal)} đ</td>
//                                             </tr>
//                                           ))}
//                                           <tr className="table-danger text-white">
//                                             <td colSpan="2" className="text-end fw-bold">Tổng cộng:</td>
//                                             <td className="text-end fw-bold">{formatCurrency(order.total)} đ</td>
//                                           </tr>
//                                         </tbody>
//                                       </table>
//                                     </div>
//                                   </div>

//                                   <div className="col-lg-4">
//                                     <div className="d-grid gap-3">
//                                       {order.status === "Đã huỷ" ? (
//                                         <button className="btn btn-secondary rounded-pill" disabled>
//                                           Đã hủy
//                                         </button>
//                                       ) : order.status === "Hoàn thành" ? (
//                                         <button className="btn btn-secondary rounded-pill" disabled>
//                                           Không thể hủy
//                                         </button>
//                                       ) : (
//                                         <button
//                                           className="btn btn-outline-danger rounded-pill"
//                                           onClick={() => openCancelModal(order)}
//                                         >
//                                           Hủy đơn hàng
//                                         </button>
//                                       )}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </td>
//                           </tr>
//                         )}
//                       </React.Fragment>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Phân trang */}
//               {totalPages > 1 && (
//                 <div className="d-flex justify-content-center mt-5">
//                   <nav>
//                     <ul className="pagination pagination-lg">
//                       <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
//                           Trước
//                         </button>
//                       </li>
//                       {[...Array(totalPages)].map((_, i) => (
//                         <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
//                           <button
//                             className="page-link rounded-pill"
//                             style={currentPage === i + 1 ? { backgroundColor: "#ee4d2d", borderColor: "#ee4d2d" } : {}}
//                             onClick={() => setCurrentPage(i + 1)}
//                           >
//                             {i + 1}
//                           </button>
//                         </li>
//                       ))}
//                       <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//                         <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
//                           Sau
//                         </button>
//                       </li>
//                     </ul>
//                   </nav>
//                 </div>
//               )}

//               {/* Toast & Modal */}
//               {showSuccessToast && (
//                 <div className="position-fixed" style={{ bottom: "20px", right: "20px", zIndex: 9999 }}>
//                   <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center">
//                     <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
//                     <div>
//                       <strong>Hủy đơn hàng thành công!</strong>
//                       <small>Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"</small>
//                     </div>
//                     <button type="button" className="btn-close ms-4" onClick={() => setShowSuccessToast(false)} />
//                   </div>
//                 </div>
//               )}

//               <div className={`modal fade ${showCancelModal ? "show" : ""}`} style={{ display: showCancelModal ? "block" : "none" }} tabIndex="-1">
//                 <div className="modal-dialog modal-dialog-centered">
//                   <div className="modal-content border-danger">
//                     <div className="modal-header border-0">
//                       <h5 className="modal-title text-danger">Xác nhận hủy đơn hàng</h5>
//                       <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
//                     </div>
//                     <div className="modal-body">
//                       <p>Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này không?</p>
//                       {orderToCancel && (
//                         <div className="bg-light p-3 rounded">
//                           <strong>Mã đơn:</strong> {orderToCancel.code}<br />
//                           <strong>Tổng tiền:</strong> {formatCurrency(orderToCancel.total)} đ
//                         </div>
//                       )}
//                     </div>
//                     <div className="modal-footer border-0">
//                       <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>
//                         Quay lại
//                       </button>
//                       <button type="button" className="btn btn-danger rounded-pill px-4" onClick={confirmCancelOrder}>
//                         Xác nhận hủy
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               {showCancelModal && <div className="modal-backdrop fade show"></div>}
//             </>
//           )}
//         </div>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
//         <div className="spinner-border text-danger" role="status"></div>
//         <p className="mt-2">Đang tải thông tin...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />

//       <div className="profile-page-wrapper" style={{ paddingTop: TOP_OFFSET, paddingBottom: 60, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
//         <div className="container" style={{ maxWidth: "100%" }}>
//           <div className="row g-4">
//             <div className="col-md-3">
//               <div className="card border-0 shadow-sm rounded-4 p-3">
//                 <div className="d-flex align-items-center mb-3">
//                   <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 40, height: 40, backgroundColor: "#ffe3c2" }}>
//                     <i className="bi bi-person-circle fs-5 text-warning"></i>
//                   </div>
//                   <div>
//                     <div className="fw-semibold">Tài khoản của tôi</div>
//                     <small className="text-muted">Quản lý & cài đặt</small>
//                   </div>
//                 </div>
//                 <hr />
//                 <button
//                   className={`btn w-100 text-start mb-2 rounded-pill py-2 ${activeTab === "profile" ? "btn-warning text-white shadow-sm" : "btn-outline-secondary"}`}
//                   onClick={() => { setActiveTab("profile"); setExpandedOrderId(null); }}
//                 >
//                   Hồ sơ của tôi
//                 </button>
//                 <button
//                   className={`btn w-100 text-start rounded-pill py-2 ${activeTab === "orders" ? "btn-danger text-white shadow-sm" : "btn-outline-secondary"}`}
//                   onClick={() => { setActiveTab("orders"); setExpandedOrderId(null); }}
//                 >
//                   Lịch sử đơn hàng
//                 </button>
//               </div>
//             </div>

//             <div className="col-md-9">
//               {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default UserProfileForm;
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const TOP_OFFSET = 190;
const ORDERS_PER_PAGE = 10;

// ==== HELPER FORMAT ==========================
const formatCurrency = (value) => {
  if (value === null || value === undefined) return "0";
  const num = Number(value);
  if (Number.isNaN(num)) return String(value);
  return num.toLocaleString("vi-VN");
};

const formatDateTime = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("vi-VN");
};

const mapOrderStatus = (trangThai) => {
  if (!trangThai) return "";
  const s = trangThai.toLowerCase();
  if (s.includes("hoan-thanh")) return "Hoàn thành";
  if (s.includes("da-xac-nhan")) return "Đã xác nhận";
  if (s.includes("dang-chuan-bi")) return "Đang chuẩn bị";
  if (s.includes("dang-giao")) return "Đang giao";
  if (s.includes("cho-xac-nhan")) return "Chờ xác nhận";
  if (s.includes("huy")) return "Đã huỷ";
  return trangThai;
};

const mapPaymentStatus = (trangThaiThanhToan) => {
  if (!trangThaiThanhToan) return "";
  const s = trangThaiThanhToan.toLowerCase();
  if (s.includes("da-thanh-toan")) return "Đã thanh toán";
  if (s.includes("chua-thanh-toan")) return "Chưa thanh toán";
  if (s.includes("cho-xac-nhan")) return "Chờ xác nhận chuyển khoản";
  if (s.includes("hoan-tien")) return "Đã hoàn tiền";
  return trangThaiThanhToan;
};

const normalizeOrder = (raw) => {
  const id = raw._id;
  const code = raw.maDonHang || id;
  const userId = typeof raw.user === "string" ? raw.user : raw.user?._id || "";
  const total = raw.tongTien || 0;
  const statusLabel = mapOrderStatus(raw.trangThai);
  const paymentStatusLabel = mapPaymentStatus(
    raw.trangThaiThanhToan || raw.thanhToan
  );
  const orderDate = formatDateTime(raw.createdAt);
  const items = (raw.items || []).map((item, idx) => ({
    name: item.tenSanPham || item.name || item.productName || `Sản phẩm ${idx + 1}`,
    qty: item.soLuong || 1,
    price: item.giaBan || item.price || 0,
    lineTotal: item.thanhTien || (item.giaBan || item.price || 0) * (item.soLuong || 1),
  }));
  return {
    raw, id, code, userId, total, status: statusLabel, statusRaw: raw.trangThai,
    paymentStatus: paymentStatusLabel, paymentStatusRaw: raw.trangThaiThanhToan || raw.thanhToan,
    orderDate, items,
  };
};

// API tỉnh thành
const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

const UserProfileForm = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const [formData, setFormData] = useState({
    lastName: "", firstName: "", name: "", email: "", phoneNumber: "",
  });

  const [addressData, setAddressData] = useState({
    detailAddress: "",
    ward: "", wardCode: "",
    district: "", districtCode: "",
    province: "", provinceCode: "",
  });

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [activeStatusTab, setActiveStatusTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Load tỉnh thành
  useEffect(() => {
    fetch(PROVINCES_API)
      .then(r => r.json())
      .then(setProvinces)
      .catch(() => console.log("Không tải được danh sách tỉnh thành phố"));
  }, []);

  // Load user + orders + địa chỉ
  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!localUser?._id) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`);
        const data = await res.json();
        if (data.success && data.data) {
          const u = data.data;
          setFormData({
            lastName: u.lastName || "",
            firstName: u.firstName || "",
            name: u.name || "",
            email: u.email || "",
            phoneNumber: u.phoneNumber || "",
          });

          if (u.diaChiChiTiet || u.phuongXa || u.quanHuyen || u.tinhThanh || u.maTinhThanh) {
            setAddressData({
              detailAddress: u.diaChiChiTiet || "",
              ward: u.phuongXa || "",
              wardCode: u.maPhuongXa || "",
              district: u.quanHuyen || "",
              districtCode: u.maQuanHuyen || "",
              province: u.tinhThanh || "",
              provinceCode: u.maTinhThanh || "",
            });
          } else if (u.address) {
            const addr = u.address;
            const parts = addr.split(",").map(s => s.trim());
            let province = "", district = "", ward = "", detailAddress = "";
            if (parts.length >= 1) province = parts[parts.length - 1];
            if (parts.length >= 2) district = parts[parts.length - 2];
            if (parts.length >= 3) ward = parts[parts.length - 3];
            if (parts.length >= 4) detailAddress = parts.slice(0, parts.length - 3).join(", ");
            const foundProvince = provinces.find(p => p.Name.toLowerCase().includes(province.toLowerCase()));
            setAddressData(prev => ({
              ...prev,
              detailAddress, ward, district, province,
              provinceCode: foundProvince?.Id || "",
            }));
          }
        }
      } catch (err) {
        console.error("Lỗi load user:", err);
      }
    };

    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admindonhang");
        const data = await res.json();
        const allOrders = Array.isArray(data) ? data : (data.data || []);
        const normalized = allOrders.map(normalizeOrder);
        const userOrders = normalized.filter(o => o.userId === localUser._id);
        setOrders(userOrders);
      } catch (err) {
        console.error("Lỗi load đơn hàng:", err);
      }
    };

    Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
  }, [provinces]);

  // FIX: Khôi phục Quận/Phường khi reload
  useEffect(() => {
    if (provinces.length === 0 || !addressData.provinceCode) return;
    const province = provinces.find(p => p.Id === addressData.provinceCode);
    if (province) {
      setDistricts(province.Districts || []);
      if (addressData.province !== province.Name) {
        setAddressData(prev => ({ ...prev, province: province.Name }));
      }
      if (addressData.districtCode) {
        const district = province.Districts?.find(d => d.Id === addressData.districtCode);
        if (district) {
          setWards(district.Wards || []);
          setAddressData(prev => ({
            ...prev,
            district: district.Name,
          }));
        }
      }
    }
  }, [provinces, addressData.provinceCode, addressData.districtCode]);

  useEffect(() => {
    if (!addressData.provinceCode || provinces.length === 0) {
      setDistricts([]);
      setWards([]);
      return;
    }
    const province = provinces.find(p => p.Id === addressData.provinceCode);
    if (province) setDistricts(province.Districts || []);
  }, [addressData.provinceCode, provinces]);

  useEffect(() => {
    if (!addressData.districtCode || districts.length === 0) {
      setWards([]);
      return;
    }
    const district = districts.find(d => d.Id === addressData.districtCode);
    if (district) setWards(district.Wards || []);
  }, [addressData.districtCode, districts]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (field, value) => {
    setAddressData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!localUser?._id) return alert("Không tìm thấy người dùng!");

    const payload = {
      firstName: formData.firstName?.trim(),
      lastName: formData.lastName?.trim(),
      email: formData.email?.trim(),
      phoneNumber: formData.phoneNumber?.trim(),
      diaChiChiTiet: addressData.detailAddress?.trim(),
      phuongXa: addressData.ward?.trim(),
      maPhuongXa: addressData.wardCode || undefined,
      quanHuyen: addressData.district?.trim(),
      maQuanHuyen: addressData.districtCode || undefined,
      tinhThanh: addressData.province?.trim(),
      maTinhThanh: addressData.provinceCode || undefined,
    };
    Object.keys(payload).forEach(key => payload[key] === undefined && delete payload[key]);

    try {
      const res = await fetch(`http://localhost:5000/api/users/update/${localUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        alert("Cập nhật hồ sơ thành công!");
        localStorage.setItem("user", JSON.stringify(data.data));
        setIsEditingAddress(false);
      } else {
        alert("Cập nhật thất bại: " + (data.message || "Lỗi không xác định"));
      }
    } catch (error) {
      console.error("Lỗi khi cập nhật:", error);
      alert("Có lỗi xảy ra khi lưu thông tin!");
    }
  };

  // === Helper render chip ===
  const renderOrderStatusChip = (status) => {
    const map = {
      "Chờ xác nhận": { color: "warning", icon: "bi-hourglass-split" },
      "Đang chuẩn bị": { color: "info", icon: "bi-box-seam" },
      "Đã xác nhận": { color: "info", icon: "bi-check2" },
      "Đang giao": { color: "primary", icon: "bi-truck" },
      "Hoàn thành": { color: "success", icon: "bi-check-circle-fill" },
      "Đã huỷ": { color: "danger", icon: "bi-x-circle-fill" },
    };
    const s = map[status] || { color: "secondary", icon: "bi-question-circle" };
    return (
      <span className={` bg-${s.color} text-white`}>
        <i className={`${s.icon} me-1`}></i>{status}
      </span>
    );
  };

  const renderPaymentStatusChip = (status) => {
    const map = {
      "Đã thanh toán": { color: "success" },
      "Chưa thanh toán": { color: "danger" },
      "Chờ xác nhận chuyển khoản": { color: "warning" },
      "Đã hoàn tiền": { color: "info" },
    };
    const s = map[status] || { color: "secondary" };
    return <span className={` bg-${s.color} text-white`}>{status}</span>;
  };

  const openCancelModal = (order) => {
    setOrderToCancel(order);
    setShowCancelModal(true);
  };

  const confirmCancelOrder = async () => {
    if (!orderToCancel) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admindonhang/${orderToCancel.id}/cancel`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o.id === orderToCancel.id ? { ...o, status: "Đã huỷ" } : o));
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 4000);
      }
    } catch (err) {
      alert("Hủy đơn thất bại!");
    }
    setShowCancelModal(false);
    setOrderToCancel(null);
  };

  // === RENDER PROFILE TAB ===
  const renderProfileTab = () => (
    <div className="card border-0 shadow-lg" style={{ borderRadius: 18, overflow: "hidden", }}>
      <div className="d-flex align-items-center justify-content-between px-4 py-3" style={{ background: "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)", color: "#fff" }}>
        <div className="d-flex align-items-center gap-3">
          <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
            <i className="bi bi-person-fill fs-3"></i>
          </div>
          <div>
            <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
            <small className="opacity-75">Quản lý thông tin cá nhân và bảo mật tài khoản</small>
          </div>
        </div>
      </div>
      <div className="card-body p-4 p-lg-5">
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-lg-6 border-end">
              <h6 className="fw-semibold mb-3 text-uppercase text-muted">Thông tin cá nhân</h6>
              <div className="mb-3">
                <label className="form-label fw-semibold">Tên đăng nhập</label>
                <input type="text" className="form-control form-control-lg" value={formData.name} disabled />
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Họ</label>
                  <input type="text" className="form-control form-control-lg" name="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditingAddress} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tên</label>
                  <input type="text" className="form-control form-control-lg" name="firstName" value={formData.firstName} onChange={handleChange} disabled={!isEditingAddress} />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control form-control-lg" name="email" value={formData.email} onChange={handleChange} disabled={!isEditingAddress} />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Số điện thoại</label>
                <input type="text" className="form-control form-control-lg" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} disabled={!isEditingAddress} />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="fw-semibold mb-0 text-uppercase text-muted">Địa chỉ nhận hàng mặc định</h6>
                <button type="button" className="btn btn-sm btn-primary rounded-pill px-4 shadow-sm" onClick={() => setIsEditingAddress(!isEditingAddress)} style={{ fontWeight: 600 }}>
                  {isEditingAddress ? "Hủy chỉnh sửa" : "Chỉnh sửa địa chỉ"}
                </button>
              </div>

              {isEditingAddress ? (
                <>
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">Tỉnh/Thành phố *</label>
                    <select className="form-select form-select-lg border-primary" value={addressData.provinceCode}
                      onChange={(e) => {
                        const p = provinces.find(x => x.Id === e.target.value);
                        handleAddressChange("provinceCode", e.target.value);
                        handleAddressChange("province", p?.Name || "");
                        handleAddressChange("districtCode", "");
                        handleAddressChange("district", "");
                        handleAddressChange("wardCode", "");
                        handleAddressChange("ward", "");
                      }}>
                      <option value="">-- Chọn Tỉnh/Thành phố --</option>
                      {provinces.map(p => <option key={p.Id} value={p.Id}>{p.Name}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">Quận/Huyện *</label>
                    <select className="form-select form-select-lg border-primary" value={addressData.districtCode}
                      onChange={(e) => {
                        const d = districts.find(x => x.Id === e.target.value);
                        handleAddressChange("districtCode", e.target.value);
                        handleAddressChange("district", d?.Name || "");
                        handleAddressChange("wardCode", "");
                        handleAddressChange("ward", "");
                      }} disabled={!addressData.provinceCode}>
                      <option value="">-- Chọn Quận/Huyện --</option>
                      {districts.map(d => <option key={d.Id} value={d.Id}>{d.Name}</option>)}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">Phường/Xã *</label>
                    <select className="form-select form-select-lg border-primary" value={addressData.wardCode}
                      onChange={(e) => {
                        const w = wards.find(x => x.Id === e.target.value);
                        handleAddressChange("wardCode", e.target.value);
                        handleAddressChange("ward", w?.Name || "");
                      }} disabled={!addressData.districtCode}>
                      <option value="">-- Chọn Phường/Xã --</option>
                      {wards.map(w => <option key={w.Id} value={w.Id}>{w.Name}</option>)}
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-medium text-dark">Số nhà, tên đường... *</label>
                    <input type="text" className="form-control form-control-lg border-primary" placeholder="Ví dụ: Số 123, Đường Lê Lợi"
                      value={addressData.detailAddress} onChange={(e) => handleAddressChange("detailAddress", e.target.value)} />
                  </div>
                </>
              ) : (
                <div className="border rounded-4 p-4 bg-white shadow-sm" style={{ minHeight: "220px" }}>
                  {addressData.province ? (
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                        <div className="flex-shrink-0">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                            <i className="bi bi-person-fill fs-4"></i>
                          </div>
                        </div>
                        <div>
                          <strong className="d-block fs-5 text-dark">{formData.name || "Khách hàng"}</strong>
                          <span className="text-muted">{formData.phoneNumber || "Chưa có số điện thoại"}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="d-flex gap-3 align-items-start">
                          <i className="bi bi-geo-alt-fill text-danger fs-4"></i>
                          <div className="flex-grow-1">
                            <p className="mb-2 fw-semibold text-dark fs-6">
                              <i className="bi bi-house-door me-2 text-primary"></i>
                              {addressData.detailAddress || "Chưa có số nhà/tên đường"}
                            </p>
                            {addressData.ward && (
                              <p className="mb-2 text-muted">
                                <i className="bi bi-signpost-2 me-2 text-success"></i>
                                <strong>Phường/Xã:</strong> {addressData.ward}
                              </p>
                            )}
                            {addressData.district && (
                              <p className="mb-2 text-muted">
                                <i className="bi bi-building me-2 text-info"></i>
                                <strong>Quận/Huyện:</strong> {addressData.district}
                              </p>
                            )}
                            <p className="mb-0 text-muted">
                              <i className="bi bi-geo-fill me-2 text-warning"></i>
                              <strong>Tỉnh/Thành phố:</strong> <span className="text-primary fw-bold">{addressData.province}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 text-end">
                        {/* <span className="badge bg-success text-white px-4 py-2 rounded-pill fs-6 shadow">
                          <i className="bi bi-check2-all me-2"></i> Địa chỉ mặc định
                        </span> */}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-5">
                      <i className="bi bi-house-door-fill display-4 text-muted opacity-50 mb-4"></i>
                      <h6 className="text-muted mb-2">Chưa có địa chỉ nhận hàng</h6>
                      <p className="text-danger small">Vui lòng thêm địa chỉ để đặt hàng</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {isEditingAddress && (
            <div className="text-end mt-5">
              <button type="submit" className="btn btn-lg btn-warning rounded-pill px-6 py-3 text-white fw-bold shadow-lg"
                style={{ minWidth: "220px", fontSize: "1.1rem" }}>
                <i className="bi bi-check-circle-fill me-2"></i> Lưu địa chỉ mới
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );

  // === RENDER ORDERS TAB – ĐẦY ĐỦ ===
  const renderOrdersTab = () => {
    const groupedOrders = {
      all: orders,
      "Chờ xác nhận": orders.filter(o => o.status === "Chờ xác nhận"),
      "Đang chuẩn bị": orders.filter(o => ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)),
      "Đang giao": orders.filter(o => o.status === "Đang giao"),
      "Hoàn thành": orders.filter(o => o.status === "Hoàn thành"),
      "Đã huỷ": orders.filter(o => o.status === "Đã huỷ"),
    };

    const statusTabs = [
      { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
      { key: "Chờ xác nhận", label: "Chờ xác nhận", icon: "bi-hourglass-split", count: groupedOrders["Chờ xác nhận"].length },
      { key: "Đang chuẩn bị", label: "Chuẩn bị hàng", icon: "bi-box-seam", count: groupedOrders["Đang chuẩn bị"].length },
      { key: "Đang giao", label: "Đang giao", icon: "bi-truck", count: groupedOrders["Đang giao"].length },
      { key: "Hoàn thành", label: "Hoàn thành", icon: "bi-check-circle-fill", count: groupedOrders["Hoàn thành"].length },
      { key: "Đã huỷ", label: "Đã huỷ", icon: "bi-x-circle-fill", count: groupedOrders["Đã huỷ"].length },
    ];

    const currentOrdersAll = groupedOrders[activeStatusTab] || [];
    const totalPages = Math.ceil(currentOrdersAll.length / ORDERS_PER_PAGE);
    const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
    const currentOrders = currentOrdersAll.slice(startIndex, startIndex + ORDERS_PER_PAGE);

    return (
      <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
        <div className="px-4 py-3 d-flex align-items-center justify-content-between" style={{ background: "#ee4d2d", color: "#fff" }}>
          <div className="d-flex align-items-center gap-3">
            <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: 54, height: 54, backgroundColor: "rgba(255,255,255,0.2)" }}>
              <i className="bi bi-bag-check-fill fs-3"></i>
            </div>
            <div>
              <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
              <small className="opacity-75">Xem lại các đơn đã mua và trạng thái giao hàng</small>
            </div>
          </div>
        </div>

        <div className="border-bottom bg-white">
          <div className="nav nav-pills flex-row overflow-x-auto px-4 pt-3" style={{ scrollbarWidth: "none" }}>
            {statusTabs.map((tab) => (
              <button
                key={tab.key}
                className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
                  activeStatusTab === tab.key ? "bg-danger text-white shadow-sm" : "text-muted bg-light border"
                }`}
                style={{ whiteSpace: "nowrap", fontSize: "0.9rem", fontWeight: 400 }}
                onClick={() => {
                  setActiveStatusTab(tab.key);
                  setCurrentPage(1);
                  setExpandedOrderId(null);
                }}
              >
                <i className={`bi ${tab.icon}`}></i>
                {tab.label}
                {tab.count > 0 && (
                  <span className="badge rounded-pill ms-2" style={{
                    backgroundColor: activeStatusTab === tab.key ? "rgba(255,255,255,0.3)" : "#ee4d2d",
                    fontSize: "0.65rem"
                  }}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="card-body p-4 p-lg-5" style={{ width: "108%" ,paddingLeft: "0px !important"}}>
          {currentOrders.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
              <p className="mt-3 text-muted">
                {activeStatusTab === "all" ? "Chưa có đơn hàng nào." : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
              </p>
            </div>
          ) : (
            <>
              <div className="table-responsive rounded-4 shadow-sm" style={{width: "100%" }}>
                <table className="table mb-0 align-middle">
                  <thead style={{ backgroundColor: "#fdf4f3" }}>
                    <tr>
                      <th>Mã đơn hàng</th>
                      <th>Ngày đặt</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái đơn hàng</th>
                      <th>Trạng thái thanh toán</th>
                      <th className="text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.map((order) => (
                      <React.Fragment key={order.id}>
                        <tr style={{ backgroundColor: expandedOrderId === order.id ? "#fff8f7" : "transparent" }}>
                          <td className="fw-semibold text-danger">{order.code}</td>
                          <td>{order.orderDate}</td>
                          <td className="text-danger fw-bold">{formatCurrency(order.total)} đ</td>
                          <td>{renderOrderStatusChip(order.status)}</td>
                          <td>{renderPaymentStatusChip(order.paymentStatus)}</td>
                          <td className="text-center">
                            <button
                              className="btn btn-sm btn-outline-danger rounded-pill px-3"
                              onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
                            >
                              <i className={`bi ${expandedOrderId === order.id ? "bi-chevron-up" : "bi-chevron-down"} me-1`}></i>
                              {expandedOrderId === order.id ? "Ẩn" : "Chi tiết"}
                            </button>
                          </td>
                        </tr>

                        {expandedOrderId === order.id && (
                          <tr>
                            <td colSpan="6" className="p-0 bg-white">
                              <div className="p-4 border-top border-danger">
                                <div className="row g-4">
                                  <div className="col-lg-8">
                                    <h6 className="fw-semibold mb-3 text-danger">Sản phẩm trong đơn</h6>
                                    <div className="bg-white rounded-3 shadow-sm">
                                      <table className="table mb-0">
                                        <thead className="table-light">
                                          <tr>
                                            <th>Sản phẩm</th>
                                            <th className="text-center">SL</th>
                                            <th className="text-end">Thành tiền</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {order.items.map((item, idx) => (
                                            <tr key={idx}>
                                              <td className="fw-medium">{item.name}</td>
                                              <td className="text-center text-muted">x{item.qty}</td>
                                              <td className="text-end text-danger">{formatCurrency(item.lineTotal)} đ</td>
                                            </tr>
                                          ))}
                                          <tr className="table-danger text-white">
                                            <td colSpan="2" className="text-end fw-bold">Tổng cộng:</td>
                                            <td className="text-end fw-bold">{formatCurrency(order.total)} đ</td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>

                                  <div className="col-lg-4">
                                    <div className="d-grid gap-3">
                                      {order.status === "Đã huỷ" ? (
                                        <button className="btn btn-secondary rounded-pill" disabled>Đã hủy</button>
                                      ) : order.status === "Hoàn thành" || order.status === "Đang giao" ? (
                                        <button className="btn btn-secondary rounded-pill" disabled>Không thể hủy</button>
                                      ) : (
                                        <button className="btn btn-outline-danger rounded-pill" onClick={() => openCancelModal(order)}>
                                          Hủy đơn hàng
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  <nav>
                    <ul className="pagination pagination-lg">
                      <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>Trước</button>
                      </li>
                      {[...Array(totalPages)].map((_, i) => (
                        <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                          <button className="page-link rounded-pill"
                            style={currentPage === i + 1 ? { backgroundColor: "#ee4d2d", borderColor: "#ee4d2d" } : {}}
                            onClick={() => setCurrentPage(i + 1)}>
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>Sau</button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}

              {/* Toast & Modal */}
              {showSuccessToast && (
                <div className="position-fixed" style={{ bottom: "20px", right: "20px", zIndex: 9999 }}>
                  <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center">
                    <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
                    <div>
                      <strong>Hủy đơn hàng thành công!</strong>
                      <small>Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"</small>
                    </div>
                    <button type="button" className="btn-close ms-4" onClick={() => setShowSuccessToast(false)} />
                  </div>
                </div>
              )}

              <div className={`modal fade ${showCancelModal ? "show" : ""}`} style={{ display: showCancelModal ? "block" : "none" }} tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content border-danger">
                    <div className="modal-header border-0">
                      <h5 className="modal-title text-danger">Xác nhận hủy đơn hàng</h5>
                      <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
                    </div>
                    <div className="modal-body">
                      <p>Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này không?</p>
                      {orderToCancel && (
                        <div className="bg-light p-3 rounded">
                          <strong>Mã đơn:</strong> {orderToCancel.code}<br />
                          <strong>Tổng tiền:</strong> {formatCurrency(orderToCancel.total)} đ
                        </div>
                      )}
                    </div>
                    <div className="modal-footer border-0">
                      <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>Quay lại</button>
                      <button type="button" className="btn btn-danger rounded-pill px-4" onClick={confirmCancelOrder}>Xác nhận hủy</button>
                    </div>
                  </div>
                </div>
              </div>
              {showCancelModal && <div className="modal-backdrop fade show"></div>}
            </>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-warning" style={{ width: "4rem", height: "4rem" }} role="status"></div>
        <p className="mt-3 fs-5">Đang tải thông tin...</p>
      </div>
    );
  }

  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" />
      <div className="profile-page-wrapper" style={{ paddingTop: TOP_OFFSET, paddingBottom: 60, backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
        <div className="container" style={{ maxWidth: "1400px" }}>
          <div className="row g-4">
            <div className="col-lg-3">
              <div className="card border-0 shadow-sm rounded-4 p-3 sticky-top" style={{ top: TOP_OFFSET + 20 }}>
                <div className="d-flex align-items-center mb-4">
                  <div className="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center me-3" style={{ width: 60, height: 60 }}>
                    <i className="bi bi-person-fill fs-3"></i>
                  </div>
                  <div>
                    <h5 className="mb-0">Xin chào</h5>
                    <strong>{formData.name || "Khách"}</strong>
                  </div>
                </div>
                <hr />
                <button
                  className={`btn w-100 text-start mb-2 rounded-pill py-3 ${activeTab === "profile" ? "btn-warning text-white" : "btn-light"} fw-medium`}
                  onClick={() => setActiveTab("profile")}
                >
                  <i className="bi bi-person-badge me-3"></i> Hồ sơ của tôi
                </button>
                <button
                  className={`btn w-100 text-start rounded-pill py-3 ${activeTab === "orders" ? "btn-danger text-white" : "btn-light"} fw-medium`}
                  onClick={() => setActiveTab("orders")}
                >
                  <i className="bi bi-bag-check me-3"></i> Lịch sử đơn hàng
                </button>
              </div>
            </div>
            <div className="col-lg-9" >
              {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfileForm;