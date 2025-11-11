// import React, { useState, useEffect } from "react";
// import axios from "axios";

// export default function ResetPass() {
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   // ✅ Lấy email và OTP từ query string khi component mount
//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     const emailParam = params.get("email") || "";
//     const otpParam = params.get("otp") || "";

//     setEmail(emailParam);
//     setOtp(otpParam);

//     console.log("🔹 Loaded from URL:", { email: emailParam, otp: otpParam });
//   }, []);

//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     // ✅ Kiểm tra dữ liệu trước khi gửi
//     if (!email || !otp || !password) {
//       setMessage("❌ Vui lòng điền đầy đủ email, OTP và mật khẩu mới.");
//       return;
//     }

//     const payload = { email, otp, password };
//     console.log("🔹 Sending reset password data:", payload);

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/users/reset-password",
//         payload
//       );

//       console.log("🔹 Response:", res.data);

//       setMessage(
//         res.data.success
//           ? "✅ Đổi mật khẩu thành công! Hãy đăng nhập lại."
//           : `❌ ${res.data.message}`
//       );
//     } catch (err) {
//       console.error("❌ Lỗi đổi mật khẩu:", err.response?.data || err);
//       setMessage(err.response?.data?.message || "❌ Lỗi khi đổi mật khẩu.");
//     }
//   };

//   return (
//     <form
//       onSubmit={handleResetPassword}
//       style={{ maxWidth: 400, margin: "50px auto" }}
//     >
//       <h2 className="mb-3 text-center">Đặt lại mật khẩu</h2>

//       {/* Email & OTP luôn hiển thị */}
//       <input
//         type="email"
//         className="form-control mb-2"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         required
//         readOnly={!!email} // nếu load từ URL thì không chỉnh
//       />

//       <input
//         type="text"
//         className="form-control mb-2"
//         placeholder="Mã OTP"
//         value={otp}
//         onChange={(e) => setOtp(e.target.value)}
//         required
//         readOnly={!!otp} // nếu load từ URL thì không chỉnh
//       />

//       <input
//         type="password"
//         className="form-control mb-3"
//         placeholder="Mật khẩu mới"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         required
//       />

//       <button type="submit" className="btn btn-primary w-100">
//         Đặt lại mật khẩu
//       </button>

//       {message && (
//         <div className="alert alert-info mt-3 text-center">{message}</div>
//       )}
//     </form>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ dùng để chuyển hướng

export default function ResetPass() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); // ✅ khởi tạo hook điều hướng

  // ✅ Lấy email và OTP từ query string khi component mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get("email") || "";
    const otpParam = params.get("otp") || "";

    setEmail(emailParam);
    setOtp(otpParam);

    console.log("🔹 Loaded from URL:", { email: emailParam, otp: otpParam });
  }, []);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !otp || !password) {
      setMessage("❌ Vui lòng điền đầy đủ email, OTP và mật khẩu mới.");
      return;
    }

    // ⚙️ Gửi dữ liệu
    const payload = { email, otp, newPassword: password }; // ⚠️ đổi key thành newPassword để backend nhận đúng
    console.log("🔹 Sending reset password data:", payload);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/reset-password",
        payload
      );

      console.log("🔹 Response:", res.data);

      if (res.data.success) {
        setMessage("✅ Đổi mật khẩu thành công! Đang chuyển về trang đăng nhập...");
  console.log("⏳ Redirecting to login...");
  setTimeout(() => {
    console.log("➡️ Navigating to /login");
    navigate("/login");
  }, 2000);
      } else {
        setMessage(`❌ ${res.data.message}`);
      }
    } catch (err) {
      console.error("❌ Lỗi đổi mật khẩu:", err.response?.data || err);
      setMessage(err.response?.data?.message || "❌ Lỗi khi đổi mật khẩu.");
    }
  };

  return (
    <form
      onSubmit={handleResetPassword}
      style={{ maxWidth: 400, margin: "50px auto" }}
    >
      <h2 className="mb-3 text-center">Đặt lại mật khẩu</h2>

      <input
        type="email"
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        readOnly={!!email}
      />

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Mã OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        required
        readOnly={!!otp}
      />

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
