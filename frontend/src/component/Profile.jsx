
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
  if (s === "hoan-thanh" || s === "hoanthanh") return "Hoàn thành";
  if (s === "da-xac-nhan" || s === "daxacnhan") return "Đã xác nhận";
  if (s === "dang-chuan-bi" || s === "dangchuanbi") return "Đang chuẩn bị";
  if (s === "dang-giao" || s === "danggiao") return "Đang giao";
  if (s === "cho-xac-nhan" || s === "choxacnhan") return "Chờ xác nhận";
  if (s === "da-huy" || s === "dahuy" || s === "huy") return "Đã huỷ";
  return trangThai;
};

const mapPaymentStatus = (trangThaiThanhToan) => {
  if (!trangThaiThanhToan) return "";
  const s = trangThaiThanhToan.toLowerCase();
  if (s === "da-thanh-toan" || s === "dathanhtoan") return "Đã thanh toán";
  if (s === "chua-thanh-toan" || s === "chuathanhtoan") return "Chưa thanh toán";
  if (s === "cho-xac-nhan-chuyen-khoan" || s === "choxacnhanchuyenkhoan")
    return "Chờ xác nhận chuyển khoản";
  if (s === "da-hoan-tien" || s === "dahoantien") return "Đã hoàn tiền";
  return trangThaiThanhToan;
};

const normalizeOrder = (raw) => {
  const id = raw._id;
  const code = raw.maDonHang || id;
  const userId =
    typeof raw.user === "string"
      ? raw.user
      : raw.user && typeof raw.user === "object"
      ? raw.user._id
      : "";
  const total = raw.tongTien || 0;
  const statusLabel = mapOrderStatus(raw.trangThai);
  const paymentStatusLabel = mapPaymentStatus(
    raw.trangThaiThanhToan || raw.thanhToan || raw.trangThaiThanhToanDonHang
  );
  const orderDate = formatDateTime(raw.createdAt);

  const items = (raw.items || []).map((item, idx) => {
    const name =
      item.tenSanPham ||
      item.name ||
      item.productName ||
      item.title ||
      `Sản phẩm ${idx + 1}`;
    const qty = item.soLuong || item.quantity || item.qty || 1;
    const price = item.giaBan || item.price || 0;

    return {
      name,
      qty,
      price,
      lineTotal: item.thanhTien || price * qty,
    };
  });

  return {
    raw,
    id,
    code,
    userId,
    total,
    status: statusLabel,
    statusRaw: raw.trangThai,
    paymentStatus: paymentStatusLabel,
    paymentStatusRaw:
      raw.trangThaiThanhToan || raw.thanhToan || raw.trangThaiThanhToanDonHang,
    orderDate,
    items,
  };
};

