import React from "react";
import Slider from "react-slick";

import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";

export default function Product() {
  const products = [
  {
    id: 1,
    name: "OnePlus CE2 Lite 5G (6GB RAM)",
    img: "https://iphone-mania.jp/wp-content/uploads/2025/02/28/iPhone17-Pro-concept.jpeg",
    link: "https://www.oneplus.com/oneplus-ce2-lite-5g", // thêm link sản phẩm
    oldPrice: "$1500.00",
    newPrice: "$1200.00",
    discount: "20% OFF",
  },
  {
    id: 2,
    name: "iPhone 16 Pro",
    img: "https://images.macrumors.com/article-new/2024/05/iPhone-17-Plus-Feature.jpg",
    link: "https://www.apple.com/iphone-16-pro",
    oldPrice: "$1800.00",
    newPrice: "$1500.00",
    discount: "15% OFF",
  },
  {
    id: 3,
    name: "MacBook Air M3",
    img: "https://macfinder.co.uk/wp-content/uploads/2022/12/img-MacBook-Pro-Retina-14-Inch-23934.jpg",
    link: "https://www.apple.com/macbook-air-m3",
    oldPrice: "$2400.00",
    newPrice: "$2000.00",
    discount: "17% OFF",
  },
  {
    id: 4,
    name: "Apple Watch Ultra",
    img: "https://th.bing.com/th/id/OIP.6iAxMIvMIMccX9gkGzVZ2gAAAA?pid=ImgDet&w=1200&h=1200&rs=1",
    link: "https://www.apple.com/apple-watch-ultra",
    oldPrice: "$1200.00",
    newPrice: "$950.00",
    discount: "21% OFF",
  },
  {
    id: 5,
    name: "AirPods Pro 2",
    img: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121203-airpods-4.png",
    link: "https://www.apple.com/airpods-pro-2",
    oldPrice: "$400.00",
    newPrice: "$320.00",
    discount: "20% OFF",
  },
  {
    id: 6,
    name: "iPad Pro M4 2025",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-og-202405?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1715096009099",
    link: "https://www.apple.com/ipad-pro-m4-2025",
    oldPrice: "$2100.00",
    newPrice: "$1900.00",
    discount: "10% OFF",
  },
  {
    id: 7,
    name: "Samsung Galaxy S25 Ultra",
    img: "https://images.samsung.com/is/image/samsung/assets/global/galaxy-s25-ultra/galaxy-s25-ultra-highlights-kv.jpg",
    link: "https://www.samsung.com/galaxy-s25-ultra",
    oldPrice: "$1700.00",
    newPrice: "$1550.00",
    discount: "9% OFF",
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    img: "https://cdn.tgdd.vn/Products/Images/54/272037/tai-nghe-chup-tai-bluetooth-sony-wh-1000xm5-thumb-1-600x600.jpg",
    link: "https://www.sony.com/wh-1000xm5",
    oldPrice: "$500.00",
    newPrice: "$430.00",
    discount: "14% OFF",
  },
  {
    id: 9,
    name: "Logitech MX Master 4",
    img: "https://cdn.tgdd.vn/Products/Images/86/306953/chuot-bluetooth-logitech-mx-master-3s-thumb-1-600x600.jpg",
    link: "https://www.logitech.com/mx-master-4",
    oldPrice: "$180.00",
    newPrice: "$150.00",
    discount: "16% OFF",
  },
  {
    id: 10,
    name: "Dell XPS 15 OLED",
    img: "https://th.bing.com/th/id/R.aaa9f1d3485b37e86b798cb3d79eab2b?rik=ZHZdWIk0Wfsl9g&pid=ImgRaw&r=0",
    link: "https://www.dell.com/xps-15-oled",
    oldPrice: "$2600.00",
    newPrice: "$2200.00",
    discount: "15% OFF",
  },
];


  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: (
      <button className="slick-prev btn btn-light rounded-circle shadow-sm">
        <i className="bi bi-chevron-left"></i>
      </button>
    ),
    nextArrow: (
      <button className="slick-next btn btn-light rounded-circle shadow-sm">
        <i className="bi bi-chevron-right"></i>
      </button>
    ),
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <>
      {/* --- DEAL OF THE DAY --- */}
      <div className="product mt-100">
        <div className="container">
          <div className="my-4 d-flex justify-content-between border-bottom pb-3">
            <span className="section-title">Deal Of The Days</span>
            <div>
              <span className="clock text-danger">
                <i className="bi bi-clock"></i>
              </span>
              <span id="dealtimer">00:00:00:00</span>
            </div>
          </div>

          {/* --- Product Slider --- */}
<Slider {...settings}>
  {products.map((item) => (
    <div key={item.id} className="px-3">
      <div className="card product-card">
        <a href={item.link} target="_blank" rel="noopener noreferrer">
          <img
            src={item.img}
            className="card-img-top"
            alt={item.name}
            style={{
              height: "250px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        </a>
        <div className="card-body">
          <h5 className="card-title">
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
          </h5>
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted strike-through">
              <s>{item.oldPrice}</s>
            </span>
            <span className="sell-price">{item.newPrice}</span>
          </div>
          <div className="icons mb-2">
            <a href="#" data-bs-toggle="tooltip" title="Wishlist">
              <i className="bi bi-heart"></i>
            </a>
            <a href="#" data-bs-toggle="tooltip" title="Quick view">
              <i className="bi bi-eye"></i>
            </a>
            <a href="#" data-bs-toggle="tooltip" title="Compare">
              <i className="bi bi-arrow-left-right"></i>
            </a>
          </div>
          <span className="discount-badge">{item.discount}</span>
        </div>

        {/* --- Add to Cart nhỏ gọn --- */}
        <div className="text-center mb-3">
           <a
          href="cart.html"
          className="d-block rounded py-2 text-center border mx-3 mb-3 btn-cart"
        >
          Add to Cart
        </a>
        </div>
      </div>
    </div>
  ))}
</Slider>

        </div>
      </div>

      {/* --- OFFER BANNER --- */}
      <div className="section-offer mt-100 d-none d-lg-block">
        <div className="container">
          <div className="position-relative">
            <img
              src="https://templaterise-theme.github.io/electromart/assets/images/banner/shoping-laptop.png"
              className="w-100 rounded"
              alt="eCommerce Html Template"
            />
            <div className="section-offer-info">
              <p className="offer-info-dis">
                Sale <b className="text-warning font-italic">30% Off</b>
              </p>
              <p className="offer-info-title">Mi Laptop</p>
              <p className="offer-specific">HD Touchscreen, 11th Gen Intel</p>
              <a href="shop.html" className="btn-buy mt-3">
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- POLICY SECTION --- */}
      <div className="section-policy mt-100">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4">
              <i className="bi bi-truck fs-1"></i>
              <h3 className="mt-2">Free Delivery</h3>
              <p>If you are going to use of Lorem, you need to be sure there anything.</p>
            </div>
            <div className="col-md-4">
              <i className="bi bi-currency-dollar fs-1"></i>
              <h3 className="mt-2">30 Day Return</h3>
              <p>If you are going to use of Lorem, you need to be sure there anything.</p>
            </div>
            <div className="col-md-4">
              <i className="bi bi-headphones fs-1"></i>
              <h3 className="mt-2">24/7 Support</h3>
              <p>If you are going to use of Lorem, you need to be sure there anything.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
