import React from "react"
import "../../assets/css/templatemo.css"
import "../../assets/css/bootstrap.min.css"
import "../../assets/css/fontawesome.css"
import "../../assets/css/fontawesome.min.css"
import "../../assets/css/slick-theme.css"
import "../../assets/css/slick-theme.min.css"
import "../../assets/css/slick.min.css"
import "../../assets/css/templatemo.min.css"

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-light d-none d-lg-block" id="templatemo_nav_top">
      <div className="container text-light">
        <div className="w-100 d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <span className="badge bg-danger text-white rounded-pill px-2 py-1" style={{fontWeight:600}}>TAOSHOP</span>
            <span className="text-muted small">Chuyên hàng Apple chính hãng — iPhone • iPad • Mac • Watch</span>
          </div>

          <div className="d-flex align-items-center gap-4">
            <div className="d-flex align-items-center">
              <i className="fa fa-envelope me-2"></i>
              <a className="navbar-sm-brand text-light text-decoration-none small" href="mailto:contact@taoshop.com">contact@taoshop.com</a>
            </div>

            <div className="d-flex align-items-center">
              <i className="fa fa-phone me-2"></i>
              <a className="navbar-sm-brand text-light text-decoration-none small" href="tel:19000000">1900 0000</a>
            </div>

            <div>
              <a className="text-light me-2" href="https://facebook.com" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f fa-sm fa-fw"></i></a>
              <a className="text-light me-2" href="https://instagram.com" target="_blank" rel="noreferrer"><i className="fab fa-instagram fa-sm fa-fw"></i></a>
              <a className="text-light me-2" href="https://twitter.com" target="_blank" rel="noreferrer"><i className="fab fa-twitter fa-sm fa-fw"></i></a>
              <a className="text-light" href="https://linkedin.com" target="_blank" rel="noreferrer"><i className="fab fa-linkedin fa-sm fa-fw"></i></a>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          #templatemo_nav_top { border-bottom: 1px solid rgba(255,255,255,0.03); padding-top:6px; padding-bottom:6px; }
          .navbar-sm-brand:hover { text-decoration: underline; }
          .badge.bg-danger { background: linear-gradient(90deg,#ff4d4f,#ff6b6b); box-shadow: 0 4px 12px rgba(255,75,75,0.12); }
          @media (max-width: 991px) { #templatemo_nav_top { display:none; } }
        `}
      </style>
    </nav>
  );
}
