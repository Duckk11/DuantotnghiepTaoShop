// import React from "react";
// import Slider from "react-slick";

// import "../../assets/css/bootstrap.min.css";
// import "../../assets/css/style.css";

// const BANNERS = [
//   {
//     src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
//     subtitle: "Titanium. Mạnh. Nhẹ. Pro.",
//     title: "iPhone 15 Pro Max",
//     description: "Giảm ngay 5 triệu - Trả góp 0%",
//     btnPrimary: { text: "Mua Ngay", link: "/product/banner1.jpg" },
//     btnSecondary: { text: "Xem Chi Tiết", link: "/product/banner2.jpg" }
//   },
//   {
//     src: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
//     subtitle: "Siêu phẩm mới",
//     title: "iPhone 16",
//     description: "Khuyến mãi hấp dẫn",
//     btnPrimary: { text: "Mua Ngay", link: "#" },
//     btnSecondary: { text: "Xem Chi Tiết", link: "#" }
//   }
// ];

// export default function HeroBanner() {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 700,
//     autoplay: true,
//     autoplaySpeed: 3500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true,
//     pauseOnHover: false
//   };

//   return (
//     <section className="hero">
//       <Slider {...settings}>
//         {BANNERS.map((banner, index) => (
//           <div key={index} className="hero-slide" style={{ position: "relative" }}>
            
//             {/* Banner Image */}
//             <img
//               src={banner.src}
//               className="w-100"
//               alt={banner.title}
//               style={{ maxHeight: "650px", objectFit: "cover" }}
//             />

//             {/* Overlay */}
//             <div
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 backgroundColor: "rgba(0,0,0,0.35)"
//               }}
//             />

//             {/* LEFT CONTENT */}
//             <div
//               className="container text-white"
//               style={{
//                 position: "absolute",
//                 top: "50%",
//                 left: "60px",          // 👈 nằm sát lề trái
//                 transform: "translateY(-50%)",
//                 textAlign: "left",     // 👈 căn trái chữ
//                 maxWidth: "480px"      // 👈 để chữ gọn theo kiểu Apple
//               }}
//             >
//               <p className="hero-subtitle">{banner.subtitle}</p>
//               <h2 className="hero-title">{banner.title}</h2>
//               <p className="hero-description">{banner.description}</p>

//               <div className="mt-3 d-flex gap-3">
//                 <a href={banner.btnPrimary.link} className="btn btn-primary px-4">
//                   {banner.btnPrimary.text}
//                 </a>
//                 <a href={banner.btnSecondary.link} className="btn btn-outline-light px-4">
//                   {banner.btnSecondary.text}
//                 </a>
//               </div>
//             </div>

//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// }


// import React from "react";
// import Slider from "react-slick";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/css/style.css";

// const BANNERS = [
//   {
//     image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
//     logo: "TAOSHOP",
//     title: "Thiết Bị Apple Chính Hãng",
//     description: "Mua sắm đơn giản, rõ ràng, chỉ tập trung vào điều quan trọng: sản phẩm tốt & dịch vụ tốt.",
//     btnPrimary: { text: "Xem sản phẩm", link: "/product" },
//     btnSecondary: { text: "Liên hệ", link: "/contact" },
//     guarantee: "Hàng mới, nguyên seal, bảo hành chính hãng tại Việt Nam."
//   },
//   // Thêm banner khác nếu cần
// ];

// export default function HeroBanner() {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 800,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//     pauseOnHover: true,
//     fade: true,
//     cssEase: "linear"
//   };

//   return (
//     <section className="hero py-5" style={{ backgroundColor: "#fff" }}>
//       <Slider {...settings}>
//         {BANNERS.map((banner, index) => (
//           <div key={index}>
//             <div className="container">
//               <div className="row align-items-center" style={{ minHeight: "600px" }}>
//                 {/* CỘT NỘI DUNG - TRÁI */}
//                 <div className="col-lg-6 col-12 text-lg-start text-center">
//                   <p className="text-danger fw-bold mb-2" style={{ fontSize: "1.1rem", letterSpacing: "1px" }}>
//                     {banner.logo}
//                   </p>

//                   <h1 className="display-4 fw-bold text-dark mb-4" style={{ lineHeight: "1.2" }}>
//                     {banner.title.split(" ").slice(0, 3).join(" ")}<br />
//                     {banner.title.split(" ").slice(3).join(" ")}
//                   </h1>

