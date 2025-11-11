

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
      console.log("✅ API Response Data:", res.data);

      const data = Array.isArray(res.data.data) ? res.data.data[0] : res.data.data;
      console.log("✅ Product Data After Parsing:", data);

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
                {/* {Number(product.price)?.toLocaleString()}₫ */}
                {product.price}₫
              </span>
              <span className="text-muted ms-2">
                {product.originalPrice && <del>   {product.price}₫</del>}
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
