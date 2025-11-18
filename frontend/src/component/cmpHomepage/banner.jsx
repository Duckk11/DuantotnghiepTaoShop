import React from "react";
import Slider from "react-slick";

import "../../assets/css/bootstrap.min.css";
import "../../assets/css/style.css";

const BANNERS = [
  {
    src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
    subtitle: "Titanium. Mạnh. Nhẹ. Pro.",
    title: "iPhone 15 Pro Max",
    description: "Giảm ngay 5 triệu - Trả góp 0%",
    btnPrimary: { text: "Mua Ngay", link: "/product/banner1.jpg" },
    btnSecondary: { text: "Xem Chi Tiết", link: "/product/banner2.jpg" }
  },
  {
    src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
    subtitle: "Siêu phẩm mới",
    title: "iPhone 16",
    description: "Khuyến mãi hấp dẫn",
    btnPrimary: { text: "Mua Ngay", link: "#" },
    btnSecondary: { text: "Xem Chi Tiết", link: "#" }
  }
];

export default function HeroBanner() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 3500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: false
  };

  return (
    <section className="hero">
      <Slider {...settings}>
        {BANNERS.map((banner, index) => (
          <div key={index} className="hero-slide" style={{ position: "relative" }}>
            
            {/* Banner Image */}
            <img
              src={banner.src}
              className="w-100"
              alt={banner.title}
              style={{ maxHeight: "650px", objectFit: "cover" }}
            />

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.35)"
              }}
            />

            {/* LEFT CONTENT */}
            <div
              className="container text-white"
              style={{
                position: "absolute",
                top: "50%",
                left: "60px",          // 👈 nằm sát lề trái
                transform: "translateY(-50%)",
                textAlign: "left",     // 👈 căn trái chữ
                maxWidth: "480px"      // 👈 để chữ gọn theo kiểu Apple
              }}
            >
              <p className="hero-subtitle">{banner.subtitle}</p>
              <h2 className="hero-title">{banner.title}</h2>
              <p className="hero-description">{banner.description}</p>

              <div className="mt-3 d-flex gap-3">
                <a href={banner.btnPrimary.link} className="btn btn-primary px-4">
                  {banner.btnPrimary.text}
                </a>
                <a href={banner.btnSecondary.link} className="btn btn-outline-light px-4">
                  {banner.btnSecondary.text}
                </a>
              </div>
            </div>

          </div>
        ))}
      </Slider>
    </section>
  );
}
