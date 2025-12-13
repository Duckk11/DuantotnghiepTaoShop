import React, { useState } from "react";
// import "../assets/css/bootstrap.min.css";
import "../assets/css/static-forgot-password.css";
import logo from "../assets/img/logi_forgot.png";
export default function ForgotPass() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleSendEmail = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        "http://localhost:5000/api/users/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );
      const data = await res.json();

      if (data.success) {
        setMessage("Mã OTP đã được gửi!");
        setStep(2);
      } else {
        setMessage("Không thể gửi email: " + data.message);
      }
    } catch {
      setMessage("Lỗi kết nối server!");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/users/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();

      if (data.success) {
        setMessage("OTP hợp lệ!");
        setTimeout(() => setStep(3), 800);
      } else {
        setMessage("OTP sai hoặc đã hết hạn!");
      }
    } catch {
      setMessage("Lỗi kết nối server!");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    const newPassword = e.target.newPassword.value;

    try {
      const res = await fetch(
        "http://localhost:5000/api/users/reset-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, newPassword }),
        }
      );
      const data = await res.json();

      if (data.success) {
        setMessage("Đổi mật khẩu thành công!");
      } else {
        setMessage("Đổi mật khẩu thất bại!");
      }
    } catch {
      setMessage("Lỗi kết nối server!");
    }
  };

  return (
    <main className="forgot-main">
      <div className="container">
        <div className="auth-wrapper">
          {/* ------- BRAND -------- */}
          <div className="brand">
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                  marginBottom: "-52px",
              }}
            >
              <img
                src={logo}
                alt="Tao Store Logo"
                style={{ width: "350px", height: "200px" }}
              />
            </div>

            <p className="brand-subtitle">
              {step === 1 && "Đặt lại mật khẩu của bạn"}
              {step === 2 && "Xác thực mã OTP"}
              {step === 3 && "Tạo mật khẩu mới"}
            </p>
          </div>

          {/* ------- STEP 1: INPUT EMAIL -------- */}
          {step === 1 && (
            <div className="card" id="formCard">
              <form className="form" onSubmit={handleSendEmail}>
                <div className="instructions">
                  <h2 className="instructions-title">Quên mật khẩu?</h2>
                  <p className="instructions-text">
                    Nhập email và chúng tôi sẽ gửi OTP cho bạn.
                  </p>
                </div>

                <div className="form-group">
                  <label className="label">Email</label>
                  <div className="input-wrapper">
                    <svg
                      className="input-icon"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <path d="M4 4h16v16H4z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <input
                      type="email"
                      className="input"
                      placeholder="Nhập email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Gửi mã OTP
                </button>
              </form>
            </div>
          )}

          {/* ------- STEP 2: INPUT OTP -------- */}
          {step === 2 && (
            <div className="card" id="formCard">
              <form className="form" onSubmit={handleVerifyOtp}>
                <h2 className="instructions-title">Nhập mã OTP</h2>
                <p className="instructions-text">Kiểm tra email của bạn.</p>

                <div className="form-group">
                  <label className="label">Mã OTP</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Nhập OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Xác nhận OTP
                </button>
              </form>
            </div>
          )}

          {/* ------- STEP 3: RESET PASSWORD -------- */}
          {step === 3 && (
            <div className="card" id="formCard">
              <form className="form" onSubmit={handleResetPassword}>
                <h2 className="instructions-title">Đặt lại mật khẩu</h2>

                <div className="form-group">
                  <label className="label">Mật khẩu mới</label>
                  <input
                    type="password"
                    name="newPassword"
                    className="input"
                    placeholder="Nhập mật khẩu mới"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-warning w-100">
                  Cập nhật mật khẩu
                </button>
              </form>
            </div>
          )}

          {/* ------- MESSAGE -------- */}
          {message && (
            <div className="alert alert-info mt-3 text-center">{message}</div>
          )}
        </div>
      </div>
    </main>
  );
}
