import React, { useEffect, useState } from "react";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/custom.css";

export default function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE = "http://localhost:5000";

const normalizeImageUrl = (img) => {
  if (!img) return "/placeholder.jpg";
  if (img.startsWith("http")) return img;
  return `${API_BASE}/${img.replace(/^\/+/, "")}`;
};



const getProductImage = (p) => {
  const firstVariant =
    Array.isArray(p.variants) && p.variants.length > 0
      ? p.variants[0]
      : null;

  const img =
    p.images?.[0] ||
    firstVariant?.images?.[0] ||
    p.image ||
    p.thumbnail;

  return normalizeImageUrl(img);
};

const parsePriceToNumber = (price) => {
  if (!price && price !== 0) return 0;
  if (typeof price === "number") return price;
  return parseInt(price.toString().replace(/[đ₫.,\s]/g, ""), 10) || 0;
};

const formatVND = (value) => {
  const num = parsePriceToNumber(value);
  if (!num || num <= 0) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(num);
};

const getDisplayPrices = (p) => {
  const firstVariant =
    Array.isArray(p.variants) && p.variants.length > 0
      ? p.variants[0]
      : null;

  const rawFinal =
    firstVariant?.finalPrice ||
    firstVariant?.price ||
    p.finalPrice ||
    p.price ||
    0;

  const rawOriginal =
    firstVariant?.originalPrice || p.originalPrice || null;

  const price = parsePriceToNumber(rawFinal);
  const original = rawOriginal ? parsePriceToNumber(rawOriginal) : null;

  const hasDiscount = original && original > price;

  return { price, original, hasDiscount };
};
  

  // ===== LẤY WISHLIST TỪ localStorage =====
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      const wishlistIds = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(wishlistIds) || wishlistIds.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }

      fetch(`${API_BASE}/api/products`)
        .then((res) => res.json())
        .then((res) => {
          if (res.success && Array.isArray(res.data)) {
            const matched = res.data.filter((p) =>
              wishlistIds.includes(p._id)
            );
            setProducts(matched);
          }
        })
        .finally(() => setLoading(false));
    } catch (e) {
      console.error("Load wishlist error:", e);
      setProducts([]);
      setLoading(false);
    }
  }, []);

  // ===== XOÁ KHỎI WISHLIST =====
const handleRemove = (id) => {
  try {
    const saved = localStorage.getItem("wishlist");
    const list = saved ? JSON.parse(saved) : [];
    const updated = list.filter((x) => x !== id);

    localStorage.setItem("wishlist", JSON.stringify(updated));
    setProducts((prev) => prev.filter((p) => p._id !== id));

    // 🔔 BONUS: báo cho Header cập nhật số tim
    window.dispatchEvent(new Event("wishlistUpdated"));
  } catch (e) {
    console.error("Remove wishlist error:", e);
  }
};


  // ===== THÊM VÀO GIỎ HÀNG =====
  const handleAddToCart = (p) => {
    try {
      const img = p.images?.[0]
        ? `${API_BASE}/${p.images[0]}`
        : "/placeholder.jpg";

      const price = p.price || 0;
      const originalPrice = p.originalPrice || price;

      const cartItem = {
        id: `${p._id}-no-option`,
        productId: p._id,
        name: p.name,
        color: null,
        storage: null,
        price,
        originalPrice,
        img,
        qty: 1,
      };

      let cart = [];
      try {
        const saved = localStorage.getItem("cart");
        cart = saved ? JSON.parse(saved) : [];
      } catch {
        cart = [];
      }

      const index = cart.findIndex(
        (item) => item.productId === cartItem.productId
      );

      if (index !== -1) {
        cart[index].qty += 1;
      } else {
        cart.push(cartItem);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cartUpdated"));

      alert("Đã thêm vào giỏ hàng!");
    } catch (e) {
      console.error("Add to cart error:", e);
    }
  };

  // ===== RENDER =====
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
            <div className="spinner-border text-danger mb-3"></div>
            <p>Đang tải danh sách sản phẩm yêu thích...</p>
          </div>
        )}

        {/* Rỗng */}
        {!loading && products.length === 0 && (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-emoji-frown fs-1"></i>
            <p className="mt-3">Chưa có sản phẩm nào trong danh sách.</p>
          </div>
        )}

        {/* Có sản phẩm */}
        {!loading && products.length > 0 && (
          <div className="list-group">
            {products.map((p) => (
              <div
                key={p._id}
                className="list-group-item d-flex align-items-center justify-content-between shadow-sm mb-3 rounded-3 border-0 bg-white"
              >
                {/* IMAGE + INFO */}
                <div className="d-flex align-items-center flex-grow-1">
                  <img
  src={getProductImage(p)}
  alt={p.name}
  className="wishlist-img me-3"
  onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
/>


                  <div>
                    <h6 className="fw-semibold mb-1">{p.name}</h6>

                    {(() => {
  const { price, original, hasDiscount } = getDisplayPrices(p);

  return (
    <div className="mb-1">
      <span className="fw-bold text-danger">
        {formatVND(price)}
      </span>

      {hasDiscount && (
        <span className="text-muted text-decoration-line-through ms-2">
          {formatVND(original)}
        </span>
      )}
    </div>
  );
})()}


                    <span
  className={`wishlist-status ${
    p.stock && p.stock > 0
      ? "wishlist-status-in"
      : "wishlist-status-out"
  }`}
>
  {p.stock && p.stock > 0 ? "Còn hàng" : "Hết hàng"}
</span>

                  </div>
                </div>

                {/* ACTIONS */}
                <div className="d-flex align-items-center" style={{ gap: "12px" }}>
                  <button
                    className="btn btn-sm rounded-pill border-danger text-danger"
                    onClick={() => handleRemove(p._id)}
                  >
                    <i className="bi bi-trash me-1"></i>
                    Xóa
                  </button>

                  <button
                    className="wishlist-add-cart"
                    disabled={p.stock <= 0}
                    onClick={() => handleAddToCart(p)}
                  >
                    <i className="bi bi-cart-fill"></i>
                    Thêm giỏ hàng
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