//                   <p className="text-muted mb-4" style={{ fontSize: "1.15rem", maxWidth: "500px", margin: "0 auto 0 0" }}>
//                     {banner.description}
//                   </p>

//                   <div className="d-flex flex-wrap gap-3 justify-content-lg-start justify-content-center mb-4">
//                     <a
//                       href={banner.btnPrimary.link}
//                       className="btn btn-danger px-5 py-3 rounded-pill fw-semibold"
//                       style={{ minWidth: "180px" }}
//                     >
//                       {banner.btnPrimary.text}
//                     </a>
//                     <a
//                       href={banner.btnSecondary.link}
//                       className="btn btn-outline-dark px-5 py-3 rounded-pill fw-semibold"
//                       style={{ minWidth: "180px" }}
//                     >
//                       {banner.btnSecondary.text}
//                     </a>
//                   </div>

//                   <p className="text-success fw-medium d-flex align-items-center justify-content-lg-start justify-content-center gap-2">
//                     <i className="fas fa-check-circle fa-lg"></i>
//                     <span>{banner.guarantee}</span>
//                   </p>
//                 </div>

//                 {/* CỘT ẢNH - PHẢI */}
//                 <div className="col-lg-6 col-12 text-center mt-5 mt-lg-0">
//                   <img
//                     src={banner.image}
//                     alt={banner.title}
//                     className="img-fluid"
//                     style={{
//                       maxHeight: "620px",
//                       borderRadius: "32px",
//                       boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
//                       transform: "translateX(20px)"
//                     }}
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// }

// src/components/HeroBanner.jsx
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../assets/css/bootstrap.min.css";
import Banner4 from "../../assets/img/product/mac/banner1.jpg"
import Banner2 from "../../assets/img/product/mac/Apple-iPad-Pro-Magic-Keyboard-M2-hero-2up-221018_big.jpg.large_2x.jpg"
import Banner3 from "../../assets/img/product/mac/Apple-Watch-S9-hero-230912_Full-Bleed-Image.jpg.large_2x.jpg"

const BANNERS = [
  {
    id: 1,
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/f3832e180145769.6505ae76214ca.jpg",
    logo: "TAOSHOP",
    title: "Thiết Bị Apple Chính Hãng",
    description: "iPhone, iPad, MacBook, AirPods mới 100%, nguyên seal, bảo hành chính hãng Apple Việt Nam.",
    btnPrimary: { text: "Mua ngay", link: "/danh-muc/iphone" },
    btnSecondary: { text: "Xem tất cả", link: "/san-pham" },
    guarantee: "Hàng chính hãng · Giao nhanh 2h · 1 đổi 1 trong 30 ngày",
    bgGradient: "from-purple-600 to-pink-600",
  },
  {
    id: 2,
    image: Banner2,
    logo: "FLASH SALE 24H",
    title: "MacBook Air M3 Giảm Đến 8 Triệu",
    description: "Chỉ từ 23.990.000đ · Trả góp 0% · Tặng balo chính hãng",
    btnPrimary: { text: "Săn deal ngay", link: "/flash-sale" },
    btnSecondary: { text: "Xem chi tiết", link: "/danh-muc/macbook" },
    guarantee: "Giá rẻ nhất năm · Còn 05:23:11",
    bgGradient: "from-orange-500 to-red-600",
  },
  {
    id: 3,
    image: Banner3,
    logo: "iPHONE 16 SERIES",
    title: "Đặt trước iPhone 16 Pro Max",
    description: "Nhận máy sớm nhất · Ưu đãi đến 10 triệu · Tặng Apple Care+",
    btnPrimary: { text: "Đặt cọc ngay", link: "/iphone-16" },
    btnSecondary: { text: "Tìm hiểu thêm", link: "/tin-tuc/iphone-16" },
    guarantee: "Ưu tiên giao hàng · Hỗ trợ trả góp 0%",
    bgGradient: "from-blue-600 to-cyan-600",
  },
  {
    id: 4,
    image: Banner4,
    logo: "IPAD PRO M2",
    title: "Mua iPad Pro M2 Chính Hãng",
    description: "Giảm ngay 3 triệu · Trả góp 0% · Tặng phím Magic Keyboard",
    btnPrimary: { text: "Đặt trước", link: "/samsung-s25" },
    btnSecondary: { text: "So sánh", link: "/so-sanh/s25-vs-iphone16" },
    guarantee: "Quà tặng 15 triệu · Thu cũ đổi mới trợ giá",
    bgGradient: "from-green-600 to-teal-700",
  },
];

