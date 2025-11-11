

// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import Slider from "react-slick";

// export default function DetailProduct() {
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);
//   const [activeTab, setActiveTab] = useState("description");
//   const [mainImageIndex, setMainImageIndex] = useState(0);

//   // Fetch product
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
//         const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;
//         setProduct(data || null);
//         setMainImageIndex(0);
//       } catch (err) {
//         console.error("❌ API Error:", err);
//       }
//     };

//     if (productId) fetchProduct();
//   }, [productId]);

  
//   // loading giữ nguyên layout
//   if (!product) return <div className="container py-5">Đang tải sản phẩm...</div>;

//   const thumbnails = Array.isArray(product.imageUrl) ? product.imageUrl : [product.imageUrl];

//   const relatedProducts = [
//     {
//       name: "iPhone 15 Pro",
//       price: "27.990.000₫",
//       img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg",
//     },
//     {
//       name: "iPhone 14 Pro Max",
//       price: "25.490.000₫",
//       img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg",
//     },
//     {
//       name: "iPhone 13 Pro",
//       price: "21.990.000₫",
//       img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg",
//     },
//     {
//       name: "iPhone 12",
//       price: "16.490.000₫",
//       img: "https://cdn.tgdd.vn/Products/Images/42/228736/iphone-12-xanh-la-thumbnew-600x600.jpg",
//     },
//     {
//       name: "iPhone 11",
//       price: "12.990.000₫",
//       img: "https://cdn.tgdd.vn/Products/Images/42/201231/iphone-11-black-thumb-600x600.jpg",
//     },
//   ];

//   const NextArrow = ({ onClick }) => (
//     <button className="slick-arrow slick-next" onClick={onClick} style={{ right: "-25px" }}>
//       <i className="bi bi-chevron-right"></i>
//     </button>
//   );

//   const PrevArrow = ({ onClick }) => (
//     <button className="slick-arrow slick-prev" onClick={onClick} style={{ left: "-25px" }}>
//       <i className="bi bi-chevron-left"></i>
//     </button>
//   );

//   const sliderSettings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//     responsive: [
//       { breakpoint: 992, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 576, settings: { slidesToShow: 1 } },
//     ],
//   };

//   return (
//     <div className="product-detail bg-light py-5">
//       <div className="container bg-white p-4 rounded shadow-sm">
//         {/* ====== THÔNG TIN CHI TIẾT ====== */}
//         <div className="row">
//           {/* Hình ảnh sản phẩm */}
//           <div className="col-md-6 text-center">
//             <img
//               src={thumbnails[mainImageIndex]}
//               alt={product.name}
//               className="img-fluid rounded border mb-3"
//               style={{ maxHeight: "450px", objectFit: "contain" }}
//             />
//             <div className="d-flex justify-content-center gap-2">
//               {thumbnails.map((img, idx) => (
//                 <img
//                   key={idx}
//                   src={img}
//                   alt={`Thumbnail ${idx + 1}`}
//                   className={`img-thumbnail ${mainImageIndex === idx ? "border-2" : ""}`}
//                   style={{
//                     width: "80px",
//                     height: "80px",
//                     objectFit: "cover",
//                     cursor: "pointer",
//                     border: mainImageIndex === idx ? "2px solid #ff6700" : undefined,
//                   }}
//                   onClick={() => setMainImageIndex(idx)}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* Thông tin sản phẩm */}
//           <div className="col-md-6">
//             <h2 className="fw-bold mb-2">{product.name}</h2>
//             <p className="text-success fw-semibold mb-1">Hàng chính hãng VN/A • Mới 100%</p>

//             <div className="mb-3">
//               <span className="fw-bold fs-3" style={{ color: "#ff6700" }}>
//                 {Number(product.price)?.toLocaleString()}₫
//               </span>
//               <span className="text-muted ms-2">
//                 {/* giữ nguyên hardcode strike price if exists in product */}
//                 {product.originalPrice && <del>{Number(product.originalPrice).toLocaleString()}₫</del>}
//               </span>
//               <span className="badge ms-2" style={{ backgroundColor: "#ff6700" }}>
//                 Giảm
//               </span>
//             </div>

