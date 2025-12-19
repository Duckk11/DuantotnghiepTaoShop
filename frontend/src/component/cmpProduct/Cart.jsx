

// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // ← ĐÃ THÊM ĐỂ SỬ DỤNG NAVIGATE
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css";
// import "../../assets/css/cart.css";

// const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// export default function MainProduct() {
//   const navigate = useNavigate(); // ← KHAI BÁO NAVIGATE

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

//   // Popup thành công cho COD
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);
//   const [successOrderInfo, setSuccessOrderInfo] = useState(null);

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
//       } catch (e) {
//         console.error(e);
//       }
//     }
//   }, []);

//   // Load thông tin địa chỉ từ user
//   useEffect(() => {
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) {
//       window.location.href = "/login";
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

//           if (u.address) {
//             const addr = u.address.trim();
//             const parts = addr.split(",").map(s => s.trim());

//             let province = "", district = "", ward = "", detailAddress = "";

//             if (parts.length >= 1) province = parts[parts.length - 1];
//             if (parts.length >= 2) district = parts[parts.length - 2];
//             if (parts.length >= 3) ward = parts[parts.length - 3];
//             if (parts.length >= 4) detailAddress = parts.slice(0, parts.length - 3).join(", ");

//             const foundProvince = provinces.find(p =>
//               p.Name.toLowerCase().includes(province.toLowerCase()) ||
//               province.toLowerCase().includes(p.NameWithType?.toLowerCase())
//             );

//             setShippingInfo({
//               fullName: u.name || u.hoTen || "",
//               phone: u.phoneNumber || u.soDienThoai || "",
//               detailAddress,
//               ward,
//               district,
//               province,
//               provinceCode: foundProvince?.Id || "",
//             });
//           } else {
//             setShippingInfo({
//               fullName: u.name || u.hoTen || "",
//               phone: u.phoneNumber || u.soDienThoai || "",
//               detailAddress: "",
//               ward: "",
//               district: "",
//               province: "",
//               provinceCode: "",
//             });
//           }
//         }
//       } catch (err) {
//         console.error("Lỗi load user:", err);
//       }
//     };

//     fetchUser();
//   }, [provinces]);

//   // Load quận/huyện và phường/xã
//   useEffect(() => {
//     if (provinces.length === 0 || !shippingInfo.provinceCode) return;

//     const province = provinces.find(p => p.Id === shippingInfo.provinceCode);
//     if (province) {
//       setDistricts(province.Districts || []);

//       if (shippingInfo.province !== province.Name && shippingInfo.province !== province.NameWithType) {
//         setShippingInfo(prev => ({ ...prev, province: province.Name }));
//       }

//       if (shippingInfo.district && province.Districts) {
//         const foundDistrict = province.Districts.find(d =>
//           d.Name.toLowerCase().includes(shippingInfo.district.toLowerCase()) ||
//           shippingInfo.district.toLowerCase().includes(d.NameWithType?.toLowerCase())
//         );
//         if (foundDistrict && shippingInfo.districtCode !== foundDistrict.Id) {
//           setShippingInfo(prev => ({ ...prev, districtCode: foundDistrict.Id, district: foundDistrict.Name }));
//           setWards(foundDistrict.Wards || []);
//         }
//       }
//     }
//   }, [provinces, shippingInfo.provinceCode, shippingInfo.district]);

//   useEffect(() => {
//     if (!shippingInfo.districtCode || districts.length === 0) {
//       setWards([]);
//       return;
//     }
//     const district = districts.find(d => d.Id === shippingInfo.districtCode);
//     if (district) {
//       setWards(district.Wards || []);

//       if (shippingInfo.ward && district.Wards) {
//         const foundWard = district.Wards.find(w =>
//           w.Name.toLowerCase().includes(shippingInfo.ward.toLowerCase())
//         );
//         if (foundWard && shippingInfo.wardCode !== foundWard.Id) {
//           setShippingInfo(prev => ({ ...prev, wardCode: foundWard.Id, ward: foundWard.Name }));
//         }
//       }
//     }
//   }, [districts, shippingInfo.districtCode, shippingInfo.ward]);

//   // Xử lý chọn địa chỉ
//   const handleProvinceChange = (e) => {
//     const value = e.target.value;
//     const p = provinces.find(x => x.Id === value);
//     setShippingInfo(prev => ({
//       ...prev,
//       provinceCode: value,
//       province: p?.Name || "",
//       districtCode: "",
//       district: "",
//       wardCode: "",
//       ward: "",
//     }));
//     setDistricts(p?.Districts || []);
//     setWards([]);
//   };

//   const handleDistrictChange = (e) => {
//     const value = e.target.value;
//     const d = districts.find(x => x.Id === value);
//     setShippingInfo(prev => ({
//       ...prev,
//       districtCode: value,
//       district: d?.Name || "",
//       wardCode: "",
//       ward: "",
//     }));
//     setWards(d?.Wards || []);
//   };

//   const handleWardChange = (e) => {
//     const value = e.target.value;
//     const w = wards.find(x => x.Id === value);
//     setShippingInfo(prev => ({
//       ...prev,
//       wardCode: value,
//       ward: w?.Name || "",
//     }));
//   };

//   const handleChange = (field, value) => {
//     setShippingInfo(prev => ({ ...prev, [field]: value }));
//   };

//   // Quản lý giỏ hàng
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

//   // Xử lý đặt hàng
//   const handleCheckout = async () => {
//     if (products.length === 0) return alert("Giỏ hàng trống!");

//     if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
//       alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
//       return;
//     }

//     const token = getToken();
//     if (!token) {
//       alert("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại!");
//       window.location.href = "/login";
//       return;
//     }

//     setLoading(true);

//     const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/admindonhang",
//         {
//           items: products.map(p => ({
//             product: p.productId || p.id || p._id,
//             soLuong: p.qty || 1,
//             variant: p.variantId || null,
//           })),
//           phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "vnpay",
//           ghiChu: "Đặt hàng từ website",
//           diaChiGiaoHang: {
//             hoTen: shippingInfo.fullName,
//             soDienThoai: shippingInfo.phone,
//             diaChiChiTiet: fullAddress,
//           },
//           voucher: null,
//         },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const result = response.data;

//       if (!result.success) {
//         alert(result.message || "Đặt hàng thất bại!");
//         return;
//       }

//       if (paymentMethod === "cod") {
//         // Xóa giỏ hàng
//         localStorage.removeItem("cart");
//         window.dispatchEvent(new Event("cartUpdated"));

//         // Hiển thị popup thành công
//         setSuccessOrderInfo({
//           maDonHang: result.data.maDonHang || "Chưa có mã",
//           tongTien: finalTotal,
//           hoTen: shippingInfo.fullName,
//           diaChi: fullAddress,
//         });
//         setShowSuccessPopup(true);

//         // Tự động chuyển về trang chủ sau 8 giây
//         setTimeout(() => {
//           setShowSuccessPopup(false);
//           window.location.href = "/";
//         }, 8000);

//         return;
//       }

//       if (paymentMethod === "vnpay" && result.requiresOnlinePayment) {
//         localStorage.setItem("tempVNPayOrder", JSON.stringify(result.tempOrderInfo));
//         window.location.href = result.paymentUrl;
//       }
//     } catch (err) {
//       console.error("Lỗi đặt hàng:", err);
//       alert(err.response?.data?.message || "Đặt hàng thất bại! Vui lòng thử lại.");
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
//                         products.map(product => (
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
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, -1)}>-</button>
//                                       <input
//                                         type="text"
//                                         value={product.qty}
//                                         readOnly
//                                         className="form-control form-control-sm text-center border-0"
//                                         style={{ width: "50px" }}
//                                       />
//                                       <button className="btn btn-sm btn-light" onClick={() => changeQty(product.id, 1)}>+</button>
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

