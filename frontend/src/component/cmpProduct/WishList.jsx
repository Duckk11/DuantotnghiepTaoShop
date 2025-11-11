

import React, { useState } from "react";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/custom.css";

export default function MainProduct() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Mi Phone 15",
      price: 1000,
      originalPrice: 1200,
      discount: 20,
      img: "https://tse4.mm.bing.net/th/id/OIP.BJGEMVnZiCoVeQA1Cmrk_QHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 2,
      name: "Mi Laptop Pro",
      price: 1500,
      originalPrice: 1800,
      discount: 17,
      img: "https://tse1.mm.bing.net/th/id/OIP.oo6YgHSKguh7g-QbPhra0gHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 3,
      name: "Mi Smartwatch",
      price: 200,
      originalPrice: 250,
      discount: 20,
      img: "https://tse2.mm.bing.net/th/id/OIP.DDGortzzBblRvwMEoE3GUwHaHa?w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ]);

  const handleRemove = (id) => setProducts(products.filter((p) => p.id !== id));

  return (
    <main className="bg-light py-4">
      <div className="container">
        <h5 className="fw-bold mb-4">
          <i className="bi bi-heart-fill text-danger me-2"></i>Danh sách yêu thích
        </h5>

        {products.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-emoji-frown fs-1"></i>
            <p className="mt-3">Chưa có sản phẩm nào trong danh sách.</p>
          </div>
        ) : (
          <div className="list-group">
            {products.map((p) => (
              <div
                key={p.id}
                className="list-group-item d-flex align-items-center justify-content-between shadow-sm mb-2 rounded-3 border-0 bg-white product-list-item"
              >
                {/* Hình ảnh */}
                <div className="d-flex align-items-center flex-grow-1">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="rounded-3 me-3"
                    style={{
                      width: "90px",
                      height: "90px",
                      objectFit: "contain",
                    }}
                  />
                  {/* Thông tin */}
                  <div>
                    <h6 className="fw-semibold mb-1 text-truncate">{p.name}</h6>
                    <div className="d-flex align-items-center mb-1">
                      <span className="fw-bold text-danger">
                        {p.price.toLocaleString("vi-VN")}₫
                      </span>
                      <small className="text-muted text-decoration-line-through ms-2">
                        {p.originalPrice.toLocaleString("vi-VN")}₫
                      </small>
                    </div>
                    <span
                      className={`badge ${p.status === "Còn hàng" ? "bg-success" : "bg-secondary"
                        }`}
                    >
                      {p.status}
                    </span>
                  </div>
                </div>

                {/* Nút hành động */}
                <div className="text-end ms-3">
                  <button
                    className="btn btn-sm rounded-pill px-3 me-2"
                    style={{ color: "#f6891a", border: "1px solid #f6891a", background: "transparent" }}
                    onClick={() => handleRemove(p.id)}
                  >
                    <i className="bi bi-trash me-1"></i>Xóa
                  </button>
                  <button
                    className="btn btn-sm rounded-pill px-3"
                    style={{
                      color: "#fff",
                      backgroundColor: "#f6891a",
                      border: "1px solid #f6891a",
                    }}
                    disabled={p.status !== "Còn hàng"}
                  >
                    <i className="bi bi-cart-fill me-1"></i>Thêm
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