//             <div className="mb-3">
//               <p className="fw-semibold mb-2">Chọn màu:</p>
//               <div className="d-flex gap-3 flex-wrap">
//                 {[{ color: "#C0C0C0", name: "Natural Titanium" }, { color: "#1D3557", name: "Blue Titanium" }, { color: "#000000", name: "Black Titanium" }, { color: "#FFFFFF", name: "White Titanium" }].map((c, idx) => (
//                   <div key={idx} className="d-flex align-items-center border p-2 rounded" style={{ cursor: "pointer" }}>
//                     <div className="rounded-circle me-2" style={{ backgroundColor: c.color, width: "20px", height: "20px", border: "1px solid #ddd" }}></div>
//                     <span>{c.name}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="mb-4">
//               <p className="fw-semibold mb-2">Dung lượng:</p>
//               <div className="d-flex gap-3 flex-wrap">
//                 {["128GB", "256GB", "512GB", "1TB"].map((s, idx) => (
//                   <button key={idx} className={`btn ${idx === 1 ? "btn-dark" : "btn-outline-dark"} btn-sm rounded-pill px-3`}>{s}</button>
//                 ))}
//               </div>
//             </div>

//             <div className="mb-4">
//               <button className="btn btn-lg w-100 rounded-pill fw-semibold" style={{ backgroundColor: "#ff6700", color: "white" }}>
//                 <i className="bi bi-cart3 me-2"></i>Mua ngay
//               </button>

//               <div className="d-flex justify-content-between mt-2">
//                 <button className="btn btn-outline-secondary flex-grow-1 me-2 rounded-pill">Thêm vào giỏ</button>
//                 <button className="btn btn-outline-secondary flex-grow-1 rounded-pill"><i className="bi bi-heart me-2"></i>Yêu thích</button>
//               </div>

//               {/* ✅ Cam kết sản phẩm */}
//               <div className="mt-4 p-3 rounded shadow-sm" style={{ backgroundColor: "#fff", border: "1px solid #eee" }}>
//                 <h6 className="fw-bold mb-3 d-flex align-items-center"><i className="bi bi-shield-check me-2" style={{ color: "#ff6700" }}></i>Cam kết sản phẩm</h6>
//                 <ul className="list-unstyled mb-0">
//                   <li className="d-flex align-items-center mb-2"><i className="bi bi-check-circle me-2" style={{ color: "#ff6700" }}></i><span>Hàng chính hãng Apple, mới 100%</span></li>
//                   <li className="d-flex align-items-center mb-2"><i className="bi bi-truck me-2" style={{ color: "#ff6700" }}></i><span>Giao hàng nhanh toàn quốc</span></li>
//                   <li className="d-flex align-items-center mb-2"><i className="bi bi-credit-card me-2" style={{ color: "#ff6700" }}></i><span>Thanh toán linh hoạt, trả góp 0%</span></li>
//                   <li className="d-flex align-items-center mb-2"><i className="bi bi-wrench-adjustable me-2" style={{ color: "#ff6700" }}></i><span>Bảo hành 12 tháng chính hãng Apple VN</span></li>
//                   <li className="d-flex align-items-center"><i className="bi bi-gear me-2" style={{ color: "#ff6700" }}></i><span>Giá sản phẩm đã bao gồm thuế VAT</span></li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ====== TAB MÔ TẢ / THÔNG SỐ / ĐÁNH GIÁ ====== */}
//         <div className="mt-5">
//           <ul className="nav nav-tabs">
//             <li className="nav-item">
//               <button className={`nav-link ${activeTab === "description" ? "active" : ""}`} onClick={() => setActiveTab("description")}>Mô tả sản phẩm</button>
//             </li>
//             <li className="nav-item">
//               <button className={`nav-link ${activeTab === "specs" ? "active" : ""}`} onClick={() => setActiveTab("specs")}>Thông số kỹ thuật</button>
//             </li>
//             <li className="nav-item">
//               <button className={`nav-link ${activeTab === "reviews" ? "active" : ""}`} onClick={() => setActiveTab("reviews")}>Đánh giá (12)</button>
//             </li>
//           </ul>

//           <div className="tab-content border border-top-0 p-4">
//             {activeTab === "description" && (
//               <div>
//                 <p>
//                   {product.description ||
//                     `iPhone mang đến trải nghiệm đột phá với chip mạnh mẽ, khung titan bền bỉ và camera cải tiến. Màn hình Super Retina XDR mang lại màu sắc sống động.`}
//                 </p>
//                 <p>
//                   Với USB-C mới, tốc độ truyền tải nhanh hơn. Face ID, Dynamic Island và iOS giúp trải nghiệm người dùng mượt mà hơn bao giờ hết.
//                 </p>
//               </div>
//             )}

