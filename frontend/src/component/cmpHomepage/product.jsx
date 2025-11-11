


// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import axios from "axios";

// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/plugin/nice-select/nice-select.css";
// import "../../assets/plugin/nouislider/nouislider.min.css";
// import "../../assets/css/slick.min.css";
// import "../../assets/plugin/slick/slick.css";
// import "../../assets/css/style.css";

// export default function Product() {
//   const [products, setProducts] = useState([]);
//   const [wishlist, setWishlist] = useState([]);

//   const formatVND = (value) => {
//     const number = Number(value);
//     if (isNaN(number) || number <= 0) return "0₫";
//     return new Intl.NumberFormat("vi-VN", {
//       style: "currency",
//       currency: "VND",
//       maximumFractionDigits: 0,
//     }).format(number);
//   };

//   useEffect(() => {
//     const fetchFlashSale = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:5000/api/products/flash-sale"
//         );
//         if (res.data?.success) setProducts(res.data.data);
//       } catch (err) {
//         console.error("Flash Sale API error:", err);
//       }
//     };
//     fetchFlashSale();
//   }, []);

//   const toggleWishlist = (productId) => {
//     setWishlist((prev) =>
//       prev.includes(productId)
//         ? prev.filter((id) => id !== productId)
//         : [...prev, productId]
//     );
//   };

//   const settings = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     arrows: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     prevArrow: (
//       <button className="slick-prev btn btn-light rounded-circle shadow-sm">
//         <i className="bi bi-chevron-left"></i>
//       </button>
//     ),
//     nextArrow: (
//       <button className="slick-next btn btn-light rounded-circle shadow-sm">
//         <i className="bi bi-chevron-right"></i>
//       </button>
//     ),
//     responsive: [
//       { breakpoint: 992, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 576, settings: { slidesToShow: 1 } },
//     ],
//   };

//   return (
//     <>
//       <div className="product mt-100">
//         <div className="container">
//           <div className="my-4 d-flex justify-content-between border-bottom pb-3">
//             <span className="section-title">Deal Of The Days</span>
//             <div>
//               <span className="clock text-danger">
//                 <i className="bi bi-clock"></i>
//               </span>
//               <span id="dealtimer">00:00:00:00</span>
//             </div>
//           </div>

//           <Slider {...settings}>
//             {products.map((item) => {
//               const price = Number(item.price) || 0;
//               const flashPrice = Number(item.flashSalePrice) || price;
//               const discount =
//                 price > 0
//                   ? Math.round(((price - flashPrice) / price) * 100)
//                   : 0;
//               const isWishlisted = wishlist.includes(item._id);

//               return (
//                 <div key={item._id} className="px-3">
//                   <div className="card product-card position-relative">
//                     {/* ❤️ Wishlist overlay */}
//                     <button
//                       className="wishlist-btn position-absolute top-0 end-0 m-2 rounded-circle shadow-sm p-2 border-0"
//                       style={{ zIndex: 10, background: "none", border: "none" }}
//                       onClick={() => toggleWishlist(item._id)}
//                     >
//                       <i
//                         className={`bi fs-5 ${
//                           isWishlisted
//                             ? "bi-heart-fill text-danger"
//                             : "bi-heart"
//                         }`}
//                       ></i>
//                     </button>

//                     {/* Product image */}
//                     <a href={`/product/${item._id}`}>
//                       <img
//                         src={item.imageUrl?.[0] || item.imageUrl}
//                         className="card-img-top"
//                         alt={item.name}
//                         style={{
//                           height: "250px",
//                           objectFit: "cover",
//                           borderRadius: "10px",
//                         }}
//                       />
//                     </a>

//                     <div className="card-body">
//                       <h5 className="card-title">
//                         <a href={`/product/${item._id}`}>{item.name}</a>
//                       </h5>

