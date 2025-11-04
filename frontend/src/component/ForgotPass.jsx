/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

export default function ForgotPass() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:5000/api/users/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("✅ Đã gửi email đặt lại mật khẩu. Vui lòng kiểm tra hộp thư.");
      } else {
        setMessage(data.message || "Gửi email thất bại!");
      }
    } catch (err) {
      setMessage("Lỗi kết nối server!");
    }
  };

  return (
    <main>
      <section className="my-100">
        <div className="container">
          <div className="row justify-content-center align-items-center px-3">
            <div className="col-12 col-md-6 col-lg-4">
              <div>
                <div className="mb-5">
                  <h1 className="mb-2 h2 fw-bold">Forgot your password?</h1>
                  <p>
                    Kindly provide the email address linked to your account, and we'll send you a link via email to reset your password.
                  </p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="formForgetEmail" className="form-label visually-hidden">
                        Email address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="formForgetEmail"
                        placeholder="Email"
                        required
                        value={email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12 d-grid gap-2">
                      <button type="submit" className="btn btn-primary">
                        Reset Password
                      </button>
                      <a href="signup.html" className="btn btn-light">
                        Back
                      </a>
                    </div>
                    {message && (
                      <div className="col-12">
                        <div className="alert alert-info py-2">{message}</div>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}