export default function HeroBanner() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    cssEase: "cubic-bezier(0.7, 0, 0.3, 1)",
    pauseOnHover: true,
    appendDots: dots => (
      <div style={{ bottom: "15px" }}>
        <ul className="slick-dots-custom"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <div className="slick-dot-custom"></div>
    )
  };

  return (
    <section className="hero-banner overflow-hidden" style={{ background: "#0f0f0f", paddingTop: "200px" }}>
      <Slider {...settings}>
        {BANNERS.map((banner) => (
          <div key={banner.id}>
            {/* Gradient overlay theo từng banner */}
            <div className={`relative bg-gradient-to-r ${banner.bgGradient} opacity-90`}>
              <div className="container mx-auto px-4">
                <div className="row align-items-center min-vh-75 py-5" style={{ minHeight: "680px", }}>
                  
                  {/* NỘI DUNG TRÁI */}
                  <div className="col-lg-6 col-12 text-lg-start text-center z-10 position-relative">
                    <p className="text-white fw-bold mb-3 tracking-widest text-shadow" style={{ fontSize: "1.3rem", letterSpacing: "4px" }}>
                      {banner.logo}
                    </p>

                    <h1 className="display-3 fw-bold text-white mb-4 text-shadow-lg" style={{ lineHeight: "1.2" }}>
                      {banner.title.split(" ").slice(0, 3).join(" ")}<br />
                      <span className="text-yellow-300">{banner.title.split(" ").slice(3).join(" ")}</span>
                    </h1>

                    <p className="lead text-white mb-5 opacity-90" style={{ fontSize: "1.25rem", maxWidth: "560px", margin: "0 auto 0 0" }}>
                      {banner.description}
                    </p>

                    <div className="d-flex flex-wrap gap-4 justify-content-lg-start justify-content-center mb-5">
                      <a
                        href={banner.btnPrimary.link}
                        className="btn btn-light btn-lg px-6 py-4 rounded-pill fw-bold shadow-lg hover-scale"
                      >
                        {banner.btnPrimary.text}
                      </a>
                      <a
                        href={banner.btnSecondary.link}
                        className="btn btn-outline-light btn-lg px-6 py-4 rounded-pill fw-bold hover-bg-white"
                      >
                        {banner.btnSecondary.text}
                      </a>
                    </div>

                    <p className="text-white fw-bold d-inline-flex align-items-center gap-3 bg-black bg-opacity-50 px-4 py-3 rounded-full">
                      <i className="fas fa-shield-alt text-yellow-400"></i>
                      {banner.guarantee}
                    </p>
                  </div>

                  {/* ẢNH PHẢI */}
                  <div className="col-lg-6 col-12 text-center mt-5 mt-lg-0">
                    <div className="position-relative d-inline-block">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="img-fluid rounded-3 shadow-2xl"
                        style={{
                          maxHeight: "620px",
                          border: "12px solid rgba(255,255,255,0.15)",
                          borderRadius: "36px",
                        }}
                      />
                      {/* Hiệu ứng sáng nhẹ */}
                      <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 rounded-3 pointer-events-none"
                        style={{
                          background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)",
                          transform: "translate(-50%, -50%)",
                        }}
                      ></div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* CSS tùy chỉnh cho dots đẹp hơn */}
      <style jsx global>{`
        .slick-dots-custom {
          display: flex !important;
          justify-content: center;
          gap: 12px;
          padding: 0;
          margin: 0;
        }
        .slick-dot-custom {
          width: 12px;
          height: 12px;
          background: rgba(255,255,255,0.4);
          border-radius: 50%;
          transition: all 0.4s ease;
        }
        .slick-active .slick-dot-custom {
          width: 40px;
          border-radius: 20px;
          background: white;
          box-shadow: 0 0 20px rgba(255,255,255,0.8);
        }
        .hover-scale {
          transition: transform 0.3s ease;
        }
        .hover-scale:hover {
          transform: scale(1.08);
        }
        .hover-bg-white:hover {
          background: white !important;
          color: #333 !important;
        }
        .text-shadow { text-shadow: 0 2px 10px rgba(0,0,0,0.6); }
        .text-shadow-lg { text-shadow: 0 4px 20px rgba(0,0,0,0.8); }
        .shadow-2xl { box-shadow: 0 35px 60px rgba(0,0,0,0.5); }
      `}</style>
    </section>
  );
}