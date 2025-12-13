// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css";
// import "../../assets/css/cart.css";

// export default function MainProduct() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [userInfo, setUserInfo] = useState(null); // Thông tin user từ token
//   const [paymentMethod, setPaymentMethod] = useState("cod");

//   const formatVND = (value) => {
//     const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
//     return num.toLocaleString("vi-VN") + "đ";
//   };

//   // Lấy token từ localStorage (hỗ trợ nhiều kiểu lưu)
//   const getToken = () => {
//     for (let i = 0; i < localStorage.length; i++) {
//       const key = localStorage.key(i);
//       const val = localStorage.getItem(key);
//       if (!val) continue;
//       if (val.startsWith("eyJ") && val.includes(".")) return val;
//       try {
//         const parsed = JSON.parse(val);
//         if (parsed.token?.startsWith("eyJ")) return parsed.token;
//         if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
//       // eslint-disable-next-line no-empty
//       } catch (e) {}
//     }
//     return null;
//   };

//   // Giải mã JWT để lấy thông tin user (không cần gọi API)
//   const decodeToken = (token) => {
//     try {
//       const payload = token.split(".")[1];
//       const decoded = JSON.parse(atob(payload));
//       return decoded;
//     } catch (e) {
//       return null;
//     }
//   };

//   // Load giỏ hàng + thông tin user
//   useEffect(() => {
//     // Load giỏ hàng
//     try {
//       const saved = localStorage.getItem("cart");
//       if (saved) {
//         const parsed = JSON.parse(saved);
//         setProducts(Array.isArray(parsed) ? parsed.map(p => ({ ...p, qty: p.qty || 1 })) : []);
//       }
//     } catch (e) {
//       console.error("Lỗi load giỏ hàng:", e);
//     }

//     // Lấy thông tin user từ token
//     const token = getToken();
//     if (token) {
//       const userData = decodeToken(token);
//       if (userData) {
//         setUserInfo({
//           fullName: userData.hoTen || userData.name || userData.username || "Khách hàng",
//           phone: userData.soDienThoai || userData.phone || "Chưa cập nhật",
//           address: userData.diaChi || userData.address || "Chưa có địa chỉ mặc định",
//         });
//       }
//     }
//   }, []);

//   const updateCart = (updater) => {
//     setProducts((prev) => {
//       const next = typeof updater === "function" ? updater(prev) : updater || [];
//       const normalized = next.map(item => ({ ...item, qty: Math.max(1, item.qty || 1) }));
//       localStorage.setItem("cart", JSON.stringify(normalized));
//       window.dispatchEvent(new Event("cartUpdated"));
//       return normalized;
//     });
//   };

//   const changeQty = (id, delta) =>
//     updateCart(prev =>
//       prev.map(p => (p.id === id ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) } : p))
//     );

//   const removeItem = (id) => updateCart(prev => prev.filter(p => p.id !== id));

//   const totalAmount = products.reduce((sum, p) => sum + (p.price || 0) * (p.qty || 1), 0);
//   const totalDiscount = products.reduce((sum, p) => {
//     const origin = p.originalPrice || p.price || 0;
//     return sum + Math.max(0, (origin - (p.price || 0)) * (p.qty || 1));
//   }, 0);
//   const deliveryCharge = 40000;
//   const finalTotal = totalAmount + deliveryCharge;

//   const handleCheckout = async () => {
//     if (products.length === 0) {
//       alert("Giỏ hàng trống!");
//       return;
//     }

//     const token = getToken();
//     if (!token) {
//       alert("Bạn chưa đăng nhập!");
//       window.location.href = "/dang-nhap";
//       return;
//     }

//     if (!userInfo) {
//       alert("Không thể lấy thông tin người nhận. Vui lòng đăng nhập lại.");
//       return;
//     }

//     setLoading(true);

//     try {
//       await axios.post(
//         "http://localhost:5000/api/admindonhang",
//         {
//           items: products.map(p => ({
//             product: p.productId || p.id || p._id,
//             soLuong: p.qty || 1,
//           })),
//           phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
//           ghiChu: "Đặt hàng từ website",
//           diaChiGiaoHang: {
//             hoTen: userInfo.fullName,
//             soDienThoai: userInfo.phone,
//             diaChiChiTiet: userInfo.address,
//           },
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       localStorage.removeItem("cart");
//       window.dispatchEvent(new Event("cartUpdated"));
//       sessionStorage.setItem("orderSuccess", "true");
//       window.location.href = "/";
//     } catch (err) {
//       console.error(err);
//       alert(err.response?.data?.message || "Đặt hàng thất bại!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Nếu chưa đăng nhập → chuyển về login
//   useEffect(() => {
//     if (!getToken()) {
//       window.location.href = "/dang-nhap";
//     }
//   }, []);

//   return (
//     <>
//       <main className="cart-page">
//         <div className="product-cart">
//           <section className="mt-5 mb-5">
//             <div className="container">
//               <div className="row">
//                 {/* GIỎ HÀNG */}
//                 <div className="col-lg-8 mb-5">
//                   <div className="card shadow-sm">
//                     <div className="card-header bg-white px-4 py-3 border-bottom">
//                       <h1 className="h4 mb-0">Giỏ hàng ({products.length})</h1>
//                     </div>
//                     <div className="card-body p-0 cart-list">
//                       {products.length === 0 ? (
//                         <div className="text-center py-5">
//                           <i className="bi bi-cart-x display-1 text-muted opacity-25"></i>
//                           <p className="mt-3 text-muted">Giỏ hàng của bạn đang trống</p>
//                           <a href="/" className="btn btn-danger mt-3">Tiếp tục mua sắm</a>
//                         </div>
//                       ) : (
//                         products.map((product) => (
//                           <div className="cart-item border-bottom py-3 px-4" key={product.id}>
//                             <div className="d-flex align-items-start gap-3">
//                               <img
//                                 src={product.img || "/images/no-image.jpg"}
//                                 alt={product.name}
//                                 className="rounded"
//                                 style={{ width: "100px", height: "100px", objectFit: "cover" }}
//                               />
//                               <div className="flex-grow-1">
//                                 <h6 className="mb-1 fw-semibold">{product.name}</h6>
//                                 <p className="text-muted small mb-2">
//                                   {product.color && `Màu: ${product.color} | `}
//                                   {product.storage && `Dung lượng: ${product.storage}`}
//                                 </p>
//                                 <div className="d-flex align-items-end justify-content-between">
//                                   <div>
//                                     <span className="text-danger fw-bold fs-5">
//                                       {formatVND(product.price)}
//                                     </span>
//                                     {product.originalPrice > product.price && (
//                                       <>
//                                         <del className="text-muted small ms-2">
//                                           {formatVND(product.originalPrice)}
//                                         </del>
//                                         <span className="text-success small ms-2">
//                                           -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
//                                         </span>
//                                       </>
//                                     )}
//                                   </div>
//                                   <div className="d-flex align-items-center gap-3">
//                                     <div className="d-flex align-items-center border rounded">
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, -1)}>
//                                         <i className="bi bi-dash"></i>
//                                       </button>
//                                       <input
//                                         type="text"
//                                         value={product.qty}
//                                         readOnly
//                                         className="form-control form-control-sm text-center border-0"
//                                         style={{ width: "50px" }}
//                                       />
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, 1)}>
//                                         <i className="bi bi-plus"></i>
//                                       </button>
//                                     </div>
//                                     <button className="btn btn-sm text-danger" onClick={() => removeItem(product.id)}>
//                                       <i className="bi bi-trash"></i>
//                                     </button>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* THÔNG TIN NGƯỜI NHẬN & THANH TOÁN */}
//                 <div className="col-lg-4">
//                   {/* Thông tin người nhận */}
//                   <div className="card mb-3">
//                     <div className="card-header bg-white">
//                       <h5 className="mb-0 d-flex align-items-center">
//                         <i className="bi bi-person-fill me-2 text-primary"></i>
//                         Thông tin nhận hàng
//                       </h5>
//                     </div>
//                     <div className="card-body">
//                       {userInfo ? (
//                         <>
//                           <div className="d-flex align-items-center mb-3">
//                             <i className="bi bi-person-circle fs-4 me-3 text-primary"></i>
//                             <div>
//                               <strong>{userInfo.fullName}</strong>
//                               <p className="mb-0 text-muted small">{userInfo.phone}</p>
//                             </div>
//                           </div>
//                           <div className="d-flex">
//                             <i className="bi bi-geo-alt-fill fs-5 me-3 text-danger"></i>
//                             <p className="mb-0 text-muted small">{userInfo.address}</p>
//                           </div>
//                           <a href="/ho-so" className="btn btn-outline-primary btn-sm mt-3 w-100">
//                             <i className="bi bi-pencil"></i> Thay đổi thông tin
//                           </a>
//                         </>
//                       ) : (
//                         <p className="text-center text-muted">Đang tải thông tin...</p>
//                       )}
//                     </div>
//                   </div>