//                 {/* CỘT PHẢI */}
//                 <div className="col-lg-4">
//                   {/* THÔNG TIN NHẬN HÀNG */}
//                   <div className="card mb-3">
//                     <div className="card-header bg-white d-flex justify-content-between align-items-center">
//                       <h5 className="mb-0 d-flex align-items-center">Thông tin nhận hàng</h5>
//                       <button
//                         className="btn btn-sm btn-outline-primary"
//                         onClick={() => setIsEditingAddress(!isEditingAddress)}
//                       >
//                         {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
//                       </button>
//                     </div>

//                     <div className="card-body">
//                       {isEditingAddress ? (
//                         <>
//                           <div className="row g-2 mb-3">
//                             <div className="col-md-6">
//                               <label className="form-label">Họ tên</label>
//                               <input
//                                 type="text"
//                                 className="form-control form-control-sm"
//                                 value={shippingInfo.fullName}
//                                 onChange={e => handleChange("fullName", e.target.value)}
//                               />
//                             </div>
//                             <div className="col-md-6">
//                               <label className="form-label">Điện thoại</label>
//                               <input
//                                 type="tel"
//                                 className="form-control form-control-sm"
//                                 value={shippingInfo.phone}
//                                 onChange={e => handleChange("phone", e.target.value)}
//                               />
//                             </div>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Tỉnh/Thành phố</label>
//                             <select
//                               className="form-select form-select-sm"
//                               value={shippingInfo.provinceCode}
//                               onChange={handleProvinceChange}
//                             >
//                               <option value="">Chọn Tỉnh/Thành phố</option>
//                               {provinces.map(p => (
//                                 <option key={p.Id} value={p.Id}>
//                                   {p.Name}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Quận/Huyện</label>
//                             <select
//                               className="form-select form-select-sm"
//                               value={shippingInfo.districtCode}
//                               onChange={handleDistrictChange}
//                               disabled={!shippingInfo.provinceCode}
//                             >
//                               <option value="">Chọn Quận/Huyện</option>
//                               {districts.map(d => (
//                                 <option key={d.Id} value={d.Id}>
//                                   {d.Name}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>

