import React from "react";
import "../../assets/css/templatemo.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.css";
import "../../assets/css/fontawesome.min.css";
import "../../assets/css/slick-theme.css";
import "../../assets/css/slick-theme.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/css/templatemo.min.css";

export default function Contact() {
  return (
    <>
      <main className="contact-page">
        <section className="contact-wrapper">
          <div className="container">
            {/* TITLE */}
            <div className="row mb-4">
              <div className="col-12 text-center">
                <h1 className="contact-title">Liên hệ với Tao Store</h1>
                <p className="contact-subtitle">
                  Gửi cho chúng tôi câu hỏi, chúng tôi sẽ phản hồi sớm nhất.
                </p>
              </div>
            </div>

            <div className="row g-4 align-items-start">
              {/* FORM */}
              <div className="col-lg-7">
                <div className="contact-card">
                  <form>
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="mb-3">
                          <label className="form-label" htmlFor="firstname">
                            Họ <span className="text-danger">*</span>
                          </label>
                          <input
                            id="firstname"
                            name="firstname"
                            type="text"
                            className="form-control"
                            placeholder="Nhập họ của bạn"
                            required
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="mb-3">
                          <label className="form-label" htmlFor="lastname">
                            Tên <span className="text-danger">*</span>
                          </label>
                          <input
                            id="lastname"
                            name="lastname"
                            type="text"
                            className="form-control"
                            placeholder="Nhập tên của bạn"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="email">
                        Email <span className="text-danger">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label" htmlFor="message">
                        Nội dung <span className="text-danger">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="form-control"
                        placeholder="Bạn cần hỗ trợ điều gì?"
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-contact-primary">
                      Gửi tin nhắn
                    </button>
                  </form>
                </div>
              </div>

              {/* CONTACT INFO */}
              <div className="col-lg-5">
                <div className="contact-info">
                  <div className="info-item">
                    <div className="info-icon">
                      <i className="fas fa-map-marker-alt" />
                    </div>
                    <div>
                      <h3 className="info-title">Địa chỉ cửa hàng</h3>
                      <p className="info-text">
                        123 Đường ABC, Quận 1
                        <br />
                        TP. Hồ Chí Minh
                      </p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">
                      <i className="fas fa-phone-alt" />
                    </div>
                    <div>
                      <h3 className="info-title">Hotline</h3>
                      <p className="info-text mb-1">1900 8888</p>
                      <p className="info-text mb-0">Hỗ trợ 8:00 – 22:00 mỗi ngày</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon">
                      <i className="fas fa-envelope" />
                    </div>
                    <div>
                      <h3 className="info-title">Email hỗ trợ</h3>
                      <p className="info-text mb-1">support@taostore.vn</p>
                      <p className="info-text mb-0">cs@taostore.vn</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>
        {`
          /* ===== FIX HEADER CHE & NỀN ===== */
          .contact-page {
            padding-top: 180px; /* nếu header cao hơn/thấp hơn thì chỉnh số này */
            background: #f5f5f7;
            min-height: 100vh;
          }

          .contact-wrapper {
            padding-bottom: 4rem;
          }

          /* ===== TITLE ===== */
          .contact-title {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 0.4rem;
          }

          .contact-subtitle {
            font-size: 0.95rem;
            color: #6b7280;
            margin: 0;
          }

          /* ===== FORM CARD ===== */
          .contact-card {
            background: #ffffff;
            border-radius: 16px;
            padding: 1.75rem 1.5rem;
            box-shadow: 0 16px 40px rgba(15, 23, 42, 0.05);
          }

          .contact-card .form-label {
            font-size: 0.9rem;
            font-weight: 500;
            margin-bottom: 0.25rem;
          }

          .contact-card .form-control {
            border-radius: 10px;
            font-size: 0.92rem;
          }

          .contact-card .form-control:focus {
            box-shadow: 0 0 0 0.15rem rgba(239, 68, 68, 0.2);
            border-color: #ef4444;
          }

          .btn-contact-primary {
            background: #ef4444;
            color: #ffffff;
            border-radius: 999px;
            padding: 0.55rem 1.6rem;
            font-weight: 600;
            border: none;
          }

          .btn-contact-primary:hover {
            background: #dc2626;
          }

          /* ===== CONTACT INFO ===== */
          .contact-info {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }

          .info-item {
            display: flex;
            gap: 0.8rem;
            align-items: flex-start;
            background: #ffffff;
            padding: 1rem 1rem;
            border-radius: 16px;
            box-shadow: 0 12px 30px rgba(15, 23, 42, 0.04);
          }

          .info-icon {
            width: 40px;
            height: 40px;
            border-radius: 999px;
            background: #fee2e2;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }

          .info-icon i {
            color: #ef4444;
            font-size: 1rem;
          }

          .info-title {
            font-size: 0.98rem;
            font-weight: 600;
            margin-bottom: 0.2rem;
          }

          .info-text {
            font-size: 0.9rem;
            color: #6b7280;
            margin: 0;
          }

          /* ===== MOBILE ===== */
          @media (max-width: 767.98px) {
            .contact-page {
              padding-top: 120px;
            }

            .contact-card {
              padding: 1.5rem 1.25rem;
            }
          }
        `}
      </style>
    </>
  );
}
