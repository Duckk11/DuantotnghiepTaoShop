/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Dùng chung CSS với Login
import styles from "../assets/css/static-login.module.css";

export default function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validatePassword = (password) => {
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasUppercase && hasSpecialChar;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validatePassword(form.password)) {
      setMessage("❌ Mật khẩu phải chứa ít nhất 1 chữ hoa và 1 ký tự đặc biệt.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("❌ Mật khẩu và xác nhận mật khẩu không khớp.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("✅ Đăng ký thành công! Đang chuyển đến trang đăng nhập...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(data.message || "❌ Đăng ký thất bại!");
      }
    } catch (err) {
      console.error("❌ Lỗi:", err);
      setMessage("❌ Lỗi kết nối server!");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftCol}>
              <div className={styles.smemberContainer}>
                {/* LOGO */}
                <div className={styles.logoGroup}>
                  <img
                    src="https://cdn2.cellphones.com.vn/200x/media/logo/logo-red.svg"
                    alt=" Logo"
                    className={styles.logoMain}
                  />
                  <img
                    src="https://dienthoaivui.com.vn/wp-content/uploads/2021/07/logo-dtv.png"
                    alt="Dien Thoai Vui Logo"
                    className={styles.logoSub}
                  />
                </div>
      
                {/* TITLE */}
                <h2 className={styles.smemberTitle}>
                  Nhập hội khách hàng thành viên{" "}
                  <span className={styles.highlight}>SMEMBER</span>
                </h2>
                <p className={styles.smemberSubtitle}>
                  Để không bỏ lỡ các ưu đãi hấp dẫn từ CellphoneS
                </p>
      
                {/* BOX ƯU ĐÃI */}
                <div className={styles.benefitBox}>
                  <ul>
                    <li>🎁 Chiết khấu đến 5% khi mua các sản phẩm tại CellphoneS</li>
                    <li>🚚 Miễn phí giao hàng cho thành viên SMEM, SVIP</li>
                    <li>🎂 Tặng voucher sinh nhật đến 500.000đ</li>
                    <li>♻️ Trợ giá thu cũ lên đời đến 1 triệu</li>
                    <li>🎫 Tháng hạng nhận voucher đến 300.000đ</li>
                    <li>📘 Ưu đãi thêm 10% cho S-Student/S-Teacher</li>
                  </ul>
      
                  <a href="#" className={styles.detailLink}>
                    Xem chi tiết chính sách ưu đãi Smember →
                  </a>
                </div>
      
                {/* HÌNH MASCOT */}
                <img
                  src="/images/smember-gift.png"
                  alt="Mascot"
                  className={styles.mascot}
                />
              </div>
            </div>

      <div className={styles.rightColregister}>
        <div className={styles.cardregister}>
          <div className="text-center">
            <img
              src="https://cdn.tgdd.vn/2020/03/banner/logo-cellphones-200x200.png"
              className={styles.logo}
              alt="Logo"
            />
          </div>

          <h4 className={styles.title}>Đăng ký tài khoản</h4>
          <p className={styles.subtitle}>
            Tạo tài khoản tại{" "}
            <span style={{ color: "hsl(355, 95%, 47%)", fontWeight: 600 }}>
              Tao Store
            </span>
          </p>

          {message && <div className={styles.error}>{message}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* First name */}
            <div className={styles.inputGroup}>
              <label>Họ</label>
              <input
                type="text"
                name="firstName"
                className={styles.input}
                placeholder=" "
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Last name */}
            <div className={styles.inputGroup}>
              <label>Tên</label>
              <input
                type="text"
                name="lastName"
                className={styles.input}
                placeholder=" "
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Username */}
            <div className={styles.inputGroup}>
              <label>Tên người dùng</label>
              <input
                type="text"
                name="name"
                className={styles.input}
                placeholder=" "
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className={styles.inputGroup}>
              <label>Email</label>
              <input
                type="email"
                name="email"
                className={styles.input}
                placeholder=" "
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className={styles.inputGroup}>
              <label>Mật khẩu</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className={styles.input}
                  placeholder=" "
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <span
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Ẩn" : "Hiện"}
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div className={styles.inputGroup}>
              <label>Xác nhận mật khẩu</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  className={styles.input}
                  placeholder=" "
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <span
                  className={styles.togglePassword}
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? "Ẩn" : "Hiện"}
                </span>
              </div>
            </div>

            <button type="submit" className={styles.button}>
              Đăng ký
            </button>
          </form>

          <div className={styles.textCenter}>
            Đã có tài khoản?
            <a href="/login"> Đăng nhập ngay</a>
          </div>
        </div>
      </div>
    </div>
  );
}