//                           <div className="mb-2">
//                             <label className="form-label">Phường/Xã</label>
//                             <select
//                               className="form-select form-select-sm"
//                               value={shippingInfo.wardCode}
//                               onChange={handleWardChange}
//                               disabled={!shippingInfo.districtCode}
//                             >
//                               <option value="">Chọn Phường/Xã</option>
//                               {wards.map(w => (
//                                 <option key={w.Id} value={w.Id}>
//                                   {w.Name}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>

//                           <div className="mb-3">
//                             <label className="form-label">Số nhà, tên đường</label>
//                             <input
//                               type="text"
//                               className="form-control form-control-sm"
//                               value={shippingInfo.detailAddress}
//                               onChange={e => handleChange("detailAddress", e.target.value)}
//                             />
//                           </div>

//                           <button
//                             className="btn btn-primary btn-sm w-100"
//                             onClick={() => setIsEditingAddress(false)}
//                           >
//                             Lưu thông tin
//                           </button>
//                         </>
//                       ) : (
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

//                   {/* CHI TIẾT THANH TOÁN */}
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
//                             id="vnpay"
//                             checked={paymentMethod === "vnpay"}
//                             onChange={() => setPaymentMethod("vnpay")}
//                           />
//                           <label className="form-check-label" htmlFor="vnpay">
//                             Thanh toán qua VNPAY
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

//       {/* POPUP THÀNH CÔNG CHO COD */}
//       {showSuccessPopup && successOrderInfo && (
//         <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9999 }}>
//           <div className="bg-white rounded-4 shadow-lg p-4 text-center" style={{ maxWidth: "500px", width: "90%" }}>
//             <div className="mb-4">
//               <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "4rem" }}></i>
//             </div>
//             <h3 className="fw-bold text-success mb-3">ĐẶT HÀNG THÀNH CÔNG!</h3>
//             <p className="text-muted">Cảm ơn bạn đã mua sắm. Đơn hàng của bạn đã được ghi nhận.</p>

//             <div className="text-start mt-4 bg-light p-3 rounded">
//               <p className="mb-2"><strong>Mã đơn hàng:</strong> {successOrderInfo.maDonHang}</p>
//               <p className="mb-2"><strong>Tổng tiền:</strong> <span className="text-danger fw-bold">{formatVND(successOrderInfo.tongTien)}</span></p>
//               <p className="mb-2"><strong>Người nhận:</strong> {successOrderInfo.hoTen}</p>
//               <p className="mb-0"><strong>Giao đến:</strong> {successOrderInfo.diaChi}</p>
//             </div>

