import "../../assets/css/templatemo.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.css";
import "../../assets/css/fontawesome.min.css";
import "../../assets/css/slick-theme.css";
import "../../assets/css/slick-theme.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/css/templatemo.min.css";

export default function About() {
  return (
    <>
      <div className="container py-5">
        <div className="row">
          <div className="col-12 text-center">
            <div className="shop-header mb-5">
              <h1 className="display-4 fw-bold">TAOSHOP</h1>
              <p className="lead text-muted">Chất Lượng Tạo Nên Thương Hiệu</p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="about-image">
              <img
                src="https://didongmoi.com.vn/upload/images/content/hinh-anh-ro-ri-iphone-13-pro%20(1).jpg"
                alt="TAOSHOP Store"
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="about-content">
              <h2 className="mb-4">Về Chúng Tôi</h2>
              <p className="lead">
                TAOSHOP - Đơn vị uy tín chuyên cung cấp các sản phẩm công nghệ
                chính hãng.
              </p>
              <ul className="list-unstyled">
                <li className="mb-3">
                  <i className="fas fa-check-circle text-success me-2"></i>
                  Sản phẩm chính hãng 100%
                </li>
                <li className="mb-3">
                  <i className="fas fa-check-circle text-success me-2"></i>
                  Bảo hành chính thức tại Việt Nam
                </li>
                <li className="mb-3">
                  <i className="fas fa-check-circle text-success me-2"></i>
                  Giao hàng toàn quốc
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="row mt-5 g-4">
          <div className="col-12 text-center mb-4">
            <h2>Dịch Vụ Của Chúng Tôi</h2>
          </div>
          <div className="col-md-4">
            <div className="service-card text-center p-4 h-100">
              <i className="fas fa-shipping-fast fa-3x text-primary mb-3"></i>
              <h3 className="h5">Giao Hàng Nhanh</h3>
              <p>
                Miễn phí giao hàng cho đơn hàng từ 2 triệu đồng
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-card text-center p-4 h-100">
              <i className="fas fa-headset fa-3x text-primary mb-3"></i>
              <h3 className="h5">Hỗ Trợ 24/7</h3>
              <p>
                Đội ngũ tư vấn viên nhiệt tình, chuyên nghiệp
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-card text-center p-4 h-100">
              <i className="fas fa-shield-alt fa-3x text-primary mb-3"></i>
              <h3 className="h5">Bảo Hành Chính Hãng</h3>
              <p>
                Cam kết bảo hành chính hãng tất cả sản phẩm
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .shop-header {
            padding: 2rem 0;
            border-bottom: 2px solid #eee;
          }

          .service-card {
            background: #fff;
            border-radius: 10px;
            box-shadow: 0 0 15px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
          }

          .service-card:hover {
            transform: translateY(-5px);
          }

          .about-content {
            padding: 2rem;
            background: #f8f9fa;
            border-radius: 10px;
          }

          .about-image img {
            border-radius: 10px;
            width: 100%;
            height: auto;
          }

          .text-primary {
            color: #007bff !important;
          }

          .list-unstyled li {
            font-size: 1.1rem;
            padding: 0.5rem 0;
          }
        `}
      </style>
    </>
  );
}
