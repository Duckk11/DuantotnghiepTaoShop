// import React from "react";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/plugin/nice-select/nice-select.css";
// import "../../assets/plugin/nouislider/nouislider.min.css";
// import "../../assets/css/slick.min.css";
// import "../../assets/plugin/slick/slick.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css"; // Đảm bảo custom.css có CSS dưới đây

// export default function MainProduct() {
//   const products = [
//     {
//       id: 1,
//       name: "Mi Phone 15",
//       price: 1000,
//       originalPrice: 1200,
//       discount: 20,
//       img: "https://tse4.mm.bing.net/th/id/OIP.BJGEMVnZiCoVeQA1Cmrk_QHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
//     },
//     {
//       id: 2,
//       name: "Mi Laptop Pro",
//       price: 1500,
//       originalPrice: 1800,
//       discount: 17,
//       img: "https://tse1.mm.bing.net/th/id/OIP.oo6YgHSKguh7g-QbPhra0gHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
//     },
//     {
//       id: 3,
//       name: "Mi Smartwatch",
//       price: 200,
//       originalPrice: 250,
//       discount: 20,
//       img: "https://tse2.mm.bing.net/th/id/OIP.DDGortzzBblRvwMEoE3GUwHaHa?w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
//     },
//   ];

//   return (
//     <main>
//       <div className="product-cart">
//         <div className="mt-4">
//           <div className="container">
//             <div className="row">
//               <div className="col-12">
//                 <nav aria-label="breadcrumb">
//                   <ol className="breadcrumb mb-0">
//                     <li className="breadcrumb-item"><a href="#!">Home</a></li>
//                     <li className="breadcrumb-item"><a href="#!">Shop</a></li>
//                     <li className="breadcrumb-item active" aria-current="page">My Cart</li>
//                   </ol>
//                 </nav>
//               </div>
//             </div>
//           </div>
//         </div>

//         <section className="mt-5 mb-5">
//           <div className="container">
//             <div className="row">
//               {/* Cart items */}
//               <div className="col-lg-8 mb-5">
//                 <div className="card">
//                   <div className="card-header bg-white px-4">
//                     <h1>My Cart ({products.length})</h1>
//                   </div>
//                   <div className="card-body p-0">
//                     {products.map((product) => (
//                       <div className="cart-item border-bottom py-3" key={product.id}>
//                         <div className="d-flex align-items-start">
//                           {/* Hình ảnh sản phẩm */}
//                           <div className="cart-img">
//                             <img
//                               src={product.img}
//                               alt={product.name}
//                               className="img-fluid"
//                               style={{ maxWidth: "100px", borderRadius: "8px" }}
//                             />
//                           </div>

//                           {/* Thông tin sản phẩm */}
//                           <div className="px-2 flex-grow-1">
//                             <p className="p-title mb-1">{product.name}</p>
//                             <div className="d-flex align-items-center mt-2">
//                               <span className="p-price me-2">${product.price}</span>
//                               <span className="text-muted p-discount me-2">
//                                 <s>${product.originalPrice}</s>
//                               </span>
//                               <span className="text-success p-off">{product.discount}% off</span>
//                             </div>
//                             <div className="p-size mt-2">
//                               <span>Size: M</span> | <span>Color: Red</span>
//                             </div>
//                             <div className="d-flex align-items-center mt-3">
//                               <div className="qty-container d-flex align-items-center">
//                                 <button className="qty-btn-minus btn btn-outline-secondary btn-sm" type="button">
//                                   <i className="bi bi-dash"></i>
//                                 </button>
//                                 <input
//                                   type="number"
//                                   name="qty"
//                                   defaultValue={1}
//                                   className="input-qty form-control form-control-sm mx-2"
//                                   style={{ width: "60px" }}
//                                 />
//                                 <button className="qty-btn-plus btn btn-outline-secondary btn-sm" type="button">
//                                   <i className="bi bi-plus"></i>
//                                 </button>
//                               </div>
//                               <div className="mx-3 remove-item">
//                                 <a href="#" className="text-muted">
//                                   <i className="bi bi-trash"></i>
//                                 </a>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Payment Details */}
//               <div className="col-lg-4">
//                 <div className="card bg-white">
//                   <div className="card-header bg-white px-4">
//                     <h2>Payment Details</h2>
//                   </div>
//                   <div className="card-body p-0">
//                     <div className="px-4 py-3">
//                       <div className="d-flex justify-content-between">
//                         <span className="p-summary-title">Price ({products.length} items)</span>
//                         <span className="p-summary-price">$1750</span>
//                       </div>
//                       <div className="d-flex justify-content-between mt-2">
//                         <span className="p-summary-title">Discount</span>
//                         <span className="p-summary-price text-danger">-$150</span>
//                       </div>
//                       <div className="d-flex justify-content-between mt-2">
//                         <span className="p-summary-title">Delivery Charges</span>
//                         <span className="p-summary-price">$40</span>
//                       </div>
//                       <div className="d-flex justify-content-between mt-3 border-top pt-2">
//                         <span className="p-summary-total-title">Total Amount</span>
//                         <span className="p-summary-total-price">$1640</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-3 promo-code-section">
//                   <form className="card p-2">
//                     <div className="input-group">
//                       <input type="text" className="form-control" placeholder="Promo code" />
//                       <button type="submit" className="btn btn-secondary">Redeem</button>
//                     </div>
//                   </form>
//                 </div>

