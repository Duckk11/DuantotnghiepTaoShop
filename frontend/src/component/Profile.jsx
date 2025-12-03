/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const TOP_OFFSET = 190; // chỉnh theo chiều cao header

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
  return d.toLocaleString("vi-VN"); // ví dụ: 14:30:41 1/12/2025
};

// Chuẩn hoá trạng thái đơn từ slug sang tiếng Việt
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

// Chuẩn hoá trạng thái thanh toán từ slug sang tiếng Việt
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

// Chuẩn hoá 1 đơn hàng từ API về format dùng cho UI
const normalizeOrder = (raw) => {
  const id = raw._id;
  const code = raw.maDonHang || id;

  // user: trong JSON là chuỗi id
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

  // items: mảng sản phẩm
  const items = (raw.items || []).map((item, idx) => {
    const name =
      item.tenSanPham ||
      item.name ||
      item.productName ||
      item.title ||
      `Sản phẩm ${idx + 1}`;
    const qty = item.soLuong || item.quantity || item.qty || 1;
    const price = item.giaBan || item.price || 0; // giá 1 sp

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
  const [activeTab, setActiveTab] = useState("profile"); // profile | orders

  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    name: "",
    email: "",
    phoneNumber: "",
    address: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [loading, setLoading] = useState(true);

  // Đơn hàng lấy từ API
  const [orders, setOrders] = useState([]);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser || !localUser._id) {
      setLoading(false);
      return;
    }

    // ----- API lấy thông tin user -----
    const fetchUser = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/users/${localUser._id}`
        );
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
      } catch (err) {
        console.error("❌ Lỗi khi lấy user:", err);
      }
    };

    // ----- API lấy danh sách đơn hàng + lọc theo user đang login -----
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admindonhang");
        const data = await res.json();

        let allOrders = [];
        if (Array.isArray(data)) {
          allOrders = data;
        } else if (Array.isArray(data.data)) {
          allOrders = data.data;
        }

        // Chuẩn hoá
        let normalized = allOrders.map(normalizeOrder);

        // Lọc theo user đang đăng nhập (field user trong JSON là id user)
        const userId = localUser._id;
        const userOrders = normalized.filter((o) => o.userId === userId);

        setOrders(userOrders);
      } catch (err) {
        console.error("❌ Lỗi khi lấy đơn hàng:", err);
      }
    };

    Promise.all([fetchUser(), fetchOrders()]).finally(() =>
      setLoading(false)
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser || !localUser._id) {
      alert("❌ Không tìm thấy thông tin người dùng!");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/update/${localUser._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (data.success) {
        alert("✅ Cập nhật hồ sơ thành công!");
        localStorage.setItem("user", JSON.stringify(data.data));
      } else {
        alert("❌ Cập nhật thất bại: " + data.message);
      }
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật:", error);
      alert("⚠️ Có lỗi xảy ra khi cập nhật!");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser || !localUser._id) {
      alert("❌ Không tìm thấy thông tin người dùng!");
      return;
    }

    if (!passwordData.currentPassword || !passwordData.newPassword) {
      alert("⚠️ Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới!");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/change-password/${localUser._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(passwordData),
        }
      );

      const data = await res.json();
      if (data.success) {
        alert("✅ Đổi mật khẩu thành công!");
        setPasswordData({ currentPassword: "", newPassword: "" });
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      console.error("❌ Lỗi khi đổi mật khẩu:", error);
      alert("⚠️ Có lỗi xảy ra khi đổi mật khẩu!");
    }
  };

  const handleReviewChange = (field, value) => {
    setReviewData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    // DEMO – sau này thay bằng API rating
    alert(
      `Đã gửi đánh giá cho đơn ${selectedOrder.code}\nSao: ${reviewData.rating}\nNội dung: ${reviewData.comment}`
    );
    setReviewData({ rating: 5, comment: "" });
  };

  if (loading) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: "60vh" }}
      >
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-2">Đang tải thông tin...</p>
      </div>
    );
  }

  // ====== HELPER CHIP TRẠNG THÁI ======

  const baseChipStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "2px 10px",
    borderRadius: 999,
    fontSize: "0.75rem",
    fontWeight: 600,
    whiteSpace: "nowrap",
  };

  const renderOrderStatusChip = (status) => {
    let bg = "#e9ecef";
    let color = "#212529";

    const s = (status || "").toLowerCase();

    if (s.includes("hoàn thành") || s.includes("đã giao")) {
      bg = "#198754";
      color = "#fff";
    } else if (s.includes("đang giao") || s.includes("chuẩn bị")) {
      bg = "#0d6efd";
      color = "#fff";
    } else if (s.includes("huỷ") || s.includes("hủy")) {
      bg = "#6c757d";
      color = "#fff";
    } else if (s.includes("chờ xác nhận") || s.includes("xác nhận")) {
      bg = "#0d6efd";
      color = "#fff";
    }

    return (
      <span style={{ ...baseChipStyle, backgroundColor: bg, color }}>
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            backgroundColor: color === "#fff" ? "#fff" : "#6c757d",
            opacity: 0.9,
          }}
        />
        {status}
      </span>
    );
  };

  const renderPaymentStatusChip = (paymentStatus) => {
    let bg = "#e9ecef";
    let color = "#212529";
    let icon = "⦿";

    const s = (paymentStatus || "").toLowerCase();

    if (s.includes("đã thanh toán") || s.includes("đã xác nhận")) {
      bg = "#198754";
      color = "#fff";
      icon = "✔";
    } else if (s.includes("chưa thanh toán") || s.includes("hoàn tiền")) {
      bg = "#dc3545";
      color = "#fff";
      icon = "✖";
    } else if (s.includes("chờ xác nhận")) {
      bg = "#ffc107";
      color = "#000";
      icon = "⏳";
    }

    return (
      <span style={{ ...baseChipStyle, backgroundColor: bg, color }}>
        <span>{icon}</span>
        {paymentStatus}
      </span>
    );
  };

  // ========= TAB PROFILE =========
  const renderProfileTab = () => (
    <div
      className="card border-0 shadow-lg"
      style={{ borderRadius: 18, overflow: "hidden" }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3"
        style={{
          background:
            "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)",
          color: "#fff",
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 54,
              height: 54,
              backgroundColor: "rgba(255,255,255,0.2)",
            }}
          >
            <i className="bi bi-person-fill fs-3"></i>
          </div>
          <div>
            <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
            <small className="opacity-75">
              Quản lý thông tin cá nhân và bảo mật tài khoản
            </small>
          </div>
        </div>
      </div>

      <div className="card-body p-4 p-lg-5">
        <div className="row g-4">
          <div className="col-lg-6 border-end">
            <h6 className="fw-semibold mb-3 text-uppercase text-muted">
              Thông tin cá nhân
            </h6>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Tên đăng nhập</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nhập tên đăng nhập"
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Họ</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Nhập họ"
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tên</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Nhập tên"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Nhập địa chỉ email"
                />
                <small className="text-muted">
                  Dùng để nhận thông tin đơn hàng và khôi phục mật khẩu.
                </small>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Số điện thoại</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Nhập số điện thoại"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Địa chỉ</label>
                <textarea
                  className="form-control form-control-lg"
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Nhập địa chỉ nhận hàng của bạn"
                />
              </div>

              <div className="text-end mt-3">
                <button
                  type="submit"
                  className="btn btn-lg rounded-pill px-5 text-white"
                  style={{
                    backgroundColor: "#f6891a",
                    border: "none",
                    fontWeight: 600,
                    boxShadow: "0 8px 18px rgba(246,137,26,0.35)",
                  }}
                >
                  <i className="bi bi-save me-2"></i>
                  Lưu thay đổi
                </button>
              </div>
            </form>
          </div>

          <div className="col-lg-6">
            <h6 className="fw-semibold mb-3 text-uppercase text-muted">
              Bảo mật & mật khẩu
            </h6>

            <div
              className="mb-4 p-3 rounded-4"
              style={{
                background:
                  "linear-gradient(135deg, #ffe5e7 0%, #ffecef 40%, #ffe1e3 100%)",
              }}
            >
              <h5 className="fw-semibold mb-2">
                <i className="bi bi-lock-fill me-2 text-danger"></i>
                Bảo mật tài khoản
              </h5>
              <p className="mb-2 text-muted small">
                Đổi mật khẩu thường xuyên giúp tài khoản của bạn an toàn hơn.
                Không chia sẻ mật khẩu với bất kỳ ai.
              </p>
              <ul className="small text-muted mb-0">
                <li>Tối thiểu 8 ký tự</li>
                <li>Nên có cả chữ hoa, chữ thường và số</li>
                <li>Tránh dùng mật khẩu giống các trang khác</li>
              </ul>
            </div>

            <form onSubmit={handlePasswordSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Mật khẩu hiện tại
                </label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Nhập mật khẩu hiện tại"
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Mật khẩu mới</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Nhập mật khẩu mới"
                />
              </div>

              <div className="text-end">
                <button
                  type="submit"
                  className="btn btn-lg rounded-pill px-5 text-white"
                  style={{
                    backgroundColor: "#dc3545",
                    border: "none",
                    fontWeight: 600,
                    boxShadow: "0 8px 18px rgba(220,53,69,0.35)",
                  }}
                >
                  <i className="bi bi-shield-lock me-2"></i>
                  Đổi mật khẩu
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  // ========= TAB ĐƠN HÀNG =========
  const renderOrdersTab = () => (
    <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
      <div
        className="px-4 py-3 d-flex align-items-center justify-content-between"
        style={{
          background:
            "linear-gradient(90deg, #0d6efd 0%, #3f8cff 40%, #74a9ff 100%)",
          color: "#fff",
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 54,
              height: 54,
              backgroundColor: "rgba(255,255,255,0.2)",
            }}
          >
            <i className="bi bi-bag-check-fill fs-3"></i>
          </div>
          <div>
            <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
            <small className="opacity-75">
              Xem lại các đơn đã mua và trạng thái giao hàng
            </small>
          </div>
        </div>
      </div>

      <div className="card-body p-4 p-lg-5">
        <div className="table-responsive rounded-4 shadow-sm mb-4">
          <table className="table mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Mã đơn hàng</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái đơn hàng</th>
                <th>Trạng thái thanh toán</th>
                <th className="text-center" style={{ minWidth: 130 }}>
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    Chưa có đơn hàng nào.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-semibold">{order.code}</td>
                    <td>{order.orderDate}</td>
                    <td>
                      {formatCurrency(order.total)} <sup>đ</sup>
                    </td>
                    <td>{renderOrderStatusChip(order.status)}</td>
                    <td>{renderPaymentStatusChip(order.paymentStatus)}</td>
                    <td
                      className="text-center"
                      style={{ minWidth: 130 }}
                    >
                      <button
                        className="btn btn-sm btn-outline-primary"
                        style={{
                          borderRadius: 999,
                          padding: "4px 12px",
                          fontSize: "0.8rem",
                          whiteSpace: "nowrap",
                        }}
                        onClick={() => setSelectedOrder(order)}
                      >
                        <i className="bi bi-eye me-1"></i>
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ====== CHI TIẾT ĐƠN + ĐÁNH GIÁ ====== */}
        {selectedOrder && (
          <div className="mt-2">
            <div
              className="rounded-4 border overflow-hidden mb-4 w-100"
              style={{ backgroundColor: "#fdfdfd" }}
            >
              <div
                className="px-4 py-3 d-flex justify-content-between align-items-center"
                style={{
                  background:
                    "linear-gradient(90deg,#f9fafb 0%,#e9f2ff 40%,#e0ecff 100%)",
                }}
              >
                <div>
                  <h6 className="mb-1 fw-semibold">
                    Chi tiết đơn hàng{" "}
                    <span className="text-primary">
                      #{selectedOrder.code}
                    </span>
                  </h6>
                  <small className="text-muted">
                    Ngày đặt: {selectedOrder.orderDate}
                  </small>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  style={{
                    borderRadius: 999,
                    border: "1px solid #ced4da",
                    backgroundColor: "#ffffff",
                    padding: "4px 14px",
                    fontSize: "0.8rem",
                    lineHeight: 1.2,
                    cursor: "pointer",
                    flex: "0 0 auto",
                    whiteSpace: "nowrap",
                  }}
                >
                  Đóng
                </button>
              </div>

              <div className="p-4 p-lg-4">
                <div className="row g-4">
                  {/* SẢN PHẨM */}
                  <div className="col-lg-7">
                    <h6 className="fw-semibold mb-2">Sản phẩm trong đơn</h6>
                    <div className="table-responsive rounded-3 bg-white shadow-sm">
                      <table className="table mb-0 align-middle">
                        <thead className="table-light">
                          <tr>
                            <th>Sản phẩm</th>
                            <th className="text-center">Số lượng</th>
                            <th className="text-end">Thành tiền</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(selectedOrder.items || []).map((item, idx) => (
                            <tr key={idx}>
                              <td>{item.name}</td>
                              <td className="text-center">x{item.qty}</td>
                              <td className="text-end">
                                {formatCurrency(item.lineTotal)} <sup>đ</sup>
                              </td>
                            </tr>
                          ))}
                          <tr className="table-light">
                            <td colSpan="2" className="text-end fw-semibold">
                              Tổng cộng:
                            </td>
                            <td className="text-end fw-semibold text-primary">
                              {formatCurrency(selectedOrder.total)} <sup>đ</sup>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* THÔNG TIN ĐƠN + TRẠNG THÁI */}
                  <div className="col-lg-5">
                    <h6 className="fw-semibold mb-2">Thông tin đơn hàng</h6>
                    <div className="p-3 rounded-3 bg-white shadow-sm mb-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small">
                          Trạng thái đơn:
                        </span>
                        {renderOrderStatusChip(selectedOrder.status)}
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small">
                          Trạng thái thanh toán:
                        </span>
                        {renderPaymentStatusChip(selectedOrder.paymentStatus)}
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted small">Ngày đặt:</span>
                        <span className="small">
                          {selectedOrder.orderDate}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted small">
                          Tổng tiền sản phẩm:
                        </span>
                        <span className="small">
                          {formatCurrency(selectedOrder.total)} <sup>đ</sup>
                        </span>
                      </div>
                      <div className="border-top pt-2 mt-2 d-flex justify-content-between">
                        <span className="fw-semibold small">Thành tiền:</span>
                        <span className="fw-semibold text-primary">
                          {formatCurrency(selectedOrder.total)} <sup>đ</sup>
                        </span>
                      </div>
                    </div>

                    {/* ĐÁNH GIÁ ĐƠN HÀNG */}
                    <h6 className="fw-semibold mb-2">Đánh giá đơn hàng</h6>
                    <form onSubmit={handleSubmitReview}>
                      <div className="mb-2">
                        <label className="form-label small text-muted">
                          Mức độ hài lòng
                        </label>
                        <div className="d-flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              className={`btn btn-sm rounded-circle ${
                                reviewData.rating >= star
                                  ? "btn-warning"
                                  : "btn-outline-secondary"
                              }`}
                              style={{ width: 32, height: 32, padding: 0 }}
                              onClick={() =>
                                handleReviewChange("rating", star)
                              }
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label small text-muted">
                          Nhận xét thêm
                        </label>
                        <textarea
                          className="form-control"
                          rows="2"
                          value={reviewData.comment}
                          onChange={(e) =>
                            handleReviewChange("comment", e.target.value)
                          }
                          placeholder="Chia sẻ trải nghiệm mua hàng của bạn..."
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary btn-sm rounded-pill px-4"
                      >
                        Gửi đánh giá
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>

            {/* <p className="mt-1 mb-0 text-muted small">
              * Dữ liệu đơn hàng lấy từ API /api/admindonhang, lọc theo user
              đang đăng nhập (trường <code>user</code> trong JSON).
            </p> */}
          </div>
        )}
      </div>
    </div>
  );

  // ========= LAYOUT CHUNG =========
  return (
    <div
      className="profile-page-wrapper"
      style={{
        paddingTop: TOP_OFFSET,
        paddingBottom: 60,
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <div className="container" style={{ maxWidth: "100%" }}>
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm rounded-4 p-3">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center me-2"
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "#ffe3c2",
                  }}
                >
                  <i className="bi bi-person-circle fs-5 text-warning"></i>
                </div>
                <div>
                  <div className="fw-semibold">Tài khoản của tôi</div>
                  <small className="text-muted">Quản lý & cài đặt</small>
                </div>
              </div>

              <hr />

              <button
                className={`btn w-100 text-start mb-2 rounded-pill py-2 ${
                  activeTab === "profile"
                    ? "btn-warning text-white shadow-sm"
                    : "btn-outline-secondary"
                }`}
                onClick={() => {
                  setActiveTab("profile");
                  setSelectedOrder(null);
                }}
              >
                <i className="bi bi-person-badge me-2"></i>
                Hồ sơ của tôi
              </button>

              <button
                className={`btn w-100 text-start rounded-pill py-2 ${
                  activeTab === "orders"
                    ? "btn-warning text-white shadow-sm"
                    : "btn-outline-secondary"
                }`}
                onClick={() => {
                  setActiveTab("orders");
                  setSelectedOrder(null);
                }}
              >
                <i className="bi bi-bag-check me-2"></i>
                Lịch sử đơn hàng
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
