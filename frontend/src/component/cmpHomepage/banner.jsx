import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";
import "../../assets/js/jquery-3.6.0.min.js";
import "../../assets/js/bootstrap.bundle.min.js"; 
import "../../assets/plugin/nice-select/jquery.nice-select.min.js";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/owl.carousel.min.js";
import "../../assets/plugin/nouislider/nouislider.min.js";
import "../../assets/js/slick.min.js";
import "../../assets/js/timer.js";
import "../../assets/js/main.js";
import React from "react";

/*
  Thay link ảnh tại mảng `IMAGES` bên dưới để tuỳ chỉnh nhanh.
  Carousel sẽ tự chạy (auto) với interval 4000ms (4s).
*/
const IMAGES = [
  "https://cdn-media.sforum.vn/storage/app/media/nhuy/Nhu-Y/hinh-nen-iphone-16-dep-1.jpg",
  "https://cdn.24h.com.vn/upload/2-2025/images/2025-04-20/2-1745115466-43-width740height555.jpg",
  "https://shopdunk.com/images/thumbs/0021924_iphone-15-pro-mau-titan-trang-ngoai-doi-thuc-khong-co-su-khac-biet-so-voi-tren-anh_1600.png"
];

export default function Banner() {
  return (
    <>
      {/* Banner Slider */}
      <div className="banner py-4">
        <div className="container">
          <div
            id="bannerCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="4000"
          >
            <div className="carousel-inner rounded shadow-sm">
              {IMAGES.map((src, index) => (
                <div
                  key={index}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <img
                    src={src}
                    className="d-block w-100 rounded"
                    alt={`Slide ${index + 1}`}
                    style={{ objectFit: "cover", maxHeight: "500px" }}
                  />
                </div>
              ))}
            </div>

            {/* Nút điều hướng trái / phải */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#bannerCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#bannerCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      {/* End Banner Slider */}
    </>
  );
}