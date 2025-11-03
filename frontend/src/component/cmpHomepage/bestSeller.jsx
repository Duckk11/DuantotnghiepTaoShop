
import React from "react";
import Slider from "react-slick";

import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";

// --- Nút điều hướng custom ---
function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="custom-arrow next-arrow"
      onClick={onClick}
      style={{
        right: "-30px",
        position: "absolute",
        top: "40%",
        fontSize: "28px",
        zIndex: 2,
        cursor: "pointer",
        color: "#222",
        background: "#fff",
        borderRadius: "50%",
        boxShadow: "0 0 8px rgba(0,0,0,0.15)",
        padding: "6px",
      }}
    >
      <i className="bi bi-chevron-right"></i>
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="custom-arrow prev-arrow"
      onClick={onClick}
      style={{
        left: "-30px",
        position: "absolute",
        top: "40%",
        fontSize: "28px",
        zIndex: 2,
        cursor: "pointer",
        color: "#222",
        background: "#fff",
        borderRadius: "50%",
        boxShadow: "0 0 8px rgba(0,0,0,0.15)",
        padding: "6px",
      }}
    >
      <i className="bi bi-chevron-left"></i>
    </div>
  );
}

export default function BestSeller() {
  // --- 3 nhóm sản phẩm ---
  const productsLastest = [
    {
      id: 1,
      name: "OnePlus CE2 Lite 5G (6GB RAM)",
      img: "https://iphone-mania.jp/wp-content/uploads/2025/02/28/iPhone17-Pro-concept.jpeg",
      oldPrice: "$1500.00",
      newPrice: "$1200.00",
      discount: "20% OFF",
    },
    {
      id: 2,
      name: "iPhone 16 Pro",
      img: "https://images.macrumors.com/article-new/2024/05/iPhone-17-Plus-Feature.jpg",
      oldPrice: "$1800.00",
      newPrice: "$1500.00",
      discount: "15% OFF",
    },
    {
      id: 3,
      name: "MacBook Air M3",
      img: "https://macfinder.co.uk/wp-content/uploads/2022/12/img-MacBook-Pro-Retina-14-Inch-23934.jpg",
      oldPrice: "$2400.00",
      newPrice: "$2000.00",
      discount: "17% OFF",
    },
    {
      id: 4,
      name: "Apple Watch Ultra",
      img: "https://th.bing.com/th/id/OIP.6iAxMIvMIMccX9gkGzVZ2gAAAA?pid=ImgDet&w=1200&h=1200&rs=1",
      oldPrice: "$1200.00",
      newPrice: "$950.00",
      discount: "21% OFF",
    },
    {
      id: 5,
      name: "AirPods Pro 2",
      img: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/121203-airpods-4.png",
      oldPrice: "$400.00",
      newPrice: "$320.00",
      discount: "20% OFF",
    },
  ];

  const productsPopularity = [
  {
    id: 6,
    name: "Samsung S24 Ultra",
    img: "https://cdn.tgdd.vn/Products/Images/42/305658/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
    link: "https://www.samsung.com/samsung-s24-ultra",
    oldPrice: "$1500.00",
    newPrice: "$1300.00",
    discount: "13% OFF",
  },
  {
    id: 7,
    name: "Google Pixel 8 Pro",
    img: "https://cdn.tgdd.vn/Products/Images/42/302902/google-pixel-8-pro-den-thumb-600x600.jpg",
    link: "https://store.google.com/pixel-8-pro",
    oldPrice: "$1200.00",
    newPrice: "$999.00",
    discount: "17% OFF",
  },
  {
    id: 8,
    name: "Xiaomi 14 Ultra",
    img: "https://cdn.tgdd.vn/Products/Images/42/309835/xiaomi-14-ultra-trang-thumb-600x600.jpg",
    link: "https://www.mi.com/xiaomi-14-ultra",
    oldPrice: "$1100.00",
    newPrice: "$880.00",
    discount: "20% OFF",
  },
  {
    id: 9,
    name: "Vivo V30",
    img: "https://cdn.tgdd.vn/Products/Images/42/250622/vivo-v30-thumb-tim-600x600.jpg",
    link: "https://www.vivo.com/v30",
    oldPrice: "$900.00",
    newPrice: "$780.00",
    discount: "13% OFF",
  },
];


const productsTopRate = [
  {
    id: 10,
    name: "iPhone 13 Pro Max",
    img: "https://cdn.tgdd.vn/Products/Images/42/210648/iphone-13-pro-max-thumb-600x600.jpg",
    link: "https://www.apple.com/iphone-13-pro-max",
    oldPrice: "$1200.00",
    newPrice: "$999.00",
    discount: "16% OFF",
  },
  {
    id: 11,
    name: "OnePlus 12R",
    img: "https://cdn.tgdd.vn/Products/Images/42/309259/oneplus-12r-xanh-thumb-600x600.jpg",
    link: "https://www.oneplus.com/12r",
    oldPrice: "$950.00",
    newPrice: "$850.00",
    discount: "10% OFF",
  },
  {
    id: 12,
    name: "OPPO Find N3 Flip",
    img: "https://cdn.tgdd.vn/Products/Images/42/289701/oppo-find-n3-flip-thumb-den-600x600.jpg",
    link: "https://www.oppo.com/find-n3-flip",
    oldPrice: "$1100.00",
    newPrice: "$950.00",
    discount: "14% OFF",
  },
  {
    id: 13,
    name: "Asus ROG Phone 8",
    img: "https://cdn.tgdd.vn/Products/Images/42/314431/asus-rog-phone-8-thumb-600x600.jpg",
    link: "https://www.asus.com/rog-phone-8",
    oldPrice: "$1300.00",
    newPrice: "$1100.00",
    discount: "15% OFF",
  },
];


  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const renderProduct = (p) => (
    <div key={p.id} className="px-2">
      <div className="card product-card mx-2">
        <a href="shop-single.html">
          <img
            src={p.img}
            className="card-img-top"
            alt={p.name}
            style={{
              height: "250px",
              objectFit: "cover",
              border: "none",
              borderRadius: "10px",
            }}
          />
        </a>
        <div className="card-body">
          <h5 className="card-title">
            <a href="shop-single.html">{p.name}</a>
          </h5>
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted strike-through">
              <s>{p.oldPrice}</s>
            </span>
            <span className="sell-price">{p.newPrice}</span>
          </div>
          <div className="icons">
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
          <span className="discount-badge">{p.discount}</span>
        </div>
        <a
          href="cart.html"
          className="d-block rounded py-2 text-center border mx-3 mb-3 btn-cart"
        >
          Add to Cart
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* --- BEST SELLING --- */}
      <div className="product mt-100">
        <div className="container position-relative">
          {/* --- Header --- */}
          <div className="my-4 d-block d-sm-block d-md-flex d-lg-flex justify-content-between border-bottom pb-3">
            <div>
              <span className="section-title">Best Selling</span>
            </div>
            <div>
              <ul className="nav nav-pills" id="pills-tab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="pills-lastest-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-lastest"
                    type="button"
                    role="tab"
                  >
                    Lastest
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-popularity-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-popularity"
                    type="button"
                    role="tab"
                  >
                    Popularity
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="pills-top-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-top"
                    type="button"
                    role="tab"
                  >
                    Top Rate
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* --- Tabs --- */}
          <div className="tab-content" id="pills-tabContent">
            {/* Lastest */}
            <div
              className="tab-pane fade show active"
              id="pills-lastest"
              role="tabpanel"
            >
              <Slider {...settings}>{productsLastest.map(renderProduct)}</Slider>
            </div>

            {/* Popularity */}
            <div className="tab-pane fade" id="pills-popularity" role="tabpanel">
              <Slider {...settings}>
                {productsPopularity.map(renderProduct)}
              </Slider>
            </div>

            {/* Top Rate */}
            <div className="tab-pane fade" id="pills-top" role="tabpanel">
              <Slider {...settings}>{productsTopRate.map(renderProduct)}</Slider>
            </div>
          </div>
        </div>
      </div>

      {/* --- HERO BANNER --- */}
      <div className="hero-banner-section mt-100">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <div className="position-relative hero-banner">
                <img
                  src="https://images.macrumors.com/article-new/2024/05/iPhone-17-Plus-Feature.jpg"
                  className="rounded"
                  alt="eCommerce Html Template"
                />
                <div className="hero-banner-info">
                  <h5 className="hero-banner-title">Super Sale</h5>
                  <h3 className="hero-banner-title1">New Collection</h3>
                  <a href="shop.html" className="btn-buy mt-4">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-4">
              <div className="position-relative hero-banner">
                <img
                  src="https://images.macrumors.com/article-new/2024/05/iPhone-17-Plus-Feature.jpg"
                  className="rounded"
                  alt="shop_banner_img1"
                />
                <div className="hero-banner-info">
                  <h5 className="hero-banner-title">Super Sale</h5>
                  <h3 className="hero-banner-title1">Sale 40% Off</h3>
                  <a href="shop.html" className="btn-buy mt-4">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
