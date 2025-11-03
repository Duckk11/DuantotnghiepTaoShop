import React from "react";
import Slider from "react-slick";

// CSS của slick-carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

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
export default function Categories() {
  const categories = [
    {
      id: 1,
      name: "Iphone",
      img: "https://iphone-mania.jp/wp-content/uploads/2025/02/28/iPhone17-Pro-concept.jpeg",
    },
    {
      id: 2,
      name: "MACBOOK",
      img: "https://macfinder.co.uk/wp-content/uploads/2022/12/img-MacBook-Pro-Retina-14-Inch-23934.jpg",
    },
    {
      id: 3,
      name: "Tai nghe",
      img: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121203-airpods-4.png",
    },
    {
      id: 4,
      name: "Màn hình",
      img: "https://phucanhcdn.com/media/product/22002_apple_imac_mk462zpa_01.jpg",
    },
    {
      id: 5,
      name: "Phụ kiện",
      img: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-ly1nz9mwhivv79",
    },
    {
      id: 6,
      name: "Apple pencil",
      img: "https://th.bing.com/th/id/R.242c57a0ecf89414081d842abe9ca226?rik=E6QC%2fC2TlrO59g&pid=ImgRaw&r=0",
    },
    {
      id: 7,
      name: "Macmini",
      img: "https://p.turbosquid.com/ts-thumb/LT/PGjD7d/Iz/apple_mac_mini_m4_02/png/1730634382/1920x1080/fit_q87/b14cbe6df3e1113ea967f3f92005c7f141457e52/apple_mac_mini_m4_02.jpg",
    },
  ];

  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 5 } },
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div
      className="category-list mt-5"
      style={{
        width: "1200px",
        margin: "0 auto",
        background: "#fff",
        padding: "20px",
        border: "none"
      }}
    >
      <Slider {...settings}>
        {categories.map((cat) => (
          <div className="item text-center" key={cat.id}>
            <img
              src={cat.img}
              alt={cat.name}
              style={{
                width: "180px",
                height: "180px",
                objectFit: "contain",
                borderRadius: "50%",
                padding: "5px",
              }}
            />
            <p style={{ marginTop: "10px", fontWeight: "500" }}>{cat.name}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}