//                 <div className="checkout-btn mt-4">
//                   <a href="checkout.html" className="btn btn-primary btn-lg w-100">Continue to checkout</a>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }


import React, { useState, useEffect } from "react";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";
import "../../assets/css/custom.css";

export default function MainProduct() {
  const defaultProducts = [
    {
      id: 1,
      name: "Mi Phone 15",
      price: 1000,
      originalPrice: 1200,
      discount: 20,
      img: "https://tse4.mm.bing.net/th/id/OIP.BJGEMVnZiCoVeQA1Cmrk_QHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
      qty: 1,
    },
    {
      id: 2,
      name: "Mi Laptop Pro",
      price: 1500,
      originalPrice: 1800,
      discount: 17,
      img: "https://tse1.mm.bing.net/th/id/OIP.oo6YgHSKguh7g-QbPhra0gHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
      qty: 1,
    },
    {
      id: 3,
      name: "Mi Smartwatch",
      price: 200,
      originalPrice: 250,
      discount: 20,
      img: "https://tse2.mm.bing.net/th/id/OIP.DDGortzzBblRvwMEoE3GUwHaHa?w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
      qty: 1,
    },
  ];

  const [products, setProducts] = useState([]);

  // Load giỏ hàng từ localStorage khi mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setProducts(JSON.parse(savedCart));
    } else {
      setProducts(defaultProducts);
    }
  }, []);

  // Cập nhật localStorage khi products thay đổi
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(products));
  }, [products]);

  // Tăng / giảm số lượng
  const changeQty = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p
      )
    );
  };

  // Xóa sản phẩm
  const removeItem = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Tính tổng tiền
  const totalAmount = products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const totalDiscount = products.reduce((sum, p) => sum + (p.originalPrice - p.price) * p.qty, 0);
  const deliveryCharge = 40;
  const finalTotal = totalAmount + deliveryCharge;

  return (
    <main>
      <div className="product-cart">
        <section className="mt-5 mb-5">
          <div className="container">
            <div className="row">
              {/* Cart items */}
              <div className="col-lg-8 mb-5">
                <div className="card">
                  <div className="card-header bg-white px-4">
                    <h1>My Cart ({products.length})</h1>
                  </div>
                  <div className="card-body p-0">
                    {products.map((product) => (
                      <div className="cart-item border-bottom py-3" key={product.id}>
                        <div className="d-flex align-items-start">
                          <div className="cart-img">
                            <img
                              src={product.img}
                              alt={product.name}
                              className="img-fluid"
                              style={{ maxWidth: "100px", borderRadius: "8px" }}
                            />
                          </div>
                          <div className="px-2 flex-grow-1">
                            <p className="p-title mb-1">{product.name}</p>
                            <div className="d-flex align-items-center mt-2">
                              <span className="p-price me-2">${product.price}</span>
                              <span className="text-muted p-discount me-2">
                                <s>${product.originalPrice}</s>
                              </span>
                              <span className="text-success p-off">{product.discount}% off</span>
                            </div>
                            <div className="p-size mt-2">
                              <span>Size: M</span> | <span>Color: Red</span>
                            </div>
                            <div className="d-flex align-items-center mt-3">
                              <div className="qty-container d-flex align-items-center">
                                <button
                                  className="qty-btn-minus btn btn-outline-secondary btn-sm"
                                  type="button"
                                  onClick={() => changeQty(product.id, -1)}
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
                                  onClick={() => changeQty(product.id, 1)}
                                >
                                  <i className="bi bi-plus"></i>
                                </button>
                              </div>
                              <div className="mx-3 remove-item">
                                <a href="#" className="text-muted" onClick={(e) => { e.preventDefault(); removeItem(product.id); }}>
                                  <i className="bi bi-trash"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    {products.length === 0 && <p className="p-3 text-center">Giỏ hàng trống.</p>}
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="col-lg-4">
                <div className="card bg-white">
                  <div className="card-header bg-white px-4">
                    <h2>Payment Details</h2>
                  </div>
                  <div className="card-body p-0">
                    <div className="px-4 py-3">
                      <div className="d-flex justify-content-between">
                        <span className="p-summary-title">Price ({products.length} items)</span>
                        <span className="p-summary-price">${totalAmount}</span>
                      </div>
                      <div className="d-flex justify-content-between mt-2">
                        <span className="p-summary-title">Discount</span>
                        <span className="p-summary-price text-danger">-${totalDiscount}</span>
                      </div>
                      <div className="d-flex justify-content-between mt-2">
                        <span className="p-summary-title">Delivery Charges</span>
                        <span className="p-summary-price">${deliveryCharge}</span>
                      </div>
                      <div className="d-flex justify-content-between mt-3 border-top pt-2">
                        <span className="p-summary-total-title">Total Amount</span>
                        <span className="p-summary-total-price">${finalTotal}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 promo-code-section">
                  <form className="card p-2">
                    <div className="input-group">
                      <input type="text" className="form-control" placeholder="Promo code" />
                      <button type="submit" className="btn btn-secondary">Redeem</button>
                    </div>
                  </form>
                </div>

                <div className="checkout-btn mt-4">
                  <a href="checkout.html" className="btn btn-primary btn-lg w-100">Continue to checkout</a>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
