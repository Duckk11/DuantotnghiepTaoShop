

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

// // --- Custom arrows ---
// function NextArrow({ onClick }) {
//   return (
//     <div
//       className="custom-arrow next-arrow"
//       onClick={onClick}
//       style={{
//         right: "-30px",
//         position: "absolute",
//         top: "40%",
//         fontSize: "28px",
//         zIndex: 2,
//         cursor: "pointer",
//         color: "#222",
//         background: "#fff",
//         borderRadius: "50%",
//         boxShadow: "0 0 8px rgba(0,0,0,0.15)",
//         padding: "6px",
//       }}
//     >
//       <i className="bi bi-chevron-right"></i>
//     </div>
//   );
// }

// function PrevArrow({ onClick }) {
//   return (
//     <div
//       className="custom-arrow prev-arrow"
//       onClick={onClick}
//       style={{
//         left: "-30px",
//         position: "absolute",
//         top: "40%",
//         fontSize: "28px",
//         zIndex: 2,
//         cursor: "pointer",
//         color: "#222",
//         background: "#fff",
//         borderRadius: "50%",
//         boxShadow: "0 0 8px rgba(0,0,0,0.15)",
//         padding: "6px",
//       }}
//     >
//       <i className="bi bi-chevron-left"></i>
//     </div>
//   );
// }

// export default function BestSeller() {
//   const [flashSaleProducts, setFlashSaleProducts] = useState([]);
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

//   // ✅ Gọi API lấy sản phẩm Flash Sale
//   useEffect(() => {
//     const fetchFlashSale = async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:5000/api/products/flash-sale"
//         );
//         console.log("🔥 Flash Sale API:", res.data.data); // Debug giá
//         if (res.data?.success) setFlashSaleProducts(res.data.data);
//       } catch (err) {
//         console.error("API Flash Sale Error:", err);
//       }
//     };

//     fetchFlashSale();
//   }, []);

//   // ✅ Toggle wishlist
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
//     speed: 700,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2500,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//     responsive: [
//       { breakpoint: 992, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 576, settings: { slidesToShow: 1 } },
//     ],
//   };

//   const renderProduct = (p) => {
//     const isWishlisted = wishlist.includes(p._id);

//     // Lấy giá gốc và giá Flash Sale đúng
//     const price = Number(p.price) || 0;
//     const flashPrice = Number(p.flashSalePrice) || price;

    
//     return (
//       <div key={p._id} className="px-2">
//         <div className="card product-card mx-2">
//           <a href={`/product/${p._id}`}>
//             <img
//               src={p.imageUrl?.[0] || p.imageUrl}
//               className="card-img-top"
//               alt={p.name}
//               style={{
//                 height: "250px",
//                 objectFit: "cover",
//                 borderRadius: "10px",
//               }}
//             />
//           </a>

//           <div className="card-body">
//             <h5 className="card-title">
//               <a href={`/product/${p._id}`}>{p.name}</a>
//             </h5>

//             {/* Giá gốc và Flash Sale */}
//             <div className="d-flex justify-content-between align-items-center">
//               <span className="text-muted strike-through">
//                 <s>{formatVND(price)}</s>
//               </span>
//               <span className="sell-price">{formatVND(flashPrice)}</span>
//             </div>

//             {/* Trái tim wishlist */}
//             <div
//               className="icons mt-2"
//               style={{ cursor: "pointer", fontSize: "20px" }}
//               onClick={() => toggleWishlist(p._id)}
//             >
//               <i
//                 className={`bi ${
//                   isWishlisted ? "bi-heart-fill text-danger" : "bi-heart"
//                 }`}
//                 onClick={toggleWishlist}
//               ></i>
//             </div>

//             <span className="discount-badge">Flash Sale</span>
//           </div>

//           <a
//             href="/cart"
//             className="d-block rounded py-2 text-center border mx-3 mb-3 btn-cart"
//           >
//             Thêm giỏ hàng
//           </a>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <>
//       <div className="product mt-100">
//         <div className="container position-relative">
//           <div className="my-4 d-flex justify-content-between border-bottom pb-3">
//             <span className="section-title">🔥 Flash Sale</span>
//           </div>

//           {flashSaleProducts.length > 0 ? (
//             <Slider {...settings}>
//               {flashSaleProducts.map(renderProduct)}
//             </Slider>
//           ) : (
//             <p className="text-center text-muted py-5">
//               Không có sản phẩm Flash Sale.
//             </p>
//           )}
//         </div>
//       </div>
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

// --- Custom arrows ---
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

export default function BestSeller() {
  const [flashSaleProducts, setFlashSaleProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();

  // ✅ Format tiền VND
  const formatVND = (value) => {
    const number = Number(value);
    if (isNaN(number) || number <= 0) return "0₫";
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(number);
  };

  // ✅ Gọi API lấy sản phẩm Flash Sale
  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products/flash-sale");
        console.log("🔥 Flash Sale API:", res.data.data);

        if (res.data?.success) setFlashSaleProducts(res.data.data);
      } catch (err) {
        console.error("API Flash Sale Error:", err);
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

  // ✅ Slider setting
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

  // ✅ RENDER PRODUCT
  const renderProduct = (p) => {
    const isWishlisted = wishlist.includes(p._id);

    const price = Number(p.price) || 0;
    const flashPrice = Number(p.flashSalePrice) || price;

    return (
      <div key={p._id} className="px-2">
        <div className="card product-card mx-2">

          {/* ✅ CLICK TO DETAIL */}
          <div
         onClick={() => navigate(`/product-detail/${p._id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={p.imageUrl?.[0] || p.imageUrl}
              className="card-img-top"
              alt={p.name}
              style={{
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </div>

          <div className="card-body">
            <h5
              className="card-title"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/product/${p._id}`)}
            >
              {p.name}
            </h5>

            {/* Giá */}
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-muted">
                <s>{formatVND(price)}</s>
              </span>
              <span className="sell-price">{formatVND(flashPrice)}</span>
            </div>

            {/* ❤️ Wishlist */}
            <div
              className="icons mt-2"
              style={{ cursor: "pointer", fontSize: "20px" }}
              onClick={() => toggleWishlist(p._id)}
            >
              <i
                className={`bi ${
                  isWishlisted ? "bi-heart-fill text-danger" : "bi-heart"
                }`}
              ></i>
            </div>

            {/* Badge Flash Sale */}
            <span className="discount-badge">Flash Sale</span>
          </div>

          {/* Add to cart */}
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
          <span className="section-title">🔥 Flash Sale</span>
        </div>

        {flashSaleProducts.length > 0 ? (
          <Slider {...settings}>
            {flashSaleProducts.map(renderProduct)}
          </Slider>
        ) : (
          <p className="text-center text-muted py-5">Không có sản phẩm Flash Sale.</p>
        )}
      </div>
    </div>
  );
}
