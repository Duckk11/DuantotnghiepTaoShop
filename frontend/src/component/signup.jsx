/* eslint-disable no-unused-vars */
import React, { useState } from "react";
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("Đăng ký thành công!");
        setForm({
          firstName: "",
          lastName: "",
          name: "",
          email: "",
          password: "",
        });
      } else {
        setMessage(data.message || "Đăng ký thất bại!");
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
                      id="formSignupfname"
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
                      id="formSignuplname"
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
                      id="formSignupName"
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
                      id="formSignupEmail"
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
                      id="formSignupPassword"
                      name="password"
                      placeholder="*****"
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
                      <div className="alert alert-info py-2">{message}</div>
                    </div>
                  )}
                  <p>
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
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
