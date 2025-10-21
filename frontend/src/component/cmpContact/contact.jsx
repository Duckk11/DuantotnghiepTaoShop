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
  // Thay bằng đường dẫn logo của bạn
  const logoUrl = "https://via.placeholder.com/120x40?text=TAOSHOP"; // -> đổi thành link logo thực tế

  return (
    <>
      {/* Header / Logo + contact quick */}
      <div className="container-fluid bg-dark text-light py-3">
        <div className="container d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <img
              src={logoUrl}
              alt="TAOSHOP"
              style={{ height: 48, objectFit: "contain", borderRadius: 6 }}
            />
            <div className="ms-3">
              <h4 className="mb-0" style={{ letterSpacing: 1 }}>TAOSHOP</h4>
              <small className="text-muted">Chất lượng tạo nên thương hiệu</small>
            </div>
          </div>

          <div className="text-end">
            <div>
              <i className="fas fa-phone me-2"></i>
              <strong>Hotline:</strong> <span>1900 0000</span>
            </div>
            <div>
              <i className="fas fa-map-marker-alt me-2"></i>
              <small>123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh</small>
            </div>
          </div>
        </div>
      </div>

      {/* Intro */}
      <div className="container text-center py-4">
        <h1 className="h2 mb-2">Liên hệ TAOSHOP</h1>
        <p className="text-muted mb-0">
          Mọi thắc mắc về sản phẩm, đơn hàng hay bảo hành xin vui lòng liên hệ
          với chúng tôi qua form bên dưới hoặc số Hotline. Chúng tôi sẽ phản hồi
          trong vòng 24 giờ.
        </p>
      </div>

      {/* Map / Visual placeholder */}
      <div className="container mb-4">
        <div className="ratio ratio-16x6 rounded overflow-hidden shadow-sm">
          {/* Thay src bằng embed Google Map của cửa hàng nếu cần */}
          <iframe
            title="Bản đồ TAOSHOP"
            src="https://www.google.com/maps?q=Ho+Chi+Minh+City&output=embed"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Contact block: info + form */}
      <div className="container py-5">
        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="p-4 h-100 rounded shadow-sm" style={{ background: "#fff" }}>
              <h5 className="mb-3">Thông tin liên hệ</h5>

              <p className="mb-2">
                <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh
              </p>

              <p className="mb-2">
                <i className="fas fa-phone me-2 text-primary"></i>
                Hotline: <strong>1900 0000</strong>
              </p>

              <p className="mb-2">
                <i className="fas fa-envelope me-2 text-primary"></i>
                Email: <a href="mailto:contact@taoshop.com">contact@taoshop.com</a>
              </p>

              <hr />

              <h6>Giờ làm việc</h6>
              <p className="mb-1">T2 - T6: 08:00 - 21:00</p>
              <p>T7 - CN: 09:00 - 18:00</p>

              <div className="mt-3">
                <button className="btn btn-outline-primary w-100">Gọi ngay</button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-lg-8">
            <div className="p-4 rounded shadow-sm" style={{ background: "#fff" }}>
              <h5 className="mb-4">Gửi yêu cầu / Hỏi đáp</h5>
              <form method="post" role="form">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">Họ và tên</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Họ và tên"
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="email@domain.com"
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">Tiêu đề</label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    placeholder="Tiêu đề"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Nội dung</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    placeholder="Nội dung liên hệ..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <div className="text-end">
                  <button type="submit" className="btn btn-primary btn-lg px-4">
                    Gửi liên hệ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Styles riêng cho trang */}
      <style>
        {`
          .bg-dark { background: #111 !important; }
          .text-primary { color: #007bff !important; }
          .ratio iframe { min-height: 240px; }
          .form-label { font-weight: 600; }
          .btn-primary { background: #007bff; border-color: #007bff; }
          @media (max-width: 767px) {
            .container.d-flex { flex-direction: column; gap: .75rem; text-align: center; }
            .container.d-flex .text-end { text-align: center !important; }
          }
        `}
      </style>
    </>
  );
}
