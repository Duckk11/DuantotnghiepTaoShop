import "../../assets/css/templatemo.css"
import "../../assets/css/bootstrap.min.css"
import "../../assets/css/fontawesome.css"
import "../../assets/css/fontawesome.min.css"
import "../../assets/css/slick-theme.css"
import "../../assets/css/slick-theme.min.css"
import "../../assets/css/slick.min.css"
import "../../assets/css/templatemo.min.css"
import React from "react"

/*
  Thay link ảnh tại mảng `IMAGES` bên dưới để tuỳ chỉnh nhanh.
  Carousel sẽ tự chạy (auto) với interval 4000ms (4s).
*/
const IMAGES = [
  // Ảnh slide 1
  "https://cdn-media.sforum.vn/storage/app/media/nhuy/Nhu-Y/hinh-nen-iphone-16-dep-1.jpg",
  // Ảnh slide 2
  "https://cdn.24h.com.vn/upload/2-2025/images/2025-04-20/2-1745115466-43-width740height555.jpg",
  // Ảnh slide 3
  "https://shopdunk.com/images/thumbs/0021924_iphone-15-pro-mau-titan-trang-ngoai-doi-thuc-khong-co-su-khac-biet-so-voi-tren-anh_1600.png"
]

export default function Banner() {
  return (
    <>
      {/* Banner chính - tiếng Việt, ảnh cover đẹp, responsive */}
      <div
        id="template-mo-zay-hero-carousel"
        className="carousel slide banner-modern"
        data-bs-ride="carousel"
        data-bs-interval="4000"
      >
        <ol className="carousel-indicators">
          {IMAGES.map((_, i) => (
            <li
              key={i}
              data-bs-target="#template-mo-zay-hero-carousel"
              data-bs-slide-to={i}
              className={i === 0 ? "active" : ""}
            ></li>
          ))}
        </ol>

        <div className="carousel-inner">
          {IMAGES.map((src, i) => (
            <div key={i} className={"carousel-item" + (i === 0 ? " active" : "")}>
              <div className="container">
                <div className="row align-items-center py-4 py-lg-5">
                  {/* Trên mobile: ảnh lên trước (order-1), trên desktop ảnh bên phải */}
                  <div className="col-lg-6 order-2 order-lg-1 text-center text-lg-start mb-3 mb-lg-0">
                    <h1 className="display-4 fw-bold text-white">TAOSHOP</h1>
                    <p className="lead text-white-50">
                      {i === 0 && "Cửa hàng công nghệ uy tín — Sản phẩm chính hãng, dịch vụ tận tâm."}
                      {i === 1 && "Ưu đãi theo mùa — Giảm giá đến 50% cho sản phẩm chọn lọc."}
                      {i === 2 && "Hỗ trợ tận tâm — Giải đáp mọi thắc mắc về sản phẩm và đơn hàng."}
                    </p>
                    <div className="mt-3">
                      <a href="/shop" className="btn btn-primary btn-lg me-2">Mua ngay</a>
                      <a href="/contact" className="btn btn-outline-light btn-lg">Liên hệ</a>
                    </div>
                  </div>

                  <div className="col-lg-6 order-1 order-lg-2 text-center">
                    <div className="banner-media rounded shadow-lg overflow-hidden">
                      <img
                        className="img-fluid"
                        src={src}
                        alt={`Slide ${i + 1} TAOSHOP`}
                        loading="lazy"
                      />
                      <div className="banner-overlay" aria-hidden="true"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#template-mo-zay-hero-carousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Trước</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#template-mo-zay-hero-carousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Tiếp</span>
        </button>
      </div>

      <style>
        {`
          .banner-modern { position: relative; margin-bottom: 2rem; }
          .carousel-inner { border-radius: 12px; overflow: hidden; }
          .carousel-item { background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.25)); }
          .banner-media { position: relative; max-width: 100%; }
          .banner-media img { width: 100%; height: 420px; object-fit: cover; display: block; }
          .banner-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.35)); pointer-events: none; }
          .display-4, .fw-bold { text-shadow: 0 2px 8px rgba(0,0,0,0.45); }
          .btn-outline-light { border-color: rgba(255,255,255,0.6); color: #fff; }
          .carousel-indicators { bottom: 10px; }
          .carousel-indicators li { width: 10px; height: 10px; border-radius: 50%; opacity: 0.8; background: rgba(255,255,255,0.6); }
          .carousel-indicators .active { background: #fff; opacity: 1; }

          @media (max-width: 991px) {
            .banner-media img { height: 320px; }
            .display-4 { font-size: 1.75rem; }
          }
          @media (max-width: 575px) {
            .banner-media img { height: 220px; }
            .carousel-indicators { display: none; }
            .order-1 { order: 1 !important; } /* ensure image first on small */
            .order-2 { order: 2 !important; }
            .text-lg-start { text-align: center !important; }
          }
        `}
      </style>
    </>
  )
}