//                   {/* Chi tiết thanh toán */}
//                   <div className="card">
//                     <div className="card-header bg-white">
//                       <h5 className="mb-0">Chi tiết thanh toán</h5>
//                     </div>
//                     <div className="card-body">
//                       <div className="d-flex justify-content-between mb-2">
//                         <span>Tạm tính ({products.length} sản phẩm)</span>
//                         <strong>{formatVND(totalAmount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-2 text-success">
//                         <span>Giảm giá</span>
//                         <strong>-{formatVND(totalDiscount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-3">
//                         <span>Phí vận chuyển</span>
//                         <strong>{formatVND(deliveryCharge)}</strong>
//                       </div>
//                       <hr />
//                       <div className="d-flex justify-content-between text-danger fw-bold fs-4">
//                         <span>Tổng cộng</span>
//                         <span>{formatVND(finalTotal)}</span>
//                       </div>

//                       <div className="mt-4">
//                         <h6>Phương thức thanh toán</h6>
//                         <div className="form-check">
//                           <input
//                             className="form-check-input"
//                             type="radio"
//                             id="cod"
//                             checked={paymentMethod === "cod"}
//                             onChange={() => setPaymentMethod("cod")}
//                           />
//                           <label className="form-check-label" htmlFor="cod">
//                             Thanh toán khi nhận hàng (COD)
//                           </label>
//                         </div>
//                         <div className="form-check mt-2">
//                           <input
//                             className="form-check-input"
//                             type="radio"
//                             id="bank"
//                             checked={paymentMethod === "bank"}
//                             onChange={() => setPaymentMethod("bank")}
//                           />
//                           <label className="form-check-label" htmlFor="bank">
//                             Chuyển khoản ngân hàng
//                           </label>
//                         </div>
//                       </div>

//                       <button
//                         onClick={handleCheckout}
//                         disabled={loading || products.length === 0}
//                         className="btn btn-danger btn-lg w-100 mt-4 rounded-pill shadow"
//                       >
//                         {loading ? (
//                           <>
//                             <span className="spinner-border spinner-border-sm me-2"></span>
//                             ĐANG XỬ LÝ...
//                           </>
//                         ) : (
//                           "HOÀN TẤT ĐẶT HÀNG"
//                         )}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>
//     </>
//   );
// }


// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css";
// import "../../assets/css/cart.css";

// const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// export default function MainProduct() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [isEditingAddress, setIsEditingAddress] = useState(false);

//   // Thông tin giao hàng (sẽ được load từ user hoặc chỉnh sửa)
//   const [shippingInfo, setShippingInfo] = useState({
//     fullName: "",
//     phone: "",
//     province: "",
//     provinceCode: "",
//     district: "",
//     districtCode: "",
//     ward: "",
//     wardCode: "",
//     detailAddress: "",
//   });

//   const [provinces, setProvinces] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [wards, setWards] = useState([]);
//   const [paymentMethod, setPaymentMethod] = useState("cod");

//   // Lấy token
//   const getToken = () => {
//     for (let i = 0; i < localStorage.length; i++) {
//       const key = localStorage.key(i);
//       const val = localStorage.getItem(key);
//       if (!val) continue;
//       if (val.startsWith("eyJ") && val.includes(".")) return val;
//       try {
//         const parsed = JSON.parse(val);
//         if (parsed.token?.startsWith("eyJ")) return parsed.token;
//         if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
//       // eslint-disable-next-line no-empty
//       } catch (e) {}
//     }
//     return null;
//   };

//   // Giải mã JWT (nếu backend lưu thông tin trong token)
//   const decodeToken = (token) => {
//     try {
//       const payload = token.split(".")[1];
//       return JSON.parse(atob(payload));
//     } catch (e) {
//       return null;
//     }
//   };

//   // Format tiền
//   const formatVND = (value) => {
//     const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
//     return num.toLocaleString("vi-VN") + "đ";
//   };

//   // Load tỉnh/thành
//   useEffect(() => {
//     axios.get(PROVINCES_API).then(res => setProvinces(res.data));
//   }, []);

//   // Load giỏ hàng
//   useEffect(() => {
//     const saved = localStorage.getItem("cart");
//     if (saved) {
//       try {
//         const parsed = JSON.parse(saved);
//         setProducts(Array.isArray(parsed) ? parsed.map(p => ({ ...p, qty: p.qty || 1 })) : []);
//       } catch (e) { console.error(e); }
//     }
//   }, []);

//   // Load thông tin user khi có token
//   useEffect(() => {
//     const token = getToken();
//     if (!token) {
//       window.location.href = "/dang-nhap";
//       return;
//     }

//     // Cách 1: Ưu tiên gọi API lấy profile (chính xác nhất)
//     axios.get("http://localhost:5000/api/user/profile", {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => {
//         const u = res.data.user || res.data;
//         setShippingInfo(prev => ({
//           ...prev,
//           fullName: u.hoTen || u.name || "",
//           phone: u.soDienThoai || u.phone || "",
//           province: u.tinhThanh || u.province || "",
//           provinceCode: u.maTinhThanh || "",
//           district: u.quanHuyen || u.district || "",
//           districtCode: u.maQuanHuyen || "",
//           ward: u.phuongXa || u.ward || "",
//           wardCode: u.maPhuongXa || "",
//           detailAddress: u.diaChiChiTiet || u.address || "",
//         }));
//       })
//       .catch(() => {
//         // Cách 2: Nếu không có API thì lấy từ token
//         const decoded = decodeToken(token);
//         if (decoded) {
//           setShippingInfo(prev => ({
//             ...prev,
//             fullName: decoded.hoTen || decoded.name || decoded.username || "",
//             phone: decoded.soDienThoai || decoded.phone || "",
//             province: decoded.tinhThanh || "",
//             provinceCode: decoded.maTinhThanh || "",
//             district: decoded.quanHuyen || "",
//             districtCode: decoded.maQuanHuyen || "",
//             ward: decoded.phuongXa || "",
//             wardCode: decoded.maPhuongXa || "",
//             detailAddress: decoded.diaChiChiTiet || "",
//           }));
//         }
//       });
//   }, []);

