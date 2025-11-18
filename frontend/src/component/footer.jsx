import React from "react";
/* Footer.jsx */
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/css/static_home.css";

export default function Footer() {
  return (
    <>
      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div>
              <h3 className="footer-logo">Tao Store</h3>
              <p className="footer-description">
                Hệ thống bán lẻ sản phẩm Apple uy tín hàng đầu Việt Nam
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                  </svg>
                </a>
              </div>
            </div>

            {/* Products */}
            <div>
              <h4 className="footer-heading">Sản Phẩm</h4>
              <ul className="footer-list">
                <li>
                  <a href="#" className="footer-link">
                    iPhone
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    MacBook
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    AirPod
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    iPad
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="footer-heading">Hỗ Trợ</h4>
              <ul className="footer-list">
                <li>
                  <a href="#" className="footer-link">
                    Chính sách bảo hành
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Chính sách đổi trả
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Hướng dẫn mua hàng
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Tra cứu đơn hàng
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="footer-heading">Liên Hệ</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>123 Đường ABC, Quận 1, TP. HCM</span>
                </li>
                <li className="footer-contact-item">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <a href="tel:1900xxxx" className="footer-link">
                    1900.xxxx
                  </a>
                </li>
                <li className="footer-contact-item">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <a href="mailto:info@taostore.vn" className="footer-link">
                    info@taostore.vn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p className="footer-copyright">© 2025 Tao Store. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">
                Điều khoản sử dụng
              </a>
              <a href="#" className="footer-bottom-link">
                Chính sách bảo mật
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
