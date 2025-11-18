/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../assets/css/static-login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...result.data,
            role: result.role,
            isAdmin: result.isAdmin,
            token: result.token,
          })
        );
        navigate("/"); // đăng nhập xong về homepage
        window.location.reload();
      } else {
        setError(result.message || "Đăng nhập thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user?.token}`,
        },
        body: JSON.stringify({ _id: user?._id, token: user?.token }),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.removeItem("user");
        navigate("/"); // logout xong về homepage
      } else {
        setError(result.message || "Đăng xuất thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
    }
    setLoading(false);
  };

  if (user) {
    navigate("/");
    return null;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className="text-center">
          <img
            src="https://cdn.tgdd.vn/2020/03/banner/logo-cellphones-200x200.png"
            alt="Tao Store Logo"
            className={styles.logo}
          />
        </div>

        <h4 className={styles.title}>Đăng nhập</h4>
        <p className={styles.subtitle}>
          Chào mừng bạn quay lại{" "}
          <span style={{ color: "hsl(355, 95%, 47%)", fontWeight: 600 }}>
            Tao Store
          </span>
        </p>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleLogin} className={styles.form}>
          
          {/* Email input */}
          <div className={styles.inputGroup}>
            <label htmlFor="email" className={styles.floatingLabel}>
            Email
          </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              required
              placeholder=" " 
            />
          </div>

          {/* Password input */}
          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.floatingLabel}>
              Mật khẩu
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
              required
              placeholder=" "
            />
          </div>

          <div className="text-end" style={{ marginBottom: "16px" }}>
            <a
              href="/forgot-password"
              className={`${styles.link} ${styles.linkSmall}`}
            >
              Quên mật khẩu?
            </a>
          </div>

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className={styles.textCenter}>
          Chưa có tài khoản?
          <a href="/signup">Đăng ký ngay</a>
        </div>
      </div>
    </div>
  );
}
