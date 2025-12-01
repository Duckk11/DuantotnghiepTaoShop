import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.min.css";

export default function About() {
  return (
    <>
      <main className="about-page">
        {/* HERO ĐƠN GIẢN */}
        <section className="about-hero">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <div className="hero-text">
                  <span className="hero-badge">TAOSHOP</span>
                  <h1>Thiết Bị Apple Chính Hãng</h1>
                  <p>
                    Mua sắm đơn giản, rõ ràng, chỉ tập trung vào điều quan trọng:
                    sản phẩm tốt & dịch vụ tốt.
                  </p>
                  <div className="hero-actions">
                    <a href="/product" className="btn hero-btn-main">
                      Xem sản phẩm
                    </a>
                    <a href="/contact" className="btn hero-btn-ghost">
                      Liên hệ
                    </a>
                  </div>
                  <div className="hero-note">
                    <i className="fas fa-check-circle me-2" />
                    Hàng mới, nguyên seal, bảo hành chính hãng tại Việt Nam.
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="hero-image-wrapper">
                  <img
                    src="https://didongmoi.com.vn/upload/images/content/hinh-anh-ro-ri-iphone-13-pro%20(1).jpg"
                    alt="Sản phẩm Apple"
                    className="hero-image img-fluid"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 DỊCH VỤ NGẮN GỌN */}
        <section className="services">
          <div className="container">
            <div className="row g-3">
              <div className="col-md-4">
                <div className="service-card">
                  <i className="fas fa-shipping-fast service-icon" />
                  <h3>Giao hàng nhanh</h3>
                  <p>Ship toàn quốc, đóng gói kỹ, cho kiểm tra hàng.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <i className="fas fa-headset service-icon" />
                  <h3>Hỗ trợ dễ hiểu</h3>
                  <p>Tư vấn ngắn gọn, đúng nhu cầu, không làm bạn rối.</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service-card">
                  <i className="fas fa-shield-alt service-icon" />
                  <h3>Bảo hành rõ ràng</h3>
                  <p>Bảo hành chính hãng, giấy tờ đầy đủ, minh bạch.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>
        {`
          /* ===== PAGE & FIX HEADER CHE NỘI DUNG ===== */
          .about-page {
            padding-top: 140px; /* nếu header thấp hơn/cao hơn thì bạn chỉnh số này */
            background: #f5f5f7;
            min-height: 100vh;
          }

          /* ===== HERO ===== */
          .about-hero {
            padding: 3rem 0 2.5rem;
          }

          .hero-text h1 {
            font-size: 2.2rem;
            font-weight: 700;
            margin-bottom: 0.75rem;
          }

          .hero-text p {
            color: #4b5563;
            font-size: 0.98rem;
            max-width: 420px;
          }

          .hero-badge {
            display: inline-block;
            padding: 0.2rem 0.8rem;
            border-radius: 999px;
            font-size: 0.75rem;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            background: #fee2e2;
            color: #b91c1c;
            margin-bottom: 0.75rem;
          }

          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-top: 1.4rem;
          }

          .hero-btn-main {
            background: #ef4444;
            color: #fff;
            border-radius: 999px;
            padding: 0.55rem 1.4rem;
            font-weight: 600;
            border: none;
          }

          .hero-btn-main:hover {
            background: #dc2626;
          }

          .hero-btn-ghost {
            border-radius: 999px;
            padding: 0.55rem 1.4rem;
            border: 1px solid #d1d5db;
            color: #374151;
            background: #fff;
          }

          .hero-note {
            margin-top: 1.2rem;
            font-size: 0.9rem;
            color: #6b7280;
            display: flex;
            align-items: center;
          }

          .hero-note i {
            color: #16a34a;
          }

          .hero-image-wrapper {
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 20px 45px rgba(15, 23, 42, 0.2);
          }

          .hero-image {
            width: 100%;
            display: block;
            object-fit: cover;
          }

          /* ===== SERVICES ===== */
          .services {
            padding: 2.5rem 0 3rem;
          }

          .service-card {
            background: #ffffff;
            border-radius: 16px;
            padding: 1.6rem 1.4rem;
            text-align: left;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
          }

          .service-icon {
            font-size: 1.4rem;
            margin-bottom: 0.8rem;
            color: #ef4444;
          }

          .service-card h3 {
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 0.35rem;
          }

          .service-card p {
            margin: 0;
            font-size: 0.9rem;
            color: #6b7280;
          }

          /* ===== MOBILE ===== */
          @media (max-width: 767.98px) {
            .about-page {
              padding-top: 120px;
            }
            .hero-text h1 {
              font-size: 1.8rem;
            }
            .hero-text p {
              max-width: 100%;
            }
            .about-hero {
              padding-top: 2rem;
            }
          }
        `}
      </style>
    </>
  );
}