//   // Cập nhật quận/huyện khi chọn tỉnh
//   useEffect(() => {
//     if (shippingInfo.provinceCode && provinces.length > 0) {
//       const selected = provinces.find(p => p.Id === shippingInfo.provinceCode);
//       if (selected) {
//         setDistricts(selected.Districts || []);
//         setShippingInfo(prev => ({
//           ...prev,
//           province: selected.Name,
//           district: "",
//           districtCode: "",
//           ward: "",
//           wardCode: "",
//         }));
//       }
//     }
//   }, [shippingInfo.provinceCode, provinces]);

//   // Cập nhật phường/xã khi chọn quận
//   useEffect(() => {
//     if (shippingInfo.districtCode && districts.length > 0) {
//       const selected = districts.find(d => d.Id === shippingInfo.districtCode);
//       if (selected) {
//         setWards(selected.Wards || []);
//         setShippingInfo(prev => ({
//           ...prev,
//           district: selected.Name,
//           ward: "",
//           wardCode: "",
//         }));
//       }
//     }
//   }, [shippingInfo.districtCode, districts]);

//   const handleChange = (field, value) => {
//     setShippingInfo(prev => ({ ...prev, [field]: value }));
//   };

//   const updateCart = (updater) => {
//     setProducts(prev => {
//       const next = typeof updater === "function" ? updater(prev) : updater || [];
//       const normalized = next.map(item => ({ ...item, qty: Math.max(1, item.qty || 1) }));
//       localStorage.setItem("cart", JSON.stringify(normalized));
//       window.dispatchEvent(new Event("cartUpdated"));
//       return normalized;
//     });
//   };

//   const changeQty = (id, delta) => updateCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) } : p));
//   const removeItem = (id) => updateCart(prev => prev.filter(p => p.id !== id));

//   const totalAmount = products.reduce((sum, p) => sum + (p.price || 0) * (p.qty || 1), 0);
//   const totalDiscount = products.reduce((sum, p) => {
//     const origin = p.originalPrice || p.price || 0;
//     return sum + Math.max(0, (origin - (p.price || 0)) * (p.qty || 1));
//   }, 0);
//   const deliveryCharge = 40000;
//   const finalTotal = totalAmount + deliveryCharge;

//   const handleCheckout = async () => {
//     if (products.length === 0) return alert("Giỏ hàng trống!");

//     if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
//       alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
//       return;
//     }

//     const token = getToken();
//     if (!token) return;

//     setLoading(true);
//     const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

//     try {
//       await axios.post("http://localhost:5000/api/admindonhang", {
//         items: products.map(p => ({ product: p.productId || p.id || p._id, soLuong: p.qty || 1 })),
//         phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
//         ghiChu: "Đặt hàng từ website",
//         diaChiGiaoHang: {
//           hoTen: shippingInfo.fullName,
//           soDienThoai: shippingInfo.phone,
//           diaChiChiTiet: fullAddress,
//         },
//       }, { headers: { Authorization: `Bearer ${token}` } });

//       localStorage.removeItem("cart");
//       window.dispatchEvent(new Event("cartUpdated"));
//       sessionStorage.setItem("orderSuccess", "true");
//       window.location.href = "/";
//     } catch (err) {
//       alert(err.response?.data?.message || "Đặt hàng thất bại!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <main className="cart-page">
//         <div className="product-cart">
//           <section className="mt-5 mb-5">
//             <div className="container">
//               <div className="row">
//                 {/* GIỎ HÀNG - GIỮ NGUYÊN */}
//                 <div className="col-lg-8 mb-5">
//                   <div className="card shadow-sm">
//                     <div className="card-header bg-white px-4 py-3 border-bottom">
//                       <h1 className="h4 mb-0">Giỏ hàng ({products.length})</h1>
//                     </div>
//                     <div className="card-body p-0 cart-list">
//                       {products.length === 0 ? (
//                         <div className="text-center py-5">
//                           <i className="bi bi-cart-x display-1 text-muted opacity-25"></i>
//                           <p className="mt-3 text-muted">Giỏ hàng của bạn đang trống</p>
//                           <a href="/" className="btn btn-danger mt-3">Tiếp tục mua sắm</a>
//                         </div>
//                       ) : (
//                         products.map(product => (
//                           <div className="cart-item border-bottom py-3 px-4" key={product.id}>
//                             <div className="d-flex align-items-start gap-3">
//                               <img src={product.img || "/images/no-image.jpg"} alt={product.name}
//                                 className="rounded" style={{ width: "100px", height: "100px", objectFit: "cover" }} />
//                               <div className="flex-grow-1">
//                                 <h6 className="mb-1 fw-semibold">{product.name}</h6>
//                                 <p className="text-muted small mb-2">
//                                   {product.color && `Màu: ${product.color} | `}
//                                   {product.storage && `Dung lượng: ${product.storage}`}
//                                 </p>
//                                 <div className="d-flex justify-content-between align-items-end">
//                                   <div>
//                                     <span className="text-danger fw-bold fs-5">{formatVND(product.price)}</span>
//                                     {product.originalPrice > product.price && (
//                                       <>
//                                         <del className="text-muted small ms-2">{formatVND(product.originalPrice)}</del>
//                                         <span className="text-success small ms-2">
//                                           -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
//                                         </span>
//                                       </>
//                                     )}
//                                   </div>
//                                   <div className="d-flex align-items-center gap-3">
//                                     <div className="d-flex align-items-center border rounded">
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, -1)}><i className="bi bi-dash"></i></button>
//                                       <input type="text" value={product.qty} readOnly className="form-control form-control-sm text-center border-0" style={{ width: "50px" }} />
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, 1)}><i className="bi bi-plus"></i></button>
//                                     </div>
//                                     <button className="btn btn-sm text-danger" onClick={() => removeItem(product.id)}>
//                                       <i className="bi bi-trash"></i>
//                                     </button>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* CỘT PHẢI: THÔNG TIN GIAO HÀNG + THANH TOÁN */}
//                 <div className="col-lg-4">
//                   {/* THÔNG TIN NHẬN HÀNG - HIỆN THÔNG TIN USER */}
//                   <div className="card mb-3">
//                     <div className="card-header bg-white d-flex justify-content-between align-items-center">
//                       <h5 className="mb-0 d-flex align-items-center">
//                         <i className="bi bi-geo-alt-fill me-2 text-danger"></i>
//                         Thông tin nhận hàng
//                       </h5>
//                       <button
//                         className="btn btn-sm btn-outline-primary"
//                         onClick={() => setIsEditingAddress(!isEditingAddress)}
//                       >
//                         {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
//                       </button>
//                     </div>

