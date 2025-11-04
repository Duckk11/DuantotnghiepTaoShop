import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ResetPass() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  // ✅ Lấy email và otp từ query URL (vd: /reset-password?email=a@gmail.com&otp=123456)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get("email");
    const otpParam = params.get("otp");
    if (emailParam) setEmail(emailParam);
    if (otpParam) setOtp(otpParam);
  }, []);

  // ✅ Gửi yêu cầu đặt lại mật khẩu
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/users/reset-password", {
        email,
        otp,
        newPassword: password,
      });

      if (res.data.success) {
        setMessage("✅ Đổi mật khẩu thành công! Hãy đăng nhập lại.");
      } else {
        setMessage("❌ " + (res.data.message || "Đổi thất bại!"));
      }
    } catch (err) {
      console.error("Lỗi đổi mật khẩu:", err.response?.data || err);
      setMessage(err.response?.data?.message || "❌ Lỗi khi đổi mật khẩu.");
    }
  };

  return (
    <form onSubmit={handleResetPassword} style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2 className="mb-3 text-center">Đặt lại mật khẩu</h2>

      {!email && (
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      )}

      {!otp && (
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Mã OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
      )}

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Mật khẩu mới"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit" className="btn btn-primary w-100">
        Đặt lại mật khẩu
      </button>

      {message && (
        <div className="alert alert-info mt-3 text-center">{message}</div>
      )}
    </form>
  );
}
