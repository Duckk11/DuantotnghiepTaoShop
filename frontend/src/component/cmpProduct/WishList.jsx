import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/custom.css";

export default function MainProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 📌 Lấy wishlist từ API
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get("http://localhost:5000/api/wishlists");
        console.log("[Wishlist] API result:", res.data);

        const data = res.data?.data;
        const wishlistArray = Array.isArray(data) ? data : data ? [data] : [];
        if (wishlistArray.length === 0) {
          setProducts([]);
          return;
        }

        // tạm lấy wishlist đầu tiên
        const userWishlist = wishlistArray[0];
        const apiProducts = userWishlist?.products || [];

        // Map sang format dùng cho UI
        const mapped = apiProducts.map((p) => {
          const price = p.flashSalePrice || p.price || 0;
          const originalPrice = p.price || price;
          const img =
            (Array.isArray(p.imageUrl) && p.imageUrl[0]) ||
            p.thumbnail ||
            (Array.isArray(p.images) && p.images[0]) ||
            "https://via.placeholder.com/150";

          return {
            id: p._id,
            name: p.name,
            price,
            originalPrice,
            status: p.stock > 0 ? "Còn hàng" : "Hết hàng",
            img,
          };
        });

        setProducts(mapped);
      } catch (err) {
        console.error("[Wishlist] Lỗi gọi API:", err);
        setError("Không thể tải danh sách yêu thích. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  // 🗑 Xóa item (chỉ UI, nếu có API xóa thì thêm axios.delete ở đây)
  const handleRemove = (id) => {
    console.log("[Wishlist] Remove item id:", id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // 🛒 Thêm vào giỏ hàng (localStorage + cập nhật header)
  const handleAddToCart = (product) => {
    if (product.status !== "Còn hàng") return;

    try {
      const originalPrice = product.originalPrice || product.price;
      const discount =
        originalPrice > product.price
          ? Math.round(
              ((originalPrice - product.price) / originalPrice) * 100
            )
          : 0;

      const cartItem = {
        id: product.id, // đơn giản: dùng id sản phẩm
        productId: product.id,
        name: product.name,
        color: null,
        storage: null,
        price: product.price,
        originalPrice,
        discount,
        img: product.img,
        qty: 1,
      };

      console.log("[Wishlist] addToCart cartItem:", cartItem);

      let cart = [];
      try {
        const saved = localStorage.getItem("cart");
        cart = saved ? JSON.parse(saved) : [];
      } catch (e) {
        console.error("[Wishlist] Lỗi parse cart localStorage:", e);
        cart = [];
      }

      // nếu đã có cùng productId (không phân màu/dung lượng)
      const index = cart.findIndex(
        (item) => item.productId === cartItem.productId
      );

      if (index !== -1) {
        cart[index].qty += 1;
      } else {
        cart.push(cartItem);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      console.log("[Wishlist] Cart sau khi lưu:", cart);

      // Báo cho Header cập nhật badge
      window.dispatchEvent(new Event("cartUpdated"));

      alert("Đã thêm vào giỏ hàng!");
    } catch (e) {
      console.error("[Wishlist] Lỗi handleAddToCart:", e);
    }
  };

  return (
    <main className="bg-light pading-top-wistlist">
      <div className="container">
        <h5 className="fw-bold mb-4">
          <i className="bi bi-heart-fill text-danger me-2"></i>
          Danh sách yêu thích
        </h5>

        {/* Loading */}
        {loading && (
          <div className="text-center py-5 text-muted">
            <div className="spinner-border text-danger mb-3" role="status">
              <span className="visually-hidden">Đang tải...</span>
            </div>
            <p>Đang tải danh sách sản phẩm yêu thích...</p>
          </div>
        )}

        {/* Lỗi */}
        {error && !loading && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {/* Rỗng */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-emoji-frown fs-1"></i>
            <p className="mt-3">Chưa có sản phẩm nào trong danh sách.</p>
          </div>
        )}

        {/* Có sản phẩm */}
        {!loading && !error && products.length > 0 && (
          <div className="list-group">
            {products.map((p) => (
              <div
                key={p.id}
                className="list-group-item d-flex align-items-center justify-content-between shadow-sm mb-3 rounded-3 border-0 bg-white product-list-item"
              >
                {/* Hình + thông tin */}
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

                  <div>
                    <h6 className="fw-semibold mb-1 text-truncate">
                      {p.name}
                    </h6>
                    <div className="d-flex align-items-center mb-1">
                      <span className="fw-bold text-danger">
                        {p.price.toLocaleString("vi-VN")}đ
                      </span>
                      {p.originalPrice && p.originalPrice !== p.price && (
                        <small className="text-muted text-decoration-line-through ms-2">
                          {p.originalPrice.toLocaleString("vi-VN")}đ
                        </small>
                      )}
                    </div>

                    {/* 💚 Trạng thái Còn hàng / Hết hàng (pill vừa chữ) */}
                    <span
                      className={`wishlist-status ${
                        p.status === "Còn hàng"
                          ? "wishlist-status-in"
                          : "wishlist-status-out"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                </div>

                {/* Nút hành động */}
                <div
                  className="d-flex align-items-center"
                  style={{ gap: "16px" }}
                >
                  <button
                    className="btn btn-sm rounded-pill"
                    style={{
                      padding: "6px 20px",
                      color: "#d70018",
                      border: "1px solid #d70018",
                      background: "transparent",
                    }}
                    onClick={() => handleRemove(p.id)}
                  >
                    <i className="bi bi-trash me-1"></i>Xóa
                  </button>

                  <button
                    className="btn btn-sm rounded-pill"
                    style={{
                      padding: "6px 40px",
                      color: "#fff",
                      backgroundColor: "#d70018",
                      border: "1px solid #d70018",
                      whiteSpace: "nowrap",
                    }}
                    disabled={p.status !== "Còn hàng"}
                    onClick={() => handleAddToCart(p)}
                  >
                    <i className="bi bi-cart-fill me-1"></i>Thêm giỏ hàng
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