//                       <div className="d-flex justify-content-between align-items-center">
//                         <span className="text-muted strike-through">
//                           <s>{formatVND(price)}</s>
//                         </span>
//                         <span className="sell-price">{formatVND(flashPrice)}</span>
//                       </div>

//                       <span className="discount-badge">
//                         Flash Sale {discount > 0 ? `-${discount}%` : ""}
//                       </span>
//                     </div>

//                     <div className="text-center mb-3">
//                       <a
//                         href="cart.html"
//                         className="d-block rounded py-2 text-center border mx-3 mb-3 btn-cart"
//                       >
//                         Add to Cart
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </Slider>
//         </div>
//       </div>

//       {/* --- CSS cho Wishlist hover --- */}
//       <style>
//         {`
//           .product-card .wishlist-btn {
//             opacity: 0;
//             transition: opacity 0.3s ease;
//           }
//           .product-card:hover .wishlist-btn {
//             opacity: 1;
//           }
//         `}
//       </style>
//     </>
//   );
// }


import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";

// ✅ Custom Arrows
function NextArrow({ onClick }) {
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

function PrevArrow({ onClick }) {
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

export default function Product() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();

  // ✅ Format tiền
  const formatVND = (value) => {
    const number = Number(value);
    if (isNaN(number) || number <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(number);
  };

  // ✅ Get Flash Sale API
  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/flash-sale");
        if (res.data?.success) setProducts(res.data.data);
      } catch (err) {
        console.error("Flash Sale API error:", err);
      }
    };

    fetchFlashSale();
  }, []);

  // ✅ Toggle Wishlist
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // ✅ Slider Settings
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

  // ✅ Render Product giống BestSeller
  const renderProduct = (item) => {
    const price = Number(item.price) || 0;
    const flashPrice = Number(item.flashSalePrice) || price;
    const isWishlisted = wishlist.includes(item._id);

    const discount =
      price > 0 ? Math.round(((price - flashPrice) / price) * 100) : 0;

    return (
      <div key={item._id} className="px-2">
        <div className="card product-card mx-2 position-relative">

          {/* ❤️ Wishlist button */}
          <div
            className="icons position-absolute top-0 end-0 mt-2 me-2"
            style={{ cursor: "pointer", fontSize: "22px", zIndex: 5 }}
            onClick={() => toggleWishlist(item._id)}
          >
            <i
              className={`bi ${
                isWishlisted ? "bi-heart-fill text-danger" : "bi-heart"
              }`}
            ></i>
          </div>

          {/* ✅ IMAGE CLICK */}
          <div
            onClick={() => navigate(`/product-detail/${item._id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={item.imageUrl?.[0] || item.imageUrl}
              className="card-img-top"
              alt={item.name}
              style={{
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </div>

          <div className="card-body">
            {/* ✅ NAME CLICK */}
            <h5
              className="card-title"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/product-detail/${item._id}`)}
            >
              {item.name}
            </h5>

            {/* Giá */}
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted">
                <s>{formatVND(price)}</s>
              </span>
              <span className="sell-price">{formatVND(flashPrice)}</span>
            </div>

            {/* Badge */}
            <span className="discount-badge">
              Flash Sale {discount > 0 ? `-${discount}%` : ""}
            </span>
          </div>

          {/* Add to Cart */}
          <button className="d-block rounded py-2 text-center border mx-3 mb-3 btn-cart">
            Thêm giỏ hàng
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="product mt-100">
      <div className="container position-relative">
        <div className="my-4 d-flex justify-content-between border-bottom pb-3">
          <span className="section-title">🔥 Deal Of The Day</span>
          <div>
            <span className="clock text-danger">
              <i className="bi bi-clock"></i>
            </span>
            <span id="dealtimer">00:00:00:00</span>
          </div>
        </div>

        {products.length > 0 ? (
          <Slider {...settings}>{products.map(renderProduct)}</Slider>
        ) : (
          <p className="text-center text-muted py-5">Không có sản phẩm.</p>
        )}
      </div>
    </div>
  );
}