//                     <div className="card-body">
//                       {isEditingAddress ? (
//                         // FORM CHỈNH SỬA
//                         <>
//                           <div className="row g-2 mb-3">
//                             <div className="col-md-6">
//                               <label className="form-label">Họ tên</label>
//                               <input type="text" className="form-control form-control-sm" value={shippingInfo.fullName}
//                                 onChange={e => handleChange("fullName", e.target.value)} />
//                             </div>
//                             <div className="col-md-6">
//                               <label className="form-label">Điện thoại</label>
//                               <input type="tel" className="form-control form-control-sm" value={shippingInfo.phone}
//                                 onChange={e => handleChange("phone", e.target.value)} />
//                             </div>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Tỉnh/Thành phố</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.provinceCode}
//                               onChange={e => {
//                                 const p = provinces.find(x => x.Id === e.target.value);
//                                 handleChange("provinceCode", e.target.value);
//                                 handleChange("province", p?.Name || "");
//                               }}>
//                               <option value="">Chọn Tỉnh/Thành phố</option>
//                               {provinces.map(p => <option key={p.Id} value={p.Id}>{p.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Quận/Huyện</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.districtCode}
//                               onChange={e => {
//                                 const d = districts.find(x => x.Id === e.target.value);
//                                 handleChange("districtCode", e.target.value);
//                                 handleChange("district", d?.Name || "");
//                               }} disabled={!shippingInfo.provinceCode}>
//                               <option value="">Chọn Quận/Huyện</option>
//                               {districts.map(d => <option key={d.Id} value={d.Id}>{d.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Phường/Xã</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.wardCode}
//                               onChange={e => {
//                                 const w = wards.find(x => x.Id === e.target.value);
//                                 handleChange("wardCode", e.target.value);
//                                 handleChange("ward", w?.Name || "");
//                               }} disabled={!shippingInfo.districtCode}>
//                               <option value="">Chọn Phường/Xã</option>
//                               {wards.map(w => <option key={w.Id} value={w.Id}>{w.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-3">
//                             <label className="form-label">Số nhà, tên đường</label>
//                             <input type="text" className="form-control form-control-sm"
//                               value={shippingInfo.detailAddress}
//                               onChange={e => handleChange("detailAddress", e.target.value)} />
//                           </div>

//                           <button className="btn btn-primary btn-sm w-100" onClick={() => setIsEditingAddress(false)}>
//                             Lưu thông tin
//                           </button>
//                         </>
//                       ) : (
//                         // HIỂN THỊ THÔNG TIN USER
//                         shippingInfo.fullName ? (
//                           <>
//                             <div className="d-flex align-items-center mb-3">
//                               <i className="bi bi-person-circle fs-3 me-3 text-primary"></i>
//                               <div>
//                                 <strong className="d-block">{shippingInfo.fullName}</strong>
//                                 <small className="text-muted">{shippingInfo.phone}</small>
//                               </div>
//                             </div>
//                             <div className="small text-muted">
//                               <i className="bi bi-geo-alt-fill text-danger me-2"></i>
//                               {shippingInfo.address && `${shippingInfo.address}, `}
//                               {shippingInfo.ward && `${shippingInfo.ward}, `}
//                               {shippingInfo.district && `${shippingInfo.district}, `}
//                               {shippingInfo.province}
//                             </div>
//                           </>
//                         ) : (
//                           <p className="text-muted small text-center">Đang tải thông tin...</p>
//                         )
//                       )}
//                     </div>
//                   </div>

//                   {/* CHI TIẾT THANH TOÁN - GIỮ NGUYÊN */}
//                   <div className="card">
//                     <div className="card-header bg-white">
//                       <h5 className="mb-0">Chi tiết thanh toán</h5>
//                     </div>
//                     <div className="card-body">
//                       <div className="d-flex justify-content-between mb-2">
//                         <span>Tạm tính ({products.length} sản phẩm)</span>
//                         <strong>{formatVND(totalAmount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-2 text-success">
//                         <span>Giảm giá</span>
//                         <strong>-{formatVND(totalDiscount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-3">
//                         <span>Phí vận chuyển</span>
//                         <strong>{formatVND(deliveryCharge)}</strong>
//                       </div>
//                       <hr />
//                       <div className="d-flex justify-content-between text-danger fw-bold fs-4">
//                         <span>Tổng cộng</span>
//                         <span>{formatVND(finalTotal)}</span>
//                       </div>

//                       <div className="mt-4">
//                         <h6>Phương thức thanh toán</h6>
//                         <div className="form-check">
//                           <input className="form-check-input" type="radio" id="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
//                           <label className="form-check-label" htmlFor="cod">Thanh toán khi nhận hàng (COD)</label>
//                         </div>
//                         <div className="form-check mt-2">
//                           <input className="form-check-input" type="radio" id="bank" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} />
//                           <label className="form-check-label" htmlFor="bank">Chuyển khoản ngân hàng</label>
//                         </div>
//                       </div>

//                       <button
//                         onClick={handleCheckout}
//                         disabled={loading || products.length === 0}
//                         className="btn btn-danger btn-lg w-100 mt-4 rounded-pill shadow"
//                       >
//                         {loading ? <> <span className="spinner-border spinner-border-sm me-2"></span> ĐANG XỬ LÝ... </> : "HOÀN TẤT ĐẶT HÀNG"}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>
//     </>
//   );
// }

// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css";
// import "../../assets/css/cart.css";

// const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// export default function MainProduct() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [isEditingAddress, setIsEditingAddress] = useState(false);

//   const [shippingInfo, setShippingInfo] = useState({
//     fullName: "",
//     phone: "",
//     province: "",
//     provinceCode: "",
//     district: "",
//     districtCode: "",
//     ward: "",
//     wardCode: "",
//     detailAddress: "",
//   });

//   const [provinces, setProvinces] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [wards, setWards] = useState([]);
//   const [paymentMethod, setPaymentMethod] = useState("cod");

//   // Lấy token
//   const getToken = () => {
//     for (let i = 0; i < localStorage.length; i++) {
//       const val = localStorage.getItem(localStorage.key(i));
//       if (!val) continue;
//       if (val.startsWith("eyJ") && val.includes(".")) return val;
//       try {
//         const parsed = JSON.parse(val);
//         if (parsed.token?.startsWith("eyJ")) return parsed.token;
//         if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
//       // eslint-disable-next-line no-empty
//       } catch {}
//     }
//     return null;
//   };

//   // Format tiền
//   const formatVND = (value) => {
//     const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
//     return num.toLocaleString("vi-VN") + "đ";
//   };

//   // Load tỉnh thành
//   useEffect(() => {
//     fetch(PROVINCES_API)
//       .then(r => r.json())
//       .then(setProvinces)
//       .catch(() => console.log("Không tải được danh sách tỉnh thành"));
//   }, []);

//   // Load giỏ hàng
//   useEffect(() => {
//     const saved = localStorage.getItem("cart");
//     if (saved) {
//       try {
//         const parsed = JSON.parse(saved);
//         setProducts(Array.isArray(parsed) ? parsed.map(p => ({ ...p, qty: p.qty || 1 })) : []);
//       } catch (e) { console.error(e); }
//     }
//   }, []);

