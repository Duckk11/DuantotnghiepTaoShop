import React from "react"
import "../assets/css/templatemo.css"
import "../assets/css/bootstrap.min.css"
import "../assets/css/fontawesome.css"
import "../assets/css/fontawesome.min.css"
import "../assets/css/slick-theme.css"
import "../assets/css/slick-theme.min.css"
import "../assets/css/slick.min.css"
import "../assets/css/templatemo.min.css"

export default function Footer() {
  const year = new Date().getFullYear()
  const logoUrl = "https://via.placeholder.com/150x40?text=TAOSHOP" // đổi sang logo thực tế nếu có

  return (
    <>
      <footer className="site-footer bg-dark text-light pt-5" id="tempaltemo_footer">
        <div className="container">
          <div className="row gy-4">

            {/* Brand + liên hệ chính */}
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center mb-3">
                <img src={logoUrl} alt="TAOSHOP" style={{height:44, objectFit:'contain'}} />
                <h5 className="ms-3 mb-0 text-success" style={{letterSpacing:1}}>TAOSHOP</h5>
              </div>
              <p className="text-muted">
                Cung cấp sản phẩm Apple chính hãng — iPhone • iPad • Mac • Watch.
                Giao hàng nhanh, hỗ trợ tận tâm.
              </p>

              <ul className="list-unstyled text-light small">
                <li className="mb-2"><i className="fas fa-phone me-2 text-primary"></i><strong>Hotline:</strong> <a href="tel:19000000" className="text-light text-decoration-none">1900 0000</a></li>
                <li className="mb-2"><i className="fas fa-envelope me-2 text-primary"></i><a href="mailto:contact@taoshop.com" className="text-light text-decoration-none">contact@taoshop.com</a></li>
                <li><i className="fas fa-map-marker-alt me-2 text-primary"></i>123 Đường ABC, Quận XYZ, TP. HCM</li>
              </ul>

              <div className="mt-3">
                <a href="/policy" className="btn btn-outline-light btn-sm me-2">Chính sách</a>
                <a href="/support" className="btn btn-success btn-sm">Hỗ trợ</a>
              </div>
            </div>

            {/* Hỗ trợ & chính sách */}
            <div className="col-lg-3 col-md-6">
              <h6 className="footer-head text-light mb-3">Hỗ trợ & Chính sách</h6>
              <ul className="list-unstyled text-muted">
                <li className="mb-2"><a href="/policy/warranty" className="text-muted text-decoration-none">Bảo hành & sửa chữa</a></li>
                <li className="mb-2"><a href="/policy/return" className="text-muted text-decoration-none">Đổi trả & hoàn tiền</a></li>
                <li className="mb-2"><a href="/shipping" className="text-muted text-decoration-none">Giao hàng & vận chuyển</a></li>
                <li className="mb-2"><a href="/payment" className="text-muted text-decoration-none">Thanh toán</a></li>
                <li><a href="/faqs" className="text-muted text-decoration-none">Câu hỏi thường gặp</a></li>
              </ul>
            </div>

            {/* Cửa hàng (các chi nhánh nhỏ) */}
            <div className="col-lg-3 col-md-6">
              <h6 className="footer-head text-light mb-3">Cửa hàng</h6>
              <ul className="list-unstyled text-muted small">
                <li className="mb-2"><strong>CN 1:</strong> 123 ABC, Quận 1</li>
                <li className="mb-2"><strong>CN 2:</strong> 456 DEF, Quận 3</li>
                <li className="mb-2"><strong>CN 3:</strong> 789 GHI, Thủ Đức</li>
              </ul>
              <a href="/stores" className="text-decoration-none text-muted small">Xem tất cả cửa hàng →</a>
            </div>

            {/* Thanh toán & mạng xã hội */}
            <div className="col-lg-2 col-md-6">
              <h6 className="footer-head text-light mb-3">Thanh toán</h6>
              <div className="d-flex gap-2 mb-3">
                <span className="pay-badge bg-white rounded p-2"><i className="fab fa-cc-visa fa-lg"></i></span>
                <span className="pay-badge bg-white rounded p-2"><i className="fab fa-cc-mastercard fa-lg"></i></span>
                <span className="pay-badge bg-white rounded p-2"><i className="fab fa-cc-apple-pay fa-lg"></i></span>
              </div>

              <h6 className="footer-head text-light mb-2">Kết nối</h6>
              <div>
                <a className="text-light me-2" href="https://facebook.com" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
                <a className="text-light me-2" href="https://instagram.com" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
                <a className="text-light me-2" href="https://youtube.com" target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i></a>
                <a className="text-light" href="https://tiktok.com" target="_blank" rel="noreferrer"><i className="fab fa-tiktok"></i></a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-top border-secondary mt-4 pt-3">
            <div className="row align-items-center">
              <div className="col-md-6">
                <small className="text-muted">© {year} TAOSHOP.</small>
              </div>
              <div className="col-md-6 text-md-end">
                <small className="text-muted me-3">Thanh toán an toàn</small>
                <small className="text-muted">Hỗ trợ 24/7: <a href="tel:19000000" className="text-light text-decoration-none">1900 0000</a></small>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style>
        {`
          .site-footer { background: linear-gradient(180deg,#0b0b0d,#0f1113); }
          .footer-head { font-weight:700; margin-bottom:0.75rem; }
          .pay-badge { width:44px; height:34px; display:inline-flex; align-items:center; justify-content:center; color:#111; }
          .site-footer a { transition: color .15s ease; }
          .site-footer a:hover { color: #fff !important; text-decoration: none; }
          .btn-success { background: linear-gradient(90deg,#28a745,#20c997); border: none; }
          @media (max-width:767px) {
            .text-md-end { text-align:left !important; margin-top:10px; }
          }
        `}
      </style>
    </>
  )
}
