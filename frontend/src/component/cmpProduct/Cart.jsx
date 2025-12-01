import React, { useState, useEffect } from "react";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";

import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";

import "../../assets/css/style.css";
import "../../assets/css/custom.css";

// CSS GIỎ HÀNG RIÊNG
import "../../assets/css/cart.css";

export default function MainProduct() {
  const [products, setProducts] = useState([]);

  // ====== FORMAT TIỀN VND ======
  const formatVND = (value) => {
    const num =
      typeof value === "string"
        ? parseInt(value.replace(/[^0-9]/g, ""), 10)
        : Number(value || 0);

    if (!num || isNaN(num)) return "0₫";
    return num.toLocaleString("vi-VN") + "₫";
  };

  // ====== HÀM CẬP NHẬT STATE + LOCALSTORAGE + HEADER ======
  const updateCart = (updater) => {
    setProducts((prev) => {
      const next =
        typeof updater === "function" ? updater(prev) : updater || [];

      // luôn đảm bảo qty >= 1
      const normalized = next.map((item) => ({
        ...item,
        qty: item.qty && item.qty > 0 ? item.qty : 1,
      }));

      try {
        localStorage.setItem("cart", JSON.stringify(normalized));
        console.log("[Cart] products changed, saved to localStorage:", normalized);
      } catch (e) {
        console.error("[Cart] Lỗi khi lưu localStorage:", e);
      }

      // cho Header cập nhật badge
      window.dispatchEvent(new Event("cartUpdated"));

      return normalized;
    });
  };

  // ====== LOAD GIỎ HÀNG TỪ LOCALSTORAGE KHI MOUNT ======
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      console.log("[Cart] savedCart raw từ localStorage:", savedCart);

      if (!savedCart) {
        setProducts([]);
        return;
      }

      const parsed = JSON.parse(savedCart);
      if (!Array.isArray(parsed)) {
        console.warn("[Cart] parsed cart không phải array:", parsed);
        setProducts([]);
        return;
      }

      const normalized = parsed.map((item) => ({
        ...item,
        qty: item.qty && item.qty > 0 ? item.qty : 1,
      }));

      console.log("[Cart] parsed cart:", normalized);
      setProducts(normalized);
    } catch (err) {
      console.error("[Cart] Lỗi parse localStorage cart:", err);
      setProducts([]);
    }
  }, []);

  // ====== TĂNG / GIẢM SỐ LƯỢNG ======
  const changeQty = (id, delta) => {
    updateCart((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) }
          : p
      )
    );
  };

  // ====== XOÁ SẢN PHẨM ======
  const removeItem = (id) => {
    updateCart((prev) => prev.filter((p) => p.id !== id));
  };

  // ====== TÍNH TỔNG ======
  const totalAmount = products.reduce(
    (sum, p) => sum + (p.price || 0) * (p.qty || 1),
    0
  );

  const totalDiscount = products.reduce((sum, p) => {
    const origin = p.originalPrice || p.price || 0;
    const discount = origin - (p.price || 0);
    return sum + Math.max(0, discount) * (p.qty || 1);
  }, 0);

  // ví dụ phí vận chuyển 40.000đ
  const deliveryCharge = 40000;
  const finalTotal = totalAmount + deliveryCharge;

  console.log("[Cart] Tổng tiền:", {
    totalAmount,
    totalDiscount,
    deliveryCharge,
    finalTotal,
  });

  return (
    <main className="cart-page">
      <div className="product-cart">
        <section className="mt-5 mb-5">
          <div className="container">
            <div className="row">
              {/* Danh sách sản phẩm trong giỏ */}
              <div className="col-lg-8 mb-5">
                <div className="card">
                  <div className="card-header bg-white px-4">
                    <h1>Giỏ hàng({products.length})</h1>
                  </div>
                  <div className="card-body p-0 cart-list">
                    {products.map((product) => (
                      <div
                        className="cart-item border-bottom py-3"
                        key={product.id}
                      >
                        <div className="d-flex align-items-start">
                          <div className="cart-img">
                            <img
                              src={product.img}
                              alt={product.name}
                              className="img-fluid"
                              style={{
                                maxWidth: "100px",
                                borderRadius: "8px",
                              }}
                            />
                          </div>
                          <div className="px-2 flex-grow-1">
                            <p className="p-title mb-1">{product.name}</p>

                            {/* Thông tin phiên bản: màu + dung lượng */}
                            <p className="text-muted mb-1">
                              Màu:{" "}
                              <strong>
                                {product.color || "Không chọn"}
                              </strong>{" "}
                              | Dung lượng:{" "}
                              <strong>
                                {product.storage || "Không chọn"}
                              </strong>
                            </p>

                            <div className="d-flex align-items-center mt-2">
                              <span className="p-price me-2">
                                {formatVND(product.price)}
                              </span>
                              {product.originalPrice &&
                                product.originalPrice > product.price && (
                                  <>
                                    <span className="text-muted p-discount me-2">
                                      <s>{formatVND(product.originalPrice)}</s>
                                    </span>
                                    <span className="text-success p-off">
                                      {Math.round(
                                        ((product.originalPrice -
                                          product.price) /
                                          product.originalPrice) *
                                          100
                                      )}
                                      % giảm
                                    </span>
                                  </>
                                )}
                            </div>

                            <div className="d-flex align-items-center mt-3">
                              <div className="qty-container d-flex align-items-center">
                                <button
                                  className="qty-btn-minus btn btn-outline-secondary btn-sm"
                                  type="button"
                                  onClick={() =>
                                    changeQty(product.id, -1)
                                  }
                                >
                                  <i className="bi bi-dash"></i>
                                </button>
                                <input
                                  type="number"
                                  name="qty"
                                  value={product.qty}
                                  className="input-qty form-control form-control-sm mx-2"
                                  style={{ width: "60px" }}
                                  readOnly
                                />
                                <button
                                  className="qty-btn-plus btn btn-outline-secondary btn-sm"
                                  type="button"
                                  onClick={() =>
                                    changeQty(product.id, 1)
                                  }
                                >
                                  <i className="bi bi-plus"></i>
                                </button>
                              </div>
                              <div className="mx-3 remove-item">
                                <a
                                  href="#"
                                  className="text-muted"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    removeItem(product.id);
                                  }}
                                >
                                  <i className="bi bi-trash"></i> Xoá
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {products.length === 0 && (
                      <p className="p-3 text-center">
                        Giỏ hàng của bạn đang trống.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Thông tin thanh toán */}
              <div className="col-lg-4">
                <div className="card bg-white">
                  <div className="card-header bg-white px-4">
                    <h2>Chi tiết thanh toán</h2>
                  </div>
                  <div className="card-body p-0">
                    <div className="px-4 py-3">
                      <div className="d-flex justify-content-between">
                        <span className="p-summary-title">
                          Tạm tính ({products.length} sản phẩm)
                        </span>
                        <span className="p-summary-price">
                          {formatVND(totalAmount)}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mt-2">
                        <span className="p-summary-title">
                          Giảm giá
                        </span>
                        <span className="p-summary-price text-danger">
                          -{formatVND(totalDiscount)}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mt-2">
                        <span className="p-summary-title">
                          Phí vận chuyển
                        </span>
                        <span className="p-summary-price">
                          {formatVND(deliveryCharge)}
                        </span>
                      </div>
                      <div className="d-flex justify-content-between mt-3 border-top pt-2">
                        <span className="p-summary-total-title">
                          Tổng cộng
                        </span>
                        <span className="p-summary-total-price">
                          {formatVND(finalTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mã giảm giá */}
                <div className="mt-3 promo-code-section">
                  <form
                    className="card p-2"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Nhập mã giảm giá"
                      />
                      <button
                        type="submit"
                        className="btn btn-secondary"
                      >
                        Áp dụng
                      </button>
                    </div>
                  </form>
                </div>

                <div className="checkout-btn mt-4">
                  <button className="btn btn-primary btn-lg w-100">
                    Tiếp tục thanh toán
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