//   // === LOGIC LẤY USER + ĐỊA CHỈ – COPY TỪ UserProfileForm (chỉ sửa phần này) ===
//   useEffect(() => {
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) {
//       window.location.href = "/dang-nhap";
//       return;
//     }

//     const fetchUser = async () => {
//       try {
//         const token = getToken();
//         const headers = token ? { Authorization: `Bearer ${token}` } : {};
//         const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`, { headers });
//         const data = await res.json();

//         if (data.success && data.data) {
//           const u = data.data;

//           // Ưu tiên dữ liệu mới có mã code
//           if (u.diaChiChiTiet || u.phuongXa || u.quanHuyen || u.tinhThanh || u.maTinhThanh) {
//             setShippingInfo({
//               fullName: `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.name || "",
//               phone: u.phoneNumber || "",
//               detailAddress: u.diaChiChiTiet || "",
//               ward: u.phuongXa || "",
//               wardCode: u.maPhuongXa || "",
//               district: u.quanHuyen || "",
//               districtCode: u.maQuanHuyen || "",
//               province: u.tinhThanh || "",
//               provinceCode: u.maTinhThanh || "",
//             });
//           }
//           // Fallback: tách từ address cũ
//           else if (u.address) {
//             const addr = u.address;
//             const parts = addr.split(",").map(s => s.trim());
//             let province = "", district = "", ward = "", detailAddress = "";
//             if (parts.length >= 1) province = parts[parts.length - 1];
//             if (parts.length >= 2) district = parts[parts.length - 2];
//             if (parts.length >= 3) ward = parts[parts.length - 3];
//             if (parts.length >= 4) detailAddress = parts.slice(0, parts.length - 3).join(", ");

//             const foundProvince = provinces.find(p => p.Name.toLowerCase().includes(province.toLowerCase()));
//             setShippingInfo({
//               fullName: u.name || "",
//               phone: u.phoneNumber || "",
//               detailAddress,
//               ward,
//               district,
//               province,
//               provinceCode: foundProvince?.Id || "",
//             });
//           }
//         }
//       } catch (err) {
//         console.error("Lỗi load user:", err);
//       }
//     };

//     fetchUser();
//   }, [provinces]);

//   // === FIX: KHÔI PHỤC TÊN TỈNH/QUẬN/PHƯỜNG KHI RELOAD – CHÍNH XÁC NHƯ UserProfileForm ===
//   useEffect(() => {
//     if (provinces.length === 0 || !shippingInfo.provinceCode) return;

//     const province = provinces.find(p => p.Id === shippingInfo.provinceCode);
//     if (province) {
//       setDistricts(province.Districts || []);
//       if (shippingInfo.province !== province.Name) {
//         setShippingInfo(prev => ({ ...prev, province: province.Name }));
//       }

//       if (shippingInfo.districtCode) {
//         const district = province.Districts?.find(d => d.Id === shippingInfo.districtCode);
//         if (district) {
//           setWards(district.Wards || []);
//           if (shippingInfo.district !== district.Name) {
//             setShippingInfo(prev => ({ ...prev, district: district.Name }));
//           }
//         }
//       }
//     }
//   }, [provinces, shippingInfo.provinceCode, shippingInfo.districtCode]);

//   // Cascade khi chọn tỉnh → quận → phường
//   useEffect(() => {
//     if (!shippingInfo.provinceCode || provinces.length === 0) {
//       setDistricts([]);
//       setWards([]);
//       return;
//     }
//     const p = provinces.find(x => x.Id === shippingInfo.provinceCode);
//     if (p) setDistricts(p.Districts || []);
//   }, [shippingInfo.provinceCode, provinces]);

//   useEffect(() => {
//     if (!shippingInfo.districtCode || districts.length === 0) {
//       setWards([]);
//       return;
//     }
//     const d = districts.find(x => x.Id === shippingInfo.districtCode);
//     if (d) setWards(d.Wards || []);
//   }, [shippingInfo.districtCode, districts]);

//   const handleChange = (field, value) => {
//     setShippingInfo(prev => ({ ...prev, [field]: value }));
//   };

//   const updateCart = (updater) => {
//     setProducts(prev => {
//       const next = typeof updater === "function" ? updater(prev) : updater || [];
//       const normalized = next.map(item => ({ ...item, qty: Math.max(1, item.qty || 1) }));
//       localStorage.setItem("cart", JSON.stringify(normalized));
//       window.dispatchEvent(new Event("cartUpdated"));
//       return normalized;
//     });
//   };

//   const changeQty = (id, delta) => updateCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) } : p));
//   const removeItem = (id) => updateCart(prev => prev.filter(p => p.id !== id));

//   const totalAmount = products.reduce((sum, p) => sum + (p.price || 0) * (p.qty || 1), 0);
//   const totalDiscount = products.reduce((sum, p) => {
//     const origin = p.originalPrice || p.price || 0;
//     return sum + Math.max(0, (origin - (p.price || 0)) * (p.qty || 1));
//   }, 0);
//   const deliveryCharge = 40000;
//   const finalTotal = totalAmount + deliveryCharge;

//   const handleCheckout = async () => {
//     if (products.length === 0) return alert("Giỏ hàng trống!");

//     if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
//       alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
//       return;
//     }

//     const token = getToken();
//     if (!token) return;

//     setLoading(true);
//     const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

//     try {
//       await axios.post("http://localhost:5000/api/admindonhang", {
//         items: products.map(p => ({ product: p.productId || p.id || p._id, soLuong: p.qty || 1 })),
//         phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
//         ghiChu: "Đặt hàng từ website",
//         diaChiGiaoHang: {
//           hoTen: shippingInfo.fullName,
//           soDienThoai: shippingInfo.phone,
//           diaChiChiTiet: fullAddress,
//         },
//       }, { headers: { Authorization: `Bearer ${token}` } });

//       localStorage.removeItem("cart");
//       window.dispatchEvent(new Event("cartUpdated"));
//       sessionStorage.setItem("orderSuccess", "true");
//       window.location.href = "/";
//     } catch (err) {
//       alert(err.response?.data?.message || "Đặt hàng thất bại!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <main className="cart-page">
//         <div className="product-cart">
//           <section className="mt-5 mb-5">
//             <div className="container">
//               <div className="row">
//                 {/* GIỎ HÀNG - GIỮ NGUYÊN HOÀN TOÀN */}
//                 <div className="col-lg-8 mb-5">
//                   <div className="card shadow-sm">
//                     <div className="card-header bg-white px-4 py-3 border-bottom">
//                       <h1 className="h4 mb-0">Giỏ hàng ({products.length})</h1>
//                     </div>
//                     <div className="card-body p-0 cart-list">
//                       {products.length === 0 ? (
//                         <div className="text-center py-5">
//                           <i className="bi bi-cart-x display-1 text-muted opacity-25"></i>
//                           <p className="mt-3 text-muted">Giỏ hàng của bạn đang trống</p>
//                           <a href="/" className="btn btn-danger mt-3">Tiếp tục mua sắm</a>
//                         </div>
//                       ) : (
//                         products.map(product => (
//                           <div className="cart-item border-bottom py-3 px-4" key={product.id}>
//                             <div className="d-flex align-items-start gap-3">
//                               <img src={product.img || "/images/no-image.jpg"} alt={product.name}
//                                 className="rounded" style={{ width: "100px", height: "100px", objectFit: "cover" }} />
//                               <div className="flex-grow-1">
//                                 <h6 className="mb-1 fw-semibold">{product.name}</h6>
//                                 <p className="text-muted small mb-2">
//                                   {product.color && `Màu: ${product.color} | `}
//                                   {product.storage && `Dung lượng: ${product.storage}`}
//                                 </p>
//                                 <div className="d-flex justify-content-between align-items-end">
//                                   <div>
//                                     <span className="text-danger fw-bold fs-5">{formatVND(product.price)}</span>
//                                     {product.originalPrice > product.price && (
//                                       <>
//                                         <del className="text-muted small ms-2">{formatVND(product.originalPrice)}</del>
//                                         <span className="text-success small ms-2">
//                                           -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
//                                         </span>
//                                       </>
//                                     )}
//                                   </div>
//                                   <div className="d-flex align-items-center gap-3">
//                                     <div className="d-flex align-items-center border rounded">
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, -1)}><i className="bi bi-dash"></i></button>
//                                       <input type="text" value={product.qty} readOnly className="form-control form-control-sm text-center border-0" style={{ width: "50px" }} />
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, 1)}><i className="bi bi-plus"></i></button>
//                                     </div>
//                                     <button className="btn btn-sm text-danger" onClick={() => removeItem(product.id)}>
//                                       <i className="bi bi-trash"></i>
//                                     </button>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* CỘT PHẢI: THÔNG TIN GIAO HÀNG + THANH TOÁN – CHỈ SỬA LOGIC, GIỮ NGUYÊN LAYOUT */}
//                 <div className="col-lg-4">
//                   <div className="card mb-3">
//                     <div className="card-header bg-white d-flex justify-content-between align-items-center">
//                       <h5 className="mb-0 d-flex align-items-center">
//                         <i className="bi bi-geo-alt-fill me-2 text-danger"></i>
//                         Thông tin nhận hàng
//                       </h5>
//                       <button
//                         className="btn btn-sm btn-outline-primary"
//                         onClick={() => setIsEditingAddress(!isEditingAddress)}
//                       >
//                         {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
//                       </button>
//                     </div>