//             {activeTab === "specs" && (
//               <table className="table table-bordered">
//                 <tbody>
//                   <tr>
//                     <td>Chip:</td>
//                     <td>{product.specifications?.Chip || "A17 Pro"}</td>
//                   </tr>
//                   <tr>
//                     <td>Màn hình:</td>
//                     <td>{product.specifications?.Screen || '6.7" Super Retina XDR'}</td>
//                   </tr>
//                   <tr>
//                     <td>Camera:</td>
//                     <td>{product.specifications?.Camera || "48MP + 12MP + 12MP"}</td>
//                   </tr>
//                   <tr>
//                     <td>Pin:</td>
//                     <td>{product.specifications?.Battery || "29 giờ xem video"}</td>
//                   </tr>
//                   <tr>
//                     <td>SIM:</td>
//                     <td>{product.specifications?.SIM || "Dual eSIM (Không khe SIM vật lý)"}</td>
//                   </tr>
//                   <tr>
//                     <td>Bảo hành:</td>
//                     <td>{product.specifications?.Warranty || "12 tháng chính hãng Apple VN/A"}</td>
//                   </tr>
//                 </tbody>
//               </table>
//             )}

//             {activeTab === "reviews" && (
//               <div className="review-section">
//                 <div className="border rounded p-4 mb-4 bg-light">
//                   <h5 className="fw-bold mb-3">Đánh giá {product.name}</h5>
//                   <div className="row align-items-center">
//                     <div className="col-md-4 text-center">
//                       <h1 className="display-4 fw-bold" style={{ color: "#ff6600" }}>
//                         5.0<span className="fs-4 text-dark">/5</span>
//                       </h1>
//                       <div className="mb-2">
//                         {[...Array(5)].map((_, i) => (
//                           <i key={i} className="bi bi-star-fill fs-5" style={{ color: "#ff6600" }}></i>
//                         ))}
//                       </div>
//                       <p className="text-muted mb-2">119 lượt đánh giá</p>
//                       <button className="btn rounded-pill px-4 fw-semibold text-white" style={{ backgroundColor: "#ff6600", borderColor: "#ff6600" }}>Viết đánh giá</button>
//                     </div>

