// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import "../assets/css/bootstrap.min.css";
// import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../assets/plugin/nice-select/nice-select.css";
// import "../assets/plugin/nouislider/nouislider.min.css";
// import "../assets/css/slick.min.css";
// import "../assets/plugin/slick/slick.css";
// import "../assets/css/style.css";

// export default function ForgotPass() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setEmail(e.target.value);
//     setMessage("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     try {
//       const res = await fetch("http://localhost:5000/api/users/reset-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });
//       const data = await res.json();
//       setMessage(data.message || (data.success ? "Đã gửi email!" : "Gửi thất bại!"));
//     } catch {
//       setMessage("Lỗi kết nối server!");
//     }
//   };

//   return (
//     <main>
//       <section className="my-100">
//         <div className="container">
//           <div className="row justify-content-center align-items-center px-3">
//             <div className="col-12 col-md-6 col-lg-4">
//               <div>
//                 <div className="mb-5">
//                   <h1 className="mb-2 h2 fw-bold">Forgot your password?</h1>
//                   <p>
//                     Kindly provide the email address linked to your account, and we'll send you a link via email to reset your password.
//                   </p>
//                 </div>
//                 <form onSubmit={handleSubmit}>
//                   <div className="row g-3">
//                     <div className="col-12">
//                       <label htmlFor="formForgetEmail" className="form-label visually-hidden">
//                         Email address
//                       </label>
//                       <input
//                         type="email"
//                         className="form-control"
//                         id="formForgetEmail"
//                         placeholder="Email"
//                         required
//                         value={email}
//                         onChange={handleChange}
//                       />
//                     </div>
//                     <div className="col-12 d-grid gap-2">
//                       <button type="submit" className="btn btn-primary">
//                         Reset Password
//                       </button>
//                       <a href="signup.html" className="btn btn-light">
//                         Back
//                       </a>
//                     </div>
//                     {message && (
//                       <div className="col-12">
//                         <div className="alert alert-info py-2">{message}</div>
//                       </div>
//                     )}
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

import React, { useState } from "react";
import "../assets/css/bootstrap.min.css";

export default function ForgotPass() {
  const [step, setStep] = useState(1); // 👈 1: nhập email, 2: nhập OTP, 3: reset pass
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  // Gửi email nhận OTP
  const handleSendEmail = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("✅ Mã OTP đã được gửi tới email của bạn!");
        setStep(2); // 👉 chuyển sang bước nhập OTP
      } else {
        setMessage("❌ Không thể gửi email. " + data.message);
      }
    } catch {
      setMessage("❌ Lỗi kết nối server!");
    }
  };

  // Kiểm tra mã OTP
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
        setMessage("✅ OTP hợp lệ! Chuyển sang đổi mật khẩu...");
        setTimeout(() => setStep(3), 1000); // 👉 sang bước 3 sau 1 giây
      } else {
        setMessage("❌ Mã OTP không đúng hoặc đã hết hạn!");
      }
    } catch {
      setMessage("❌ Lỗi kết nối server!");
    }
  };

  // Đặt lại mật khẩu
  const handleResetPassword = async (e) => {
    e.preventDefault();
    const newPassword = e.target.newPassword.value;
    try {
      const res = await fetch("http://localhost:5000/api/users/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("✅ Đổi mật khẩu thành công! Hãy đăng nhập lại.");
      } else {
        setMessage("❌ Đổi mật khẩu thất bại!");
      }
    } catch {
      setMessage("❌ Lỗi kết nối server!");
    }
  };

  return (
    <main>
      <section className="my-100">
        <div className="container">
          <div className="row justify-content-center align-items-center px-3">
            <div className="col-12 col-md-6 col-lg-4">
              {step === 1 && (
                <form onSubmit={handleSendEmail}>
                  <div className="mb-5">
                    <h1 className="mb-2 h2 fw-bold">Quên mật khẩu?</h1>
                    <p>
                      Vui lòng cung cấp địa chỉ email của bạn.
                    </p>
                  </div>
                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Nhập email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button className="btn btn-primary w-100" type="submit">
                    Gửi mã OTP
                  </button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleVerifyOtp}>
                  <h3>Nhập mã OTP</h3>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Nhập mã OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                  <button className="btn btn-success w-100" type="submit">
                    Xác nhận OTP
                  </button>
                </form>
              )}

              {step === 3 && (
                <form onSubmit={handleResetPassword}>
                  <h3>Đặt lại mật khẩu</h3>
                  <input
                    type="password"
                    name="newPassword"
                    className="form-control mb-3"
                    placeholder="Mật khẩu mới"
                    required
                  />
                  <button className="btn btn-warning w-100" type="submit">
                    Cập nhật mật khẩu
                  </button>
                </form>
              )}

              {message && (
                <div className="alert alert-info mt-3 text-center">{message}</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