//                     <div className="card-body">
//                       {isEditingAddress ? (
//                         // FORM CHỈNH SỬA – GIỮ NGUYÊN
//                         <>
//                           <div className="row g-2 mb-3">
//                             <div className="col-md-6">
//                               <label className="form-label">Họ tên</label>
//                               <input type="text" className="form-control form-control-sm" value={shippingInfo.fullName}
//                                 onChange={e => handleChange("fullName", e.target.value)} />
//                             </div>
//                             <div className="col-md-6">
//                               <label className="form-label">Điện thoại</label>
//                               <input type="tel" className="form-control form-control-sm" value={shippingInfo.phone}
//                                 onChange={e => handleChange("phone", e.target.value)} />
//                             </div>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Tỉnh/Thành phố</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.provinceCode}
//                               onChange={e => {
//                                 const p = provinces.find(x => x.Id === e.target.value);
//                                 handleChange("provinceCode", e.target.value);
//                                 handleChange("province", p?.Name || "");
//                               }}>
//                               <option value="">Chọn Tỉnh/Thành phố</option>
//                               {provinces.map(p => <option key={p.Id} value={p.Id}>{p.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Quận/Huyện</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.districtCode}
//                               onChange={e => {
//                                 const d = districts.find(x => x.Id === e.target.value);
//                                 handleChange("districtCode", e.target.value);
//                                 handleChange("district", d?.Name || "");
//                               }} disabled={!shippingInfo.provinceCode}>
//                               <option value="">Chọn Quận/Huyện</option>
//                               {districts.map(d => <option key={d.Id} value={d.Id}>{d.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Phường/Xã</label>
//                             <select className="form-select form-select-sm" value={shippingInfo.wardCode}
//                               onChange={e => {
//                                 const w = wards.find(x => x.Id === e.target.value);
//                                 handleChange("wardCode", e.target.value);
//                                 handleChange("ward", w?.Name || "");
//                               }} disabled={!shippingInfo.districtCode}>
//                               <option value="">Chọn Phường/Xã</option>
//                               {wards.map(w => <option key={w.Id} value={w.Id}>{w.Name}</option>)}
//                             </select>
//                           </div>

//                           <div className="mb-3">
//                             <label className="form-label">Số nhà, tên đường</label>
//                             <input type="text" className="form-control form-control-sm"
//                               value={shippingInfo.detailAddress}
//                               onChange={e => handleChange("detailAddress", e.target.value)} />
//                           </div>

//                           <button className="btn btn-primary btn-sm w-100" onClick={() => setIsEditingAddress(false)}>
//                             Lưu thông tin
//                           </button>
//                         </>
//                       ) : (
//                         // HIỂN THỊ ĐỊA CHỈ – ĐÃ FIX ĐẦY ĐỦ
//                         shippingInfo.fullName ? (
//                           <>
//                             <div className="d-flex align-items-center mb-3">
//                               <i className="bi bi-person-circle fs-3 me-3 text-primary"></i>
//                               <div>
//                                 <strong className="d-block">{shippingInfo.fullName}</strong>
//                                 <small className="text-muted">{shippingInfo.phone}</small>
//                               </div>
//                             </div>
//                             <div className="small text-muted">
//                               <i className="bi bi-geo-alt-fill text-danger me-2"></i>
//                               {shippingInfo.detailAddress && `${shippingInfo.detailAddress}, `}
//                               {shippingInfo.ward && `${shippingInfo.ward}, `}
//                               {shippingInfo.district && `${shippingInfo.district}, `}
//                               {shippingInfo.province}
//                             </div>
//                           </>
//                         ) : (
//                           <p className="text-muted small text-center">Đang tải thông tin...</p>
//                         )
//                       )}
//                     </div>
//                   </div>

//                   {/* CHI TIẾT THANH TOÁN – GIỮ NGUYÊN HOÀN TOÀN */}
//                   <div className="card">
//                     <div className="card-header bg-white">
//                       <h5 className="mb-0">Chi tiết thanh toán</h5>
//                     </div>
//                     <div className="card-body">
//                       <div className="d-flex justify-content-between mb-2">
//                         <span>Tạm tính ({products.length} sản phẩm)</span>
//                         <strong>{formatVND(totalAmount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-2 text-success">
//                         <span>Giảm giá</span>
//                         <strong>-{formatVND(totalDiscount)}</strong>
//                       </div>
//                       <div className="d-flex justify-content-between mb-3">
//                         <span>Phí vận chuyển</span>
//                         <strong>{formatVND(deliveryCharge)}</strong>
//                       </div>
//                       <hr />
//                       <div className="d-flex justify-content-between text-danger fw-bold fs-4">
//                         <span>Tổng cộng</span>
//                         <span>{formatVND(finalTotal)}</span>
//                       </div>

//                       <div className="mt-4">
//                         <h6>Phương thức thanh toán</h6>
//                         <div className="form-check">
//                           <input className="form-check-input" type="radio" id="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
//                           <label className="form-check-label" htmlFor="cod">Thanh toán khi nhận hàng (COD)</label>
//                         </div>
//                         <div className="form-check mt-2">
//                           <input className="form-check-input" type="radio" id="bank" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} />
//                           <label className="form-check-label" htmlFor="bank">Chuyển khoản ngân hàng</label>
//                         </div>
//                       </div>

//                       <button
//                         onClick={handleCheckout}
//                         disabled={loading || products.length === 0}
//                         className="btn btn-danger btn-lg w-100 mt-4 rounded-pill shadow"
//                       >
//                         {loading ? <> <span className="spinner-border spinner-border-sm me-2"></span> ĐANG XỬ LÝ... </> : "HOÀN TẤT ĐẶT HÀNG"}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>
//     </>
//   );
// }

/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/style.css";
import "../../assets/css/custom.css";
import "../../assets/css/cart.css";

const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

