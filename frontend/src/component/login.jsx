/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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
        navigate("/"); // đăng nhập xong chuyển về homepage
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

  // Nếu đã login thì tự động chuyển về homepage, không cần show “Xin chào”
  if (user) {
    navigate("/");
    return null; // không render gì
  }

  // Nếu chưa đăng nhập thì show form
  return (
    <main>
      <section className="my-100">
        <div className="container">
          <div className="row justify-content-center align-items-center px-3">
            {/* <div className="col-12 col-md-6 col-lg-4">
              <div className="mb-5">
                <h1 className="mb-1 h2 fw-bold">Login</h1>
                <p>Welcome back! Enter your email to get started.</p>
              </div>
              {error && <div className="text-danger mb-2">{error}</div>}
              <form onSubmit={handleLogin}>
                <div className="row g-3">
                  <div className="col-12">
                    <label
                      htmlFor="formSigninEmail"
                      className="form-label visually-hidden"
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="formSigninEmail"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label
                      htmlFor="formSigninPassword"
                      className="form-label visually-hidden"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="formSigninPassword"
                      placeholder="*****"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="d-flex justify-content-between">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="flexCheckDefault"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="flexCheckDefault"
                      >
                        Remember me
                      </label>
                    </div>
                    <div>
                      Forgot password?{" "}
                      <a href="/forgot-password" className="text-primary">
                        Reset It
                      </a>
                    </div>
                  </div>
                  <div className="col-12 d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? "Đang đăng nhập..." : "Sign In"}
                    </button>
                  </div>
                  <div>
                    Don’t have an account?{" "}
                    <a href="/signup" className="text-primary">
                      Sign Up
                    </a>
                  </div>
                </div>
              </form>
            </div> */}
            <div
        className="p-4 rounded shadow-sm bg-white border"
        style={{
          width: "100%",
          maxWidth: "380px",
          borderTop: "4px solid #f6891a", // màu đỏ CellphoneS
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

        <h4 className="fw-bold text-center mb-3 text-dark">Đăng nhập</h4>
        <p className="text-center text-muted mb-4 small">
          Chào mừng bạn quay lại <span className=" fw-semibold" style={{ color: "#f6891a" }} >Tao Store</span>
        </p>

        {error && <div className="text-danger text-center mb-3">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Nhập email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="text-end mb-3">
            <a href="/forgot-password" className="small" style={{ color: "#f6891a" }}>
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            className="btn btn-danger w-100 py-2 fw-bold"
            disabled={loading}
            style={{ backgroundColor: "#f6891a", border: "none" }}
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className="text-center mt-3">
          <span className="text-muted small">Chưa có tài khoản?</span>{" "}
          <a href="/signup" className="small fw-semibold" style={{ color: "#f6891a" }}>
            Đăng ký ngay
          </a>
        </div>
      </div> 
          </div>
        </div>
      </section>
    </main>
  );
}
