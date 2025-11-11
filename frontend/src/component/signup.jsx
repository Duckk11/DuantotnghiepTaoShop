

/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

export default function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // ✅ Dùng để chuyển hướng

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🧩 Regex kiểm tra mật khẩu: ít nhất 1 chữ hoa + 1 ký tự đặc biệt
  const validatePassword = (password) => {
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasUppercase && hasSpecialChar;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!form.password) {
      setMessage("❌ Mật khẩu không được để trống.");
      return;
    }

    if (!validatePassword(form.password)) {
      setMessage("❌ Mật khẩu phải chứa ít nhất 1 chữ cái viết hoa và 1 ký tự đặc biệt.");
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
        setForm({
          firstName: "",
          lastName: "",
          name: "",
          email: "",
          password: "",
        });

        // ⏳ Chờ 2 giây rồi chuyển sang trang login
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setMessage(data.message || "❌ Đăng ký thất bại!");
      }
    } catch (err) {
      console.error("❌ Lỗi đăng ký:", err);
      setMessage("❌ Lỗi kết nối server!");
    }
  };

  return (
    <main>
      <section className="my-100">
        <div className="container">
          <div className="row justify-content-center align-items-center px-3">
            {/* <div className="col-12 col-md-6 col-lg-4">
              <div className="mb-5">
                <h1 className="mb-1 h2 fw-bold">Signup</h1>
                <p>Welcome back! Enter your email to get started.</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col">
                    <input
                      type="text"
                      className="form-control"
                      name="firstName"
                      placeholder="First Name"
                      required
                      value={form.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col">
                    <input
                      type="text"
                      className="form-control"
                      name="lastName"
                      placeholder="Last Name"
                      required
                      value={form.lastName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      placeholder="Username"
                      required
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Email"
                      required
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Mật khẩu (ít nhất 1 ký tự đặc biệt & 1 chữ hoa)"
                      required
                      value={form.password}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12 d-grid">
                    <button type="submit" className="btn btn-primary">
                      Register
                    </button>
                  </div>
                  {message && (
                    <div className="col-12">
                      <div className="alert alert-info py-2 text-center">{message}</div>
                    </div>
                  )}
                  <p className="text-center">
                    <small>
                      By continuing, you agree to our{" "}
                      <a href="#!" className="text-primary">
                        Terms of Service
                      </a>{" "}
                      &amp;{" "}
                      <a href="#!" className="text-primary">
                        Privacy Policy
                      </a>
                    </small>
                  </p>
                </div>
              </form>
            </div> */}

                <div
        className="p-4 rounded shadow-sm bg-white border"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderTop: "4px solid #d70018", // màu đỏ CellphoneS
        }}
      >
        <div className="text-center mb-4">
          <img
            src="https://cdn.tgdd.vn/2020/03/banner/logo-cellphones-200x200.png"
            alt="Tao Store Logo"
            width="80"
            height="80"
          />
        </div>

        <h4 className="fw-bold text-center mb-3 text-dark">Đăng ký tài khoản</h4>
        <p className="text-center text-muted mb-4 small">
          Trở thành thành viên của{" "}
          <span style={{ color: "#f6891a" }} className="fw-semibold">
            Tao Store
          </span>
        </p>

        {message && <div className="alert alert-info py-2 text-center">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3 d-flex gap-2">
            <input
              type="text"
              className="form-control"
              name="firstName"
              placeholder="Họ"
              required
              value={form.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              className="form-control"
              name="lastName"
              placeholder="Tên"
              required
              value={form.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              name="name"
              placeholder="Tên người dùng"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="Nhập email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Mật khẩu (ít nhất 1 chữ hoa & 1 ký tự đặc biệt)"
              required
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 py-2 fw-bold text-white"
            style={{ backgroundColor: "#f6891a", border: "none" }}
          >
            Đăng ký
          </button>
        </form>

        <div className="text-center mt-3">
          <span className="text-muted small">Đã có tài khoản?</span>{" "}
          <a href="/login" className="small fw-semibold" style={{ color: "#f6891a" }}>
            Đăng nhập ngay
          </a>
        </div>
      </div>
          </div>
        </div>
      </section>
    </main>
  );
}