// ================================================================
const UserProfileForm = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [formData, setFormData] = useState({
    lastName: "", firstName: "", name: "", email: "", phoneNumber: "", address: "",
  });
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "" });
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: "" });
  const [activeStatusTab, setActiveStatusTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal hủy đơn
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser || !localUser._id) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`);
        const data = await res.json();
        if (data.success && data.data) {
          setFormData({
            lastName: data.data.lastName || "",
            firstName: data.data.firstName || "",
            name: data.data.name || "",
            email: data.data.email || "",
            phoneNumber: data.data.phoneNumber || "",
            address: data.data.address || "",
          });
        }
      } catch (err) { console.error(err); }
    };

    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admindonhang");
        const data = await res.json();
        let allOrders = Array.isArray(data) ? data : (data.data || []);
        const normalized = allOrders.map(normalizeOrder);
        const userOrders = normalized.filter(o => o.userId === localUser._id);
        setOrders(userOrders);
      } catch (err) { console.error(err); }
    };

    Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setExpandedOrderId(null);
  }, [activeStatusTab]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handlePasswordChange = (e) => setPasswordData({ ...passwordData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser?._id) return alert("Không tìm thấy thông tin người dùng!");

    try {
      const res = await fetch(`http://localhost:5000/api/users/update/${localUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        alert("Cập nhật hồ sơ thành công!");
        localStorage.setItem("user", JSON.stringify(data.data));
      } else alert("Cập nhật thất bại: " + data.message);
    } catch (error) { alert("Có lỗi xảy ra!"); }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!passwordData.currentPassword || !passwordData.newPassword) return alert("Vui lòng nhập đầy đủ!");

    try {
      const res = await fetch(`http://localhost:5000/api/users/change-password/${localUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwordData),
      });
      const data = await res.json();
      if (data.success) {
        alert("Đổi mật khẩu thành công!");
        setPasswordData({ currentPassword: "", newPassword: "" });
      } else alert(data.message);
    } catch (error) { alert("Có lỗi xảy ra!"); }
  };

  const toggleOrderDetail = (orderId) => {
    setExpandedOrderId(prev => (prev === orderId ? null : orderId));
    setReviewData({ rating: 5, comment: "" });
  };

  const handleReviewChange = (field, value) => {
    setReviewData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const order = orders.find(o => o.id === expandedOrderId);
    alert(`Đã gửi đánh giá cho đơn ${order.code}\nSao: ${reviewData.rating}\nNội dung: ${reviewData.comment}`);
    setReviewData({ rating: 5, comment: "" });
  };

  // === HỦY ĐƠN HÀNG – GỌI API PUT /api/admindonhang/:id ===
  const openCancelModal = (order) => {
    setOrderToCancel(order);
    setShowCancelModal(true);
  };

  const confirmCancelOrder = async () => {
    if (!orderToCancel) return;

    try {
      const res = await fetch(`http://localhost:5000/api/admindonhang/${orderToCancel.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          // Nếu cần token thì thêm ở đây
          // "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          trangThai: "da-huy" // hoặc "huy" tùy backend
        })
      });

      const data = await res.json();

      if (data.success) {
        alert(`Đơn hàng ${orderToCancel.code} đã được hủy thành công!`);
        setOrders(prev => prev.map(o =>
          o.id === orderToCancel.id
            ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" }
            : o
        ));
        setExpandedOrderId(null);
      } else {
        alert("Hủy đơn thất bại: " + (data.message || "Lỗi không xác định"));
      }
    } catch (err) {
      console.error("Lỗi khi hủy đơn:", err);
      alert("Có lỗi xảy ra khi hủy đơn hàng!");
    } finally {
      setShowCancelModal(false);
      setOrderToCancel(null);
    }
  };

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-danger" role="status"></div>
        <p className="mt-2">Đang tải thông tin...</p>
      </div>
    );
  }

  // ==== CHIP TRẠNG THÁI ===
  const renderOrderStatusChip = (status) => {
    const s = (status || "").toLowerCase();
    let bg = "#ee4d2d", color = "#fff";
    if (s.includes("hoàn thành")) bg = "#28a745";
    else if (s.includes("huỷ") || s.includes("hủy")) bg = "#6c757d";
    else if (s.includes("chờ xác nhận")) { bg = "#fd9725"; color = "#fff"; }
    return (
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem",
        fontWeight: 600, backgroundColor: bg, color
      }}>
        {status}
      </span>
    );
  };

  const renderPaymentStatusChip = (status) => {
    const s = (status || "").toLowerCase();
    let bg = "#ee4d2d", color = "#fff";
    if (s.includes("đã thanh toán")) bg = "#28a745";
    else if (s.includes("chưa thanh toán") || s.includes("hoàn tiền")) bg = "#dc3545";
    else if (s.includes("chờ xác nhận")) bg = "#fd9725";
    return (
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: "4px 12px", borderRadius: 999, fontSize: "0.8rem",
        fontWeight: 600, backgroundColor: bg, color
      }}>
        {status}
      </span>
    );
  };

  // ==== TAB PROFILE (giữ nguyên) ====
  const renderProfileTab = () => (
    <div className="card border-0 shadow-lg" style={{ borderRadius: 18, overflow: "hidden" }}>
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
        <div className="row g-4">
          <div className="col-lg-6 border-end">
            <h6 className="fw-semibold mb-3 text-uppercase text-muted">Thông tin cá nhân</h6>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Tên đăng nhập</label>
                <input type="text" className="form-control form-control-lg" name="name" value={formData.name} onChange={handleChange} placeholder="Nhập tên đăng nhập" />
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Họ</label>
                  <input type="text" className="form-control form-control-lg" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Nhập họ" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tên</label>
                  <input type="text" className="form-control form-control-lg" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Nhập tên" />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control form-control-lg" name="email" value={formData.email} onChange={handleChange} placeholder="Nhập địa chỉ email" />
                <small className="text-muted">Dùng để nhận thông tin đơn hàng và khôi phục mật khẩu.</small>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Số điện thoại</label>
                <input type="text" className="form-control form-control-lg" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Nhập số điện thoại" />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Địa chỉ</label>
                <textarea className="form-control form-control-lg" name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Nhập địa chỉ nhận hàng của bạn" />
              </div>
              <div className="text-end mt-3">
                <button type="submit" className="btn btn-lg rounded-pill px-5 text-white" style={{ backgroundColor: "#f6891a", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(246,137,26,0.35)" }}>
                  <i className="bi bi-save me-2"></i> Lưu thay đổi
                </button>
              </div>
            </form>
          </div>

          <div className="col-lg-6">
            <h6 className="fw-semibold mb-3 text-uppercase text-muted">Bảo mật & mật khẩu</h6>
            <div className="mb-4 p-3 rounded-4" style={{ background: "linear-gradient(135deg, #ffe5e7 0%, #ffecef 40%, #ffe1e3 100%)" }}>
              <h5 className="fw-semibold mb-2">Bảo mật tài khoản</h5>
              <p className="mb-2 text-muted small">Đổi mật khẩu thường xuyên giúp tài khoản của bạn an toàn hơn.</p>
            </div>
            <form onSubmit={handlePasswordSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Mật khẩu hiện tại</label>
                <input type="password" className="form-control form-control-lg" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} placeholder="Nhập mật khẩu hiện tại" />
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold">Mật khẩu mới</label>
                <input type="password" className="form-control form-control-lg" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} placeholder="Nhập mật khẩu mới" />
              </div>
              <div className="text-end">
                <button type="submit" className="btn btn-lg rounded-pill px-5 text-white" style={{ backgroundColor: "#dc3545", border: "none", fontWeight: 600, boxShadow: "0 8px 18px rgba(220,53,69,0.35)" }}>
                  <i className="bi bi-shield-lock me-2"></i> Đổi mật khẩu
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  // ==== TAB ĐƠN HÀNG – ĐÃ GỌI API PUT ĐÚNG ===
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
    const totalItems = currentOrdersAll.length;
    const totalPages = Math.ceil(totalItems / ORDERS_PER_PAGE);
    const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
    const currentOrders = currentOrdersAll.slice(startIndex, startIndex + ORDERS_PER_PAGE);

    return (
      <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
        {/* Header đỏ */}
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

        {/* Tabs trạng thái */}
        <div className="border-bottom bg-white">
          <div className="nav nav-pills flex-row overflow-x-auto px-4 pt-3" style={{ scrollbarWidth: "none" }}>
            {statusTabs.map((tab) => (
              <button
                key={tab.key}
                className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
                  activeStatusTab === tab.key ? "bg-danger text-white shadow-sm" : "text-muted bg-light border"
                }`}
                style={{ whiteSpace: "nowrap", fontSize: "0.9rem", fontWeight: 600 }}
                onClick={() => setActiveStatusTab(tab.key)}
              >
                <i className={`bi ${tab.icon}`}></i>
                {tab.label}
                {tab.count > 0 && (
                  <span className="badge rounded-pill ms-1" style={{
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

        <div className="card-body p-4 p-lg-5">
          {currentOrders.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
              <p className="mt-3 text-muted">
                {activeStatusTab === "all" ? "Chưa có đơn hàng nào." : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
              </p>
            </div>
          ) : (
            <>
              <div className="table-responsive rounded-4 shadow-sm">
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
                              onClick={() => toggleOrderDetail(order.id)}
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
                                      {/* NÚT HỦY ĐÚNG THEO TRẠNG THÁI */}
                                      {order.status === "Đã huỷ" ? (
                                        <button className="btn btn-secondary rounded-pill" disabled>
                                          <i className="bi bi-x-circle-fill me-2"></i>Đã hủy
                                        </button>
                                      ) : order.status === "Hoàn thành" ? (
                                        <button className="btn btn-secondary rounded-pill" disabled>
                                          <i className="bi bi-lock-fill me-2"></i>Không thể hủy
                                        </button>
                                      ) : (
                                        <button
                                          className="btn btn-outline-danger rounded-pill"
                                          onClick={() => openCancelModal(order)}
                                        >
                                          <i className="bi bi-x-circle me-2"></i>Hủy đơn hàng
                                        </button>
                                      )}

                                      {/* Đánh giá */}
                                      <div>
                                        <h6 className="fw-semibold mb-3 text-danger">Đánh giá đơn hàng</h6>
                                        <form onSubmit={handleSubmitReview}>
                                          <div className="mb-3">
                                            <label className="form-label small text-muted">Mức độ hài lòng</label>
                                            <div className="d-flex gap-2">
                                              {[1,2,3,4,5].map((star) => (
                                                <button
                                                  key={star}
                                                  type="button"
                                                  className={`btn btn-sm rounded-circle border-0 ${reviewData.rating >= star ? "btn-danger text-white" : "btn-outline-secondary"}`}
                                                  style={{ width: 36, height: 36 }}
                                                  onClick={() => handleReviewChange("rating", star)}
                                                >
                                                  ★
                                                </button>
                                              ))}
                                            </div>
                                          </div>
                                          <div className="mb-3">
                                            <textarea
                                              className="form-control form-control-sm"
                                              rows="3"
                                              placeholder="Chia sẻ trải nghiệm của bạn..."
                                              value={reviewData.comment}
                                              onChange={(e) => handleReviewChange("comment", e.target.value)}
                                            />
                                          </div>
                                          <button type="submit" className="btn btn-danger btn-sm w-100 rounded-pill">
                                            Gửi đánh giá
                                          </button>
                                        </form>
                                      </div>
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

              {/* PHÂN TRANG */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  <nav>
                    <ul className="pagination pagination-lg">
                      <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
                          <i className="bi bi-chevron-left"></i>
                        </button>
                      </li>
                      {[...Array(totalPages)].map((_, i) => (
                        <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                          <button
                            className="page-link rounded-pill"
                            style={currentPage === i + 1 ? { backgroundColor: "#ee4d2d", borderColor: "#ee4d2d" } : {}}
                            onClick={() => setCurrentPage(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <button className="page-link rounded-pill" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}

              {/* MODAL XÁC NHẬN HỦY */}
              <div className={`modal fade ${showCancelModal ? "show" : ""}`} style={{ display: showCancelModal ? "block" : "none" }} tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content border-danger">
                    <div className="modal-header border-0">
                      <h5 className="modal-title text-danger"><i className="bi bi-exclamation-triangle-fill me-2"></i>Xác nhận hủy đơn hàng</h5>
                      <button type="button" className="btn-close" onClick={() => setShowCancelModal(false)}></button>
                    </div>
                    <div className="modal-body">
                      <p>Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này không?</p>
                      {orderToCancel && (
                        <div className="bg-light p-3 rounded">
                          <strong>Mã đơn:</strong> {orderToCancel.code}<br/>
                          <strong>Tổng tiền:</strong> {formatCurrency(orderToCancel.total)} đ
                        </div>
                      )}
                      <small className="text-muted d-block mt-2">Hành động này không thể hoàn tác.</small>
                    </div>
                    <div className="modal-footer border-0">
                      <button type="button" className="btn btn-secondary rounded-pill px-4" onClick={() => setShowCancelModal(false)}>
                        Quay lại
                      </button>
                      <button type="button" className="btn btn-danger rounded-pill px-4" onClick={confirmCancelOrder}>
                        <i className="bi bi-check2 me-2"></i>Xác nhận hủy
                      </button>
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

  return (
    <div className="profile-page-wrapper" style={{ paddingTop: TOP_OFFSET, paddingBottom: 60, backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <div className="container" style={{ maxWidth: "100%" }}>
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: 40, height: 40, backgroundColor: "#ffe3c2" }}>
                  <i className="bi bi-person-circle fs-5 text-warning"></i>
                </div>
                <div>
                  <div className="fw-semibold">Tài khoản của tôi</div>
                  <small className="text-muted">Quản lý & cài đặt</small>
                </div>
              </div>
              <hr />
              <button
                className={`btn w-100 text-start mb-2 rounded-pill py-2 ${activeTab === "profile" ? "btn-warning text-white shadow-sm" : "btn-outline-secondary"}`}
                onClick={() => { setActiveTab("profile"); setExpandedOrderId(null); }}
              >
                <i className="bi bi-person-badge me-2"></i> Hồ sơ của tôi
              </button>
              <button
                className={`btn w-100 text-start rounded-pill py-2 ${activeTab === "orders" ? "btn-danger text-white shadow-sm" : "btn-outline-secondary"}`}
                onClick={() => { setActiveTab("orders"); setExpandedOrderId(null); }}
              >
                <i className="bi bi-bag-check me-2"></i> Lịch sử đơn hàng
              </button>
            </div>
          </div>

          <div className="col-md-9">
            {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileForm;