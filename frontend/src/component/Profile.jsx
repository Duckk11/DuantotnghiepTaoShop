/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const UserProfileForm = () => {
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

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    if (!localUser || !localUser._id) {
      setLoading(false);
      return;
    }

    // 🧩 Lấy thông tin user theo _id
    fetch(`http://localhost:5000/api/users/${localUser._id}`)
      .then((res) => res.json())
      .then((data) => {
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
      })
      .catch((err) => console.error("❌ Lỗi khi lấy user:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  // 🧩 Cập nhật thông tin user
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

  // 🔐 Đổi mật khẩu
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

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-2">Đang tải thông tin...</p>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ maxWidth: "850px" }}>
      <div className="card border-0 shadow-lg" style={{ borderRadius: "16px" }}>
        {/* Header */}
        <div
          className="card-header text-white py-3"
          style={{
            backgroundColor: "#f6891a",
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        >
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-person-circle me-2"></i>Thông tin cá nhân
          </h5>
        </div>

        {/* Body */}
        <div className="card-body px-5 py-4">
          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-4">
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

            {/* Họ và Tên */}
            <div className="row">
              <div className="col-md-6 mb-4">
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
              <div className="col-md-6 mb-4">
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

            {/* Email */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control form-control-lg"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Nhập địa chỉ email"
              />
            </div>

            {/* Số điện thoại */}
            <div className="mb-4">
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

            {/* Địa chỉ */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Địa chỉ</label>
              <textarea
                className="form-control form-control-lg"
                name="address"
                rows="2"
                value={formData.address}
                onChange={handleChange}
                placeholder="Nhập địa chỉ của bạn"
              ></textarea>
            </div>

            <div className="text-end mt-4">
              <button
                type="submit"
                className="btn btn-lg rounded-pill px-5 text-white"
                style={{
                  backgroundColor: "#f6891a",
                  border: "none",
                  fontWeight: "600",
                }}
              >
                <i className="bi bi-save me-2"></i>Lưu thay đổi
              </button>
            </div>
          </form>

          {/* 🔐 Form đổi mật khẩu */}
          <hr className="my-5" />
          <h5 className="fw-semibold mb-4">
            <i className="bi bi-key-fill me-2 text-warning"></i>Đổi mật khẩu
          </h5>

          <form onSubmit={handlePasswordSubmit}>
            <div className="row">
              <div className="col-md-6 mb-4">
                <label className="form-label fw-semibold">Mật khẩu hiện tại</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Nhập mật khẩu hiện tại"
                />
              </div>
              <div className="col-md-6 mb-4">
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
            </div>

            <div className="text-end">
              <button
                type="submit"
                className="btn btn-lg rounded-pill px-5 text-white"
                style={{
                  backgroundColor: "#dc3545",
                  border: "none",
                  fontWeight: "600",
                }}
              >
                <i className="bi bi-shield-lock me-2"></i>Đổi mật khẩu
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfileForm;