//                     <div className="col-md-4">
//                       {[5, 4, 3, 2, 1].map((s) => (
//                         <div key={s} className="d-flex align-items-center mb-1">
//                           <span className="me-2">
//                             {s} <i className="bi bi-star-fill" style={{ color: "#ff6600" }}></i>
//                           </span>
//                           <div className="progress flex-grow-1" style={{ height: "8px" }}>
//                             <div className="progress-bar" role="progressbar" style={{ width: s === 5 ? "100%" : "0%", backgroundColor: "#ff6600" }}></div>
//                           </div>
//                           <span className="ms-2 text-muted">{s === 5 ? "119" : "0"} đánh giá</span>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="col-md-4">
//                       <h6 className="fw-bold">Đánh giá theo trải nghiệm</h6>
//                       <div className="d-flex justify-content-between"><span>Hiệu năng</span><span style={{ color: "#ff6600" }}>★★★★★</span></div>
//                       <div className="d-flex justify-content-between"><span>Thời lượng pin</span><span style={{ color: "#ff6600" }}>★★★★★</span></div>
//                       <div className="d-flex justify-content-between"><span>Chất lượng camera</span><span style={{ color: "#ff6600" }}>★★★★★</span></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="border rounded p-3 mb-4">
//                   <h6 className="fw-bold mb-3">Lọc đánh giá theo</h6>
//                   <div className="d-flex flex-wrap gap-2">
//                     {["Tất cả", "Có hình ảnh", "Đã mua hàng", "5 sao", "4 sao", "3 sao", "2 sao", "1 sao"].map((f, i) => (
//                       <button key={i} className={`btn btn-sm rounded-pill ${i === 0 ? "text-white" : "btn-outline-secondary"}`} style={i === 0 ? { backgroundColor: "#ff6600", borderColor: "#ff6600" } : { borderColor: "#ccc" }}>
//                         {f}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="reviews-list">
//                   {[{
//                     name: "Hồ Ngọc Lượng",
//                     rating: 5,
//                     tags: ["Hiệu năng Siêu mạnh mẽ", "Thời lượng pin Cực khủng", "Chất lượng camera Chụp đẹp"],
//                     content: "Màn hình to, nên đa nhiệm cực mượt mà và tiện lợi.",
//                     time: "6 tiếng trước"
//                   }, {
//                     name: "Huỳnh Minh Huy",
//                     rating: 5,
//                     tags: ["Hiệu năng Siêu mạnh mẽ", "Thời lượng pin Cực khủng", "Chất lượng camera Chụp đẹp"],
//                     content: "Máy gọn, hiệu năng khủng, pin ổn, chụp ảnh đẹp.",
//                     time: "1 ngày trước"
//                   }, {
//                     name: "Phan Bao",
//                     rating: 5,
//                     verified: true,
//                     tags: ["Hiệu năng Siêu mạnh mẽ", "Thời lượng pin Cực khủng", "Chất lượng camera Chuyên nghiệp"],
//                     content: "Lần đầu trải nghiệm, máy quá mạnh và mượt, camera siêu nét. Rất đáng tiền!",
//                     time: "1 ngày trước"
//                   }].map((r, i) => (
//                     <div key={i} className="border-bottom pb-3 mb-3">
//                       <div className="d-flex align-items-start">
//                         <div className="rounded-circle d-flex justify-content-center align-items-center me-3 fw-bold text-white" style={{ width: "40px", height: "40px", backgroundColor: "#ff6600" }}>
//                           {r.name.charAt(0)}
//                         </div>
//                         <div className="flex-grow-1">
//                           <div className="d-flex align-items-center">
//                             <h6 className="mb-0 me-2">{r.name}</h6>
//                             {r.verified && <span className="small" style={{ color: "#28a745" }}><i className="bi bi-check-circle me-1"></i>Đã mua tại AppleStore</span>}
//                           </div>
//                           <div className="mb-1">
//                             {[...Array(5)].map((_, j) => (
//                               <i key={j} className={`bi bi-star-fill ${j < r.rating ? "" : "text-muted"}`} style={j < r.rating ? { color: "#ff6600" } : {}}></i>
//                             ))}
//                             <span className="ms-2 text-secondary">Tuyệt vời</span>
//                           </div>
//                           <div className="mb-2">
//                             {r.tags.map((tag, idx) => (
//                               <span key={idx} className="badge border me-2 mb-2" style={{ backgroundColor: "#fff3e0", color: "#ff6600", borderColor: "#ff6600", fontWeight: 500 }}>{tag}</span>
//                             ))}
//                           </div>
//                           <p className="mb-1">{r.content}</p>
//                           <small className="text-muted"><i className="bi bi-clock me-1"></i>Đánh giá đã đăng {r.time}</small>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* ====== SẢN PHẨM LIÊN QUAN ====== */}
//         <div className="mt-5">
//           <h4 className="fw-bold mb-3">Sản phẩm liên quan</h4>
//           <Slider {...sliderSettings}>
//             {relatedProducts.map((p, i) => (
//               <div key={i} className="p-2">
//                 <div className="card border-0 shadow-sm h-100">
//                   <img src={p.img} className="card-img-top" alt={p.name} style={{ height: "230px", objectFit: "cover" }} />
//                   <div className="card-body text-center">
//                     <h6 className="fw-semibold mb-2">{p.name}</h6>
//                     <p className="text-danger fw-bold mb-2">{p.price}</p>
//                     <button className="btn w-100 fw-bold" style={{ backgroundColor: "#ff6700", color: "#fff", borderRadius: "10px", padding: "8px 0", fontWeight: 600 }}>Mua ngay</button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/style.css";
import Slider from "react-slick";
import Modal from "react-modal";