//           {/* === 2 BUTTON CÙNG HÀNG, CÂN ĐỐI === */}
//             <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
//               <button
//                 onClick={() => {
//                   setShowSuccessPopup(false);
//                   window.location.href = "/";
//                 }}
//                 className="btn btn-success btn-lg px-5 rounded-pill flex-fill flex-md-grow-0"
//                 style={{ minWidth: "180px" }}
//               >
//                 Về trang chủ
//               </button>
//               <button
//                 onClick={() => navigate("/profile")}
//                 className="btn btn-outline-success btn-lg px-5 rounded-pill flex-fill flex-md-grow-0"
//                 style={{ minWidth: "180px" }}
//               >
//                 Xem đơn hàng
//               </button>
//             </div>

//             <small className="text-muted d-block mt-3">
//               Popup sẽ tự đóng sau 8 giây...
//             </small>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }


/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/style.css";
import "../../assets/css/custom.css";
import "../../assets/css/cart.css";

const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

export default function MainProduct() {
  const navigate = useNavigate();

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

  // Popup thành công cho COD
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successOrderInfo, setSuccessOrderInfo] = useState(null);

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

  // Load và filter địa chỉ từ user.address (string) - TÁCH CHUẨN THỨ TỰ TỈNH → QUẬN → PHƯỜNG → SỐ NHÀ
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

          // Cập nhật họ tên + sđt
          setShippingInfo(prev => ({
            ...prev,
            fullName: u.name || "",
            phone: u.phoneNumber || "",
          }));

          // TÁCH ĐỊA CHỈ TỪ address string
          if (u.address && typeof u.address === "string") {
            const addr = u.address.trim();
            const parts = addr.split(",").map(s => s.trim());

            // Thứ tự: [0] Tỉnh, [1] Quận/Huyện, [2] Phường/Xã, [3] Số nhà
            const provinceName = parts[0] || "";
            const districtName = parts[1] || "";
            const wardName = parts[2] || "";
            const detailAddress = parts[3] || "";

            let provinceCode = "";
            let districtCode = "";
            let wardCode = "";

            // Tìm tỉnh/thành phố
            if (provinceName && provinces.length > 0) {
              const foundProvince = provinces.find(p =>
                p.Name.toLowerCase().includes(provinceName.toLowerCase())
              );

              if (foundProvince) {
                provinceCode = foundProvince.Id;

                // Tìm quận/huyện
                if (districtName && foundProvince.Districts) {
                  const foundDistrict = foundProvince.Districts.find(d =>
                    d.Name.toLowerCase().includes(districtName.toLowerCase())
                  );

                  if (foundDistrict) {
                    districtCode = foundDistrict.Id;

                    // Tìm phường/xã
                    if (wardName && foundDistrict.Wards) {
                      const foundWard = foundDistrict.Wards.find(w =>
                        w.Name.toLowerCase().includes(wardName.toLowerCase())
                      );

                      if (foundWard) {
                        wardCode = foundWard.Id;
                      }
                    }
                  }
                }
              }
            }

            setShippingInfo(prev => ({
              ...prev,
              detailAddress,
              ward: wardName,
              wardCode,
              district: districtName,
              districtCode,
              province: provinceName,
              provinceCode,
            }));
          } else {
            setShippingInfo(prev => ({
              ...prev,
              detailAddress: "",
              ward: "",
              wardCode: "",
              district: "",
              districtCode: "",
              province: "",
              provinceCode: "",
            }));
          }
        }
      } catch (err) {
        console.error("Lỗi load user:", err);
      }
    };

    fetchUser();
  }, [provinces]);

  // Cập nhật quận/huyện khi chọn tỉnh
  useEffect(() => {
    if (!shippingInfo.provinceCode || provinces.length === 0) {
      setDistricts([]);
      setWards([]);
      return;
    }
    const province = provinces.find(p => p.Id === shippingInfo.provinceCode);
    if (province) setDistricts(province.Districts || []);
  }, [shippingInfo.provinceCode, provinces]);

  // Cập nhật phường/xã khi chọn quận
  useEffect(() => {
    if (!shippingInfo.districtCode || districts.length === 0) {
      setWards([]);
      return;
    }
    const district = districts.find(d => d.Id === shippingInfo.districtCode);
    if (district) setWards(district.Wards || []);
  }, [shippingInfo.districtCode, districts]);

  // Xử lý chọn địa chỉ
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

  // Quản lý giỏ hàng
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

  // Xử lý đặt hàng
  const handleCheckout = async () => {
    if (products.length === 0) return alert("Giỏ hàng trống!");

    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    const token = getToken();
    if (!token) {
      alert("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại!");
      window.location.href = "/login";
      return;
    }

    setLoading(true);

    const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admindonhang",
        {
          items: products.map(p => ({
            product: p.productId || p.id || p._id,
            soLuong: p.qty || 1,
            variant: p.variantId || null,
          })),
          phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "vnpay",
          ghiChu: "Đặt hàng từ website",
          diaChiGiaoHang: {
            hoTen: shippingInfo.fullName,
            soDienThoai: shippingInfo.phone,
            diaChiChiTiet: fullAddress,
          },
          voucher: null,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const result = response.data;

      if (!result.success) {
        alert(result.message || "Đặt hàng thất bại!");
        return;
      }

      if (paymentMethod === "cod") {
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));

        setSuccessOrderInfo({
          maDonHang: result.data.maDonHang || "Chưa có mã",
          tongTien: finalTotal,
          hoTen: shippingInfo.fullName,
          diaChi: fullAddress,
        });
        setShowSuccessPopup(true);

        setTimeout(() => {
          setShowSuccessPopup(false);
          window.location.href = "/";
        }, 8000);

        return;
      }

      if (paymentMethod === "vnpay" && result.requiresOnlinePayment) {
        localStorage.setItem("tempVNPayOrder", JSON.stringify(result.tempOrderInfo));
        window.location.href = result.paymentUrl;
      }
    } catch (err) {
      console.error("Lỗi đặt hàng:", err);
      alert(err.response?.data?.message || "Đặt hàng thất bại! Vui lòng thử lại.");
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
                              <img
                                src={product.img || "/images/no-image.jpg"}
                                alt={product.name}
                                className="rounded"
                                style={{ width: "100px", height: "100px", objectFit: "cover" }}
                              />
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
                                      <input
                                        type="text"
                                        value={product.qty}
                                        readOnly
                                        className="form-control form-control-sm text-center border-0"
                                        style={{ width: "50px" }}
                                      />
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
                  {/* THÔNG TIN NHẬN HÀNG */}
                  <div className="card mb-3">
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                      <h5 className="mb-0 d-flex align-items-center">Thông tin nhận hàng</h5>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => setIsEditingAddress(!isEditingAddress)}
                      >
                        {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
                      </button>
                    </div>

                    <div className="card-body">
                      {isEditingAddress ? (
                        <>
                          <div className="row g-2 mb-3">
                            <div className="col-md-6">
                              <label className="form-label">Họ tên</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={shippingInfo.fullName}
                                onChange={e => handleChange("fullName", e.target.value)}
                              />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label">Điện thoại</label>
                              <input
                                type="tel"
                                className="form-control form-control-sm"
                                value={shippingInfo.phone}
                                onChange={e => handleChange("phone", e.target.value)}
                              />
                            </div>
                          </div>

                          {/* SỐ NHÀ ĐẦU TIÊN */}
                          <div className="mb-3">
                            <label className="form-label">Số nhà, tên đường</label>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              value={shippingInfo.detailAddress}
                              onChange={e => handleChange("detailAddress", e.target.value)}
                            />
                          </div>

                          {/* PHƯỜNG/XÃ */}
                          <div className="mb-2">
                            <label className="form-label">Phường/Xã</label>
                            <select
                              className="form-select form-select-sm"
                              value={shippingInfo.wardCode}
                              onChange={handleWardChange}
                              disabled={!shippingInfo.districtCode}
                            >
                              <option value="">Chọn Phường/Xã</option>
                              {wards.map(w => (
                                <option key={w.Id} value={w.Id}>
                                  {w.Name}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* QUẬN/HUYỆN */}
                          <div className="mb-2">
                            <label className="form-label">Quận/Huyện</label>
                            <select
                              className="form-select form-select-sm"
                              value={shippingInfo.districtCode}
                              onChange={handleDistrictChange}
                              disabled={!shippingInfo.provinceCode}
                            >
                              <option value="">Chọn Quận/Huyện</option>
                              {districts.map(d => (
                                <option key={d.Id} value={d.Id}>
                                  {d.Name}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* TỈNH/THÀNH PHỐ */}
                          <div className="mb-2">
                            <label className="form-label">Tỉnh/Thành phố</label>
                            <select
                              className="form-select form-select-sm"
                              value={shippingInfo.provinceCode}
                              onChange={handleProvinceChange}
                            >
                              <option value="">Chọn Tỉnh/Thành phố</option>
                              {provinces.map(p => (
                                <option key={p.Id} value={p.Id}>
                                  {p.Name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <button
                            className="btn btn-primary btn-sm w-100"
                            onClick={() => setIsEditingAddress(false)}
                          >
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
                          <input
                            className="form-check-input"
                            type="radio"
                            id="cod"
                            checked={paymentMethod === "cod"}
                            onChange={() => setPaymentMethod("cod")}
                          />
                          <label className="form-check-label" htmlFor="cod">
                            Thanh toán khi nhận hàng (COD)
                          </label>
                        </div>
                        <div className="form-check mt-2">
                          <input
                            className="form-check-input"
                            type="radio"
                            id="vnpay"
                            checked={paymentMethod === "vnpay"}
                            onChange={() => setPaymentMethod("vnpay")}
                          />
                          <label className="form-check-label" htmlFor="vnpay">
                            Thanh toán qua VNPAY
                          </label>
                        </div>
                      </div>

                      <button
                        onClick={handleCheckout}
                        disabled={loading || products.length === 0}
                        className="btn btn-danger btn-lg w-100 mt-4 rounded-pill shadow"
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            ĐANG XỬ LÝ...
                          </>
                        ) : (
                          "HOÀN TẤT ĐẶT HÀNG"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* POPUP THÀNH CÔNG CHO COD */}
      {showSuccessPopup && successOrderInfo && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 9999 }}>
          <div className="bg-white rounded-4 shadow-lg p-4 text-center" style={{ maxWidth: "500px", width: "90%" }}>
            <div className="mb-4">
              <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "4rem" }}></i>
            </div>
            <h3 className="fw-bold text-success mb-3">ĐẶT HÀNG THÀNH CÔNG!</h3>
            <p className="text-muted">Cảm ơn bạn đã mua sắm. Đơn hàng của bạn đã được ghi nhận.</p>

            <div className="text-start mt-4 bg-light p-3 rounded">
              <p className="mb-2"><strong>Mã đơn hàng:</strong> {successOrderInfo.maDonHang}</p>
              <p className="mb-2"><strong>Tổng tiền:</strong> <span className="text-danger fw-bold">{formatVND(successOrderInfo.tongTien)}</span></p>
              <p className="mb-2"><strong>Người nhận:</strong> {successOrderInfo.hoTen}</p>
              <p className="mb-0"><strong>Giao đến:</strong> {successOrderInfo.diaChi}</p>
            </div>

            <div className="mt-4 d-flex justify-content-center gap-3 flex-wrap">
              <button
                onClick={() => {
                  setShowSuccessPopup(false);
                  window.location.href = "/";
                }}
                className="btn btn-success btn-lg px-5 rounded-pill flex-fill flex-md-grow-0"
                style={{ minWidth: "180px" }}
              >
                Về trang chủ
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="btn btn-outline-success btn-lg px-5 rounded-pill flex-fill flex-md-grow-0"
                style={{ minWidth: "180px" }}
              >
                Xem đơn hàng
              </button>
            </div>

            <small className="text-muted d-block mt-3">
              Popup sẽ tự đóng sau 8 giây...
            </small>
          </div>
        </div>
      )}
    </>
  );
}