export default function MainProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    province: "",
    provinceCode: "",
    district: "",
    districtCode: "",
    ward: "",
    wardCode: "",
    detailAddress: "",
  });

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Lấy token
  const getToken = () => {
    for (let i = 0; i < localStorage.length; i++) {
      const val = localStorage.getItem(localStorage.key(i));
      if (!val) continue;
      if (val.startsWith("eyJ") && val.includes(".")) return val;
      try {
        const parsed = JSON.parse(val);
        if (parsed.token?.startsWith("eyJ")) return parsed.token;
        if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
      // eslint-disable-next-line no-empty
      } catch {}
    }
    return null;
  };

  // Format tiền
  const formatVND = (value) => {
    const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
    return num.toLocaleString("vi-VN") + "đ";
  };

  // Load tỉnh thành
  useEffect(() => {
    fetch(PROVINCES_API)
      .then(r => r.json())
      .then(setProvinces)
      .catch(() => console.log("Không tải được danh sách tỉnh thành"));
  }, []);

  // Load giỏ hàng
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProducts(Array.isArray(parsed) ? parsed.map(p => ({ ...p, qty: p.qty || 1 })) : []);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // === CHỈ DÙNG TRƯỜNG address ĐỂ TÁCH ĐỊA CHỈ (KHÔNG DÙNG maTinhThanh NỮA) ===
  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!localUser?._id) {
      window.location.href = "/login";
      return;
    }

    const fetchUser = async () => {
      try {
        const token = getToken();
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await fetch(`http://localhost:5000/api/users/${localUser._id}`, { headers });
        const data = await res.json();

        if (data.success && data.data) {
          const u = data.data;

          // Ưu tiên nếu có address → tách ra
          if (u.address) {
            const addr = u.address.trim();
            const parts = addr.split(",").map(s => s.trim());

            let province = "", district = "", ward = "", detailAddress = "";

            if (parts.length >= 1) province = parts[parts.length - 1];
            if (parts.length >= 2) district = parts[parts.length - 2];
            if (parts.length >= 3) ward = parts[parts.length - 3];
            if (parts.length >= 4) detailAddress = parts.slice(0, parts.length - 3).join(", ");

            // Tìm mã tỉnh từ tên tỉnh
            const foundProvince = provinces.find(p =>
              p.Name.toLowerCase().includes(province.toLowerCase()) ||
              province.toLowerCase().includes(p.NameWithType?.toLowerCase())
            );

            setShippingInfo({
              fullName: u.name || u.hoTen || "",
              phone: u.phoneNumber || u.soDienThoai || "",
              detailAddress,
              ward,
              district,
              province,
              provinceCode: foundProvince?.Id || "",
            });
          }
          // Nếu không có address → để trống
          else {
            setShippingInfo({
              fullName: u.name || u.hoTen || "",
              phone: u.phoneNumber || u.soDienThoai || "",
              detailAddress: "",
              ward: "",
              district: "",
              province: "",
              provinceCode: "",
            });
          }
        }
      } catch (err) {
        console.error("Lỗi load user:", err);
      }
    };

    fetchUser();
  }, [provinces]); // Chạy lại khi có provinces để tìm được mã tỉnh

  // === KHI CÓ provinceCode → TỰ ĐỘNG LOAD QUẬN/PHƯỜNG + HIỂN THỊ TÊN ĐÚNG ===
  useEffect(() => {
    if (provinces.length === 0 || !shippingInfo.provinceCode) return;

    const province = provinces.find(p => p.Id === shippingInfo.provinceCode);
    if (province) {
      setDistricts(province.Districts || []);

      // Cập nhật tên tỉnh nếu chưa đúng
      if (shippingInfo.province !== province.Name && shippingInfo.province !== province.NameWithType) {
        setShippingInfo(prev => ({ ...prev, province: province.Name }));
      }

      // Nếu có tên quận → tìm và gán districtCode
      if (shippingInfo.district && province.Districts) {
        const foundDistrict = province.Districts.find(d =>
          d.Name.toLowerCase().includes(shippingInfo.district.toLowerCase()) ||
          shippingInfo.district.toLowerCase().includes(d.NameWithType?.toLowerCase())
        );
        if (foundDistrict && shippingInfo.districtCode !== foundDistrict.Id) {
          setShippingInfo(prev => ({ ...prev, districtCode: foundDistrict.Id, district: foundDistrict.Name }));
          setWards(foundDistrict.Wards || []);
        }
      }
    }
  }, [provinces, shippingInfo.provinceCode, shippingInfo.district]);

  // === KHI CÓ districtCode → LOAD PHƯỜNG/XÃ ===
  useEffect(() => {
    if (!shippingInfo.districtCode || districts.length === 0) {
      setWards([]);
      return;
    }
    const district = districts.find(d => d.Id === shippingInfo.districtCode);
    if (district) {
      setWards(district.Wards || []);

      // Nếu có tên phường → gán wardCode
      if (shippingInfo.ward && district.Wards) {
        const foundWard = district.Wards.find(w =>
          w.Name.toLowerCase().includes(shippingInfo.ward.toLowerCase())
        );
        if (foundWard && shippingInfo.wardCode !== foundWard.Id) {
          setShippingInfo(prev => ({ ...prev, wardCode: foundWard.Id, ward: foundWard.Name }));
        }
      }
    }
  }, [districts, shippingInfo.districtCode, shippingInfo.ward]);

  // Xử lý chọn tỉnh
  const handleProvinceChange = (e) => {
    const value = e.target.value;
    const p = provinces.find(x => x.Id === value);
    setShippingInfo(prev => ({
      ...prev,
      provinceCode: value,
      province: p?.Name || "",
      districtCode: "",
      district: "",
      wardCode: "",
      ward: "",
    }));
    setDistricts(p?.Districts || []);
    setWards([]);
  };

  // Xử lý chọn quận
  const handleDistrictChange = (e) => {
    const value = e.target.value;
    const d = districts.find(x => x.Id === value);
    setShippingInfo(prev => ({
      ...prev,
      districtCode: value,
      district: d?.Name || "",
      wardCode: "",
      ward: "",
    }));
    setWards(d?.Wards || []);
  };

  // Xử lý chọn phường
  const handleWardChange = (e) => {
    const value = e.target.value;
    const w = wards.find(x => x.Id === value);
    setShippingInfo(prev => ({
      ...prev,
      wardCode: value,
      ward: w?.Name || "",
    }));
  };

  const handleChange = (field, value) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }));
  };

  const updateCart = (updater) => {
    setProducts(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater || [];
      const normalized = next.map(item => ({ ...item, qty: Math.max(1, item.qty || 1) }));
      localStorage.setItem("cart", JSON.stringify(normalized));
      window.dispatchEvent(new Event("cartUpdated"));
      return normalized;
    });
  };

  const changeQty = (id, delta) => updateCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) } : p));
  const removeItem = (id) => updateCart(prev => prev.filter(p => p.id !== id));

  const totalAmount = products.reduce((sum, p) => sum + (p.price || 0) * (p.qty || 1), 0);
  const totalDiscount = products.reduce((sum, p) => {
    const origin = p.originalPrice || p.price || 0;
    return sum + Math.max(0, (origin - (p.price || 0)) * (p.qty || 1));
  }, 0);
  const deliveryCharge = 40000;
  const finalTotal = totalAmount + deliveryCharge;

  const handleCheckout = async () => {
    if (products.length === 0) return alert("Giỏ hàng trống!");

    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    const token = getToken();
    if (!token) return;

    setLoading(true);
    const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

    try {
      await axios.post("http://localhost:5000/api/admindonhang", {
        items: products.map(p => ({ product: p.productId || p.id || p._id, soLuong: p.qty || 1 })),
        phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
        ghiChu: "Đặt hàng từ website",
        diaChiGiaoHang: {
          hoTen: shippingInfo.fullName,
          soDienThoai: shippingInfo.phone,
          diaChiChiTiet: fullAddress,
        },
      }, { headers: { Authorization: `Bearer ${token}` } });

      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));
      sessionStorage.setItem("orderSuccess", "true");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.message || "Đặt hàng thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <main className="cart-page">
        <div className="product-cart">
          <section className="mt-5 mb-5">
            <div className="container">
              <div className="row">
                {/* GIỎ HÀNG */}
                <div className="col-lg-8 mb-5">
                  <div className="card shadow-sm">
                    <div className="card-header bg-white px-4 py-3 border-bottom">
                      <h1 className="h4 mb-0">Giỏ hàng ({products.length})</h1>
                    </div>
                    <div className="card-body p-0 cart-list">
                      {products.length === 0 ? (
                        <div className="text-center py-5">
                          <i className="bi bi-cart-x display-1 text-muted opacity-25"></i>
                          <p className="mt-3 text-muted">Giỏ hàng của bạn đang trống</p>
                          <a href="/" className="btn btn-danger mt-3">Tiếp tục mua sắm</a>
                        </div>
                      ) : (
                        products.map(product => (
                          <div className="cart-item border-bottom py-3 px-4" key={product.id}>
                            <div className="d-flex align-items-start gap-3">
                              <img src={product.img || "/images/no-image.jpg"} alt={product.name}
                                className="rounded" style={{ width: "100px", height: "100px", objectFit: "cover" }} />
                              <div className="flex-grow-1">
                                <h6 className="mb-1 fw-semibold">{product.name}</h6>
                                <p className="text-muted small mb-2">
                                  {product.color && `Màu: ${product.color} | `}
                                  {product.storage && `Dung lượng: ${product.storage}`}
                                </p>
                                <div className="d-flex justify-content-between align-items-end">
                                  <div>
                                    <span className="text-danger fw-bold fs-5">{formatVND(product.price)}</span>
                                    {product.originalPrice > product.price && (
                                      <>
                                        <del className="text-muted small ms-2">{formatVND(product.originalPrice)}</del>
                                        <span className="text-success small ms-2">
                                          -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  <div className="d-flex align-items-center gap-3">
                                    <div className="d-flex align-items-center border rounded">
                                      <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, -1)}>-</button>
                                      <input type="text" value={product.qty} readOnly className="form-control form-control-sm text-center border-0" style={{ width: "50px" }} />
                                      <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, 1)}>+</button>
                                    </div>
                                    <button className="btn btn-sm text-danger" onClick={() => removeItem(product.id)}>
                                      <i className="bi bi-trash"></i>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* CỘT PHẢI */}
                <div className="col-lg-4">
                  <div className="card mb-3">
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                      <h5 className="mb-0 d-flex align-items-center">
                        Thông tin nhận hàng
                      </h5>
                      <button className="btn btn-sm btn-outline-primary" onClick={() => setIsEditingAddress(!isEditingAddress)}>
                        {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
                      </button>
                    </div>

                    <div className="card-body">
                      {isEditingAddress ? (
                        <>
                          <div className="row g-2 mb-3">
                            <div className="col-md-6">
                              <label className="form-label">Họ tên</label>
                              <input type="text" className="form-control form-control-sm" value={shippingInfo.fullName}
                                onChange={e => handleChange("fullName", e.target.value)} />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Điện thoại</label>
                              <input type="tel" className="form-control form-control-sm" value={shippingInfo.phone}
                                onChange={e => handleChange("phone", e.target.value)} />
                            </div>
                          </div>

                          <div className="mb-2">
                            <label className="form-label">Tỉnh/Thành phố</label>
                            <select className="form-select form-select-sm" value={shippingInfo.provinceCode} onChange={handleProvinceChange}>
                              <option value="">Chọn Tỉnh/Thành phố</option>
                              {provinces.map(p => <option key={p.Id} value={p.Id}>{p.Name}</option>)}
                            </select>
                          </div>

                          <div className="mb-2">
                            <label className="form-label">Quận/Huyện</label>
                            <select className="form-select form-select-sm" value={shippingInfo.districtCode} onChange={handleDistrictChange} disabled={!shippingInfo.provinceCode}>
                              <option value="">Chọn Quận/Huyện</option>
                              {districts.map(d => <option key={d.Id} value={d.Id}>{d.Name}</option>)}
                            </select>
                          </div>

                          <div className="mb-2">
                            <label className="form-label">Phường/Xã</label>
                            <select className="form-select form-select-sm" value={shippingInfo.wardCode} onChange={handleWardChange} disabled={!shippingInfo.districtCode}>
                              <option value="">Chọn Phường/Xã</option>
                              {wards.map(w => <option key={w.Id} value={w.Id}>{w.Name}</option>)}
                            </select>
                          </div>

                          <div className="mb-3">
                            <label className="form-label">Số nhà, tên đường</label>
                            <input type="text" className="form-control form-control-sm"
                              value={shippingInfo.detailAddress}
                              onChange={e => handleChange("detailAddress", e.target.value)} />
                          </div>

                          <button className="btn btn-primary btn-sm w-100" onClick={() => setIsEditingAddress(false)}>
                            Lưu thông tin
                          </button>
                        </>
                      ) : (
                        shippingInfo.fullName ? (
                          <>
                            <div className="d-flex align-items-center mb-3">
                              <i className="bi bi-person-circle fs-3 me-3 text-primary"></i>
                              <div>
                                <strong className="d-block">{shippingInfo.fullName}</strong>
                                <small className="text-muted">{shippingInfo.phone}</small>
                              </div>
                            </div>
                            <div className="small text-muted">
                              <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                              {shippingInfo.detailAddress && `${shippingInfo.detailAddress}, `}
                              {shippingInfo.ward && `${shippingInfo.ward}, `}
                              {shippingInfo.district && `${shippingInfo.district}, `}
                              {shippingInfo.province}
                            </div>
                          </>
                        ) : (
                          <p className="text-muted small text-center">Đang tải thông tin...</p>
                        )
                      )}
                    </div>
                  </div>

                  {/* CHI TIẾT THANH TOÁN */}
                  <div className="card">
                    <div className="card-header bg-white">
                      <h5 className="mb-0">Chi tiết thanh toán</h5>
                    </div>
                    <div className="card-body">
                      <div className="d-flex justify-content-between mb-2">
                        <span>Tạm tính ({products.length} sản phẩm)</span>
                        <strong>{formatVND(totalAmount)}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-2 text-success">
                        <span>Giảm giá</span>
                        <strong>-{formatVND(totalDiscount)}</strong>
                      </div>
                      <div className="d-flex justify-content-between mb-3">
                        <span>Phí vận chuyển</span>
                        <strong>{formatVND(deliveryCharge)}</strong>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between text-danger fw-bold fs-4">
                        <span>Tổng cộng</span>
                        <span>{formatVND(finalTotal)}</span>
                      </div>

                      <div className="mt-4">
                        <h6>Phương thức thanh toán</h6>
                        <div className="form-check">
                          <input className="form-check-input" type="radio" id="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                          <label className="form-check-label" htmlFor="cod">Thanh toán khi nhận hàng (COD)</label>
                        </div>
                        <div className="form-check mt-2">
                          <input className="form-check-input" type="radio" id="bank" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} />
                          <label className="form-check-label" htmlFor="bank">Chuyển khoản ngân hàng</label>
                        </div>
                      </div>

                      <button
                        onClick={handleCheckout}
                        disabled={loading || products.length === 0}
                        className="btn btn-danger btn-lg w-100 mt-4 rounded-pill shadow"
                      >
                        {loading ? <> <span className="spinner-border spinner-border-sm me-2"></span> ĐANG XỬ LÝ... </> : "HOÀN TẤT ĐẶT HÀNG"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}