export default function DetailProduct() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [activeTab, setActiveTab] = useState("description");
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // useEffect(() => {
  //   const fetchProduct = async () => {
  //     try {
  //       const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
  //       const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;
  //       setProduct(data || null);
  //       setMainImageIndex(0);
  //     } catch (err) {
  //       console.error("❌ API Error:", err);
  //     }
  //   };
  //   if (productId) fetchProduct();
  // }, [productId]);

  useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
      console.log("✅ DATA trả về API:", res.data);

      const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;

      console.log("✅ Sản phẩm sau khi xử lý:", data);

      setProduct(data || null);
      setMainImageIndex(0);
    } catch (err) {
      console.error("❌ API Error:", err);
    }
  };
  if (productId) fetchProduct();
}, [productId]);

  if (!product) return <div className="container py-5">Đang tải sản phẩm...</div>;

  const thumbnails = Array.isArray(product.imageUrl) ? product.imageUrl : [product.imageUrl];

  const relatedProducts = [
    { name: "iPhone 15 Pro", price: "27.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/289702/iphone-15-pro-max-black-thumbnew-600x600.jpg" },
    { name: "iPhone 14 Pro Max", price: "25.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-14-pro-max-tim-thumb-600x600.jpg" },
    { name: "iPhone 13 Pro", price: "21.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/223602/iphone-13-pro-max-xanh-thumbnew-600x600.jpg" },
    { name: "iPhone 12", price: "16.490.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/228736/iphone-12-xanh-la-thumbnew-600x600.jpg" },
    { name: "iPhone 11", price: "12.990.000₫", img: "https://cdn.tgdd.vn/Products/Images/42/201231/iphone-11-black-thumb-600x600.jpg" },
  ];

  const NextArrow = ({ onClick }) => (
    <button className="slick-arrow slick-next" onClick={onClick} style={{ right: "-25px" }}>
      <i className="bi bi-chevron-right"></i>
    </button>
  );

  const PrevArrow = ({ onClick }) => (
    <button className="slick-arrow slick-prev" onClick={onClick} style={{ left: "-25px" }}>
      <i className="bi bi-chevron-left"></i>
    </button>
  );

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  // Modal style
  const customModalStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      maxWidth: "90%",
      maxHeight: "90%",
      padding: "0",
      border: "none",
      background: "transparent",
    },
    overlay: { zIndex: 1000, backgroundColor: "rgba(0,0,0,0.8)" },
  };

  return (
    <div className="product-detail bg-light py-5">
      <div className="container bg-white p-4 rounded shadow-sm">
        <div className="row">
          {/* Hình ảnh sản phẩm */}
          <div className="col-md-6 text-center">
            <div className="img-zoom-container position-relative" style={{ overflow: "hidden", maxHeight: "450px" }}>
              <img
                src={thumbnails[mainImageIndex]}
                alt={product.name}
                className="img-fluid rounded border mb-3"
                style={{ objectFit: "contain", transition: "transform 0.3s ease", cursor: "zoom-in" }}
                onClick={() => setIsModalOpen(true)}
                onMouseOver={e => e.currentTarget.style.transform = "scale(1.5)"}
                onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
            <div className="d-flex justify-content-center gap-2 mt-2">
              {thumbnails.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className={`img-thumbnail ${mainImageIndex === idx ? "border-2" : ""}`}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    cursor: "pointer",
                    border: mainImageIndex === idx ? "2px solid #ff6700" : undefined,
                  }}
                  onClick={() => setMainImageIndex(idx)}
                />
              ))}
            </div>
          </div>

          {/* Thông tin sản phẩm */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-2">{product.name}</h2>
            <p className="text-success fw-semibold mb-1">Hàng chính hãng VN/A • Mới 100%</p>
            <div className="mb-3">
              <span className="fw-bold fs-3" style={{ color: "#ff6700" }}>
                {Number(product.price)?.toLocaleString()}₫
              </span>
              <span className="text-muted ms-2">
                {product.originalPrice && <del>{Number(product.originalPrice).toLocaleString()}₫</del>}
              </span>
              <span className="badge ms-2" style={{ backgroundColor: "#ff6700" }}>Giảm</span>
            </div>

            {/* Chọn màu */}
            <div className="mb-3">
              <p className="fw-semibold mb-2">Chọn màu:</p>
              <div className="d-flex gap-3 flex-wrap">
                {[{ color: "#C0C0C0", name: "Natural Titanium" }, { color: "#1D3557", name: "Blue Titanium" }, { color: "#000000", name: "Black Titanium" }, { color: "#FFFFFF", name: "White Titanium" }].map((c, idx) => (
                  <div key={idx} className="d-flex align-items-center border p-2 rounded" style={{ cursor: "pointer" }}>
                    <div className="rounded-circle me-2" style={{ backgroundColor: c.color, width: "20px", height: "20px", border: "1px solid #ddd" }}></div>
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dung lượng */}
            <div className="mb-4">
              <p className="fw-semibold mb-2">Dung lượng:</p>
              <div className="d-flex gap-3 flex-wrap">
                {["128GB", "256GB", "512GB", "1TB"].map((s, idx) => (
                  <button key={idx} className={`btn ${idx === 1 ? "btn-dark" : "btn-outline-dark"} btn-sm rounded-pill px-3`}>{s}</button>
                ))}
              </div>
            </div>

            {/* Nút mua */}
            <div className="mb-4">
              <button className="btn btn-lg w-100 rounded-pill fw-semibold" style={{ backgroundColor: "#ff6700", color: "white" }}>
                <i className="bi bi-cart3 me-2"></i>Mua ngay
              </button>

              <div className="d-flex justify-content-between mt-2">
                <button className="btn btn-outline-secondary flex-grow-1 me-2 rounded-pill">Thêm vào giỏ</button>
                <button className="btn btn-outline-secondary flex-grow-1 rounded-pill"><i className="bi bi-heart me-2"></i>Yêu thích</button>
              </div>
            </div>
          </div>
        </div>

        {/* TAB Mô tả */}
        <div className="mt-5">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button className={`nav-link ${activeTab === "description" ? "active" : ""}`} onClick={() => setActiveTab("description")}>Mô tả sản phẩm</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === "specs" ? "active" : ""}`} onClick={() => setActiveTab("specs")}>Thông số kỹ thuật</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${activeTab === "reviews" ? "active" : ""}`} onClick={() => setActiveTab("reviews")}>Đánh giá (12)</button>
            </li>
          </ul>

          <div className="tab-content border border-top-0 p-4">
            {activeTab === "description" && (
              <div>
                <p>{product.description || `iPhone mang đến trải nghiệm đột phá với chip mạnh mẽ, khung titan bền bỉ và camera cải tiến.`}</p>
              </div>
            )}

            {activeTab === "specs" && (
              <table className="table table-bordered">
                <tbody>
                  <tr><td>Chip:</td><td>{product.specifications?.Chip || "A17 Pro"}</td></tr>
                  <tr><td>Màn hình:</td><td>{product.specifications?.Screen || '6.7" Super Retina XDR'}</td></tr>
                  <tr><td>Camera:</td><td>{product.specifications?.Camera || "48MP + 12MP + 12MP"}</td></tr>
                  <tr><td>Pin:</td><td>{product.specifications?.Battery || "29 giờ xem video"}</td></tr>
                  <tr><td>SIM:</td><td>{product.specifications?.SIM || "Dual eSIM (Không khe SIM vật lý)"}</td></tr>
                  <tr><td>Bảo hành:</td><td>{product.specifications?.Warranty || "12 tháng chính hãng Apple VN/A"}</td></tr>
                </tbody>
              </table>
            )}

            {activeTab === "reviews" && (
              <div className="review-section">
                <p>Đánh giá sản phẩm sẽ nằm ở đây...</p>
              </div>
            )}
          </div>
        </div>

        {/* Sản phẩm liên quan */}
        <div className="mt-5">
          <h4 className="fw-bold mb-3">Sản phẩm liên quan</h4>
          <Slider {...sliderSettings}>
            {relatedProducts.map((p, i) => (
              <div key={i} className="p-2">
                <div className="card border-0 shadow-sm h-100">
                  <img src={p.img} className="card-img-top" alt={p.name} style={{ height: "230px", objectFit: "cover" }} />
                  <div className="card-body text-center">
                    <h6 className="fw-semibold mb-2">{p.name}</h6>
                    <p className="text-danger fw-bold mb-2">{p.price}</p>
                    <button className="btn w-100 fw-bold" style={{ backgroundColor: "#ff6700", color: "#fff", borderRadius: "10px", padding: "8px 0", fontWeight: 600 }}>Mua ngay</button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Modal hiển thị ảnh phóng to */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        style={customModalStyles}
        ariaHideApp={false}
      >
        <img
          src={thumbnails[mainImageIndex]}
          alt={product.name}
          className="img-fluid"
          style={{ maxHeight: "90vh", objectFit: "contain" }}
          onClick={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
