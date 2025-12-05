/* eslint-disable no-unused-vars */



// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
// import "../../assets/css/style.css";
// import "../../assets/css/custom.css";
// import "../../assets/css/cart.css";

// // API ĐỊA CHỈ VIỆT NAM CHUẨN NHẤT (63 tỉnh + quận + phường)
// const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// export default function MainProduct() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // THÔNG TIN GIAO HÀNG
//   const [shippingInfo, setShippingInfo] = useState({
//     fullName: "",
//     phone: "",
//     province: "",      // tên tỉnh
//     provinceCode: "",  // Id tỉnh
//     district: "",
//     districtCode: "",
//     ward: "",
//     wardCode: "",
//     detailAddress: "", // số nhà, tên đường
//   });

//   const [paymentMethod, setPaymentMethod] = useState("cod");

//   // DỮ LIỆU ĐỊA CHỈ
//   const [provinces, setProvinces] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [wards, setWards] = useState([]);

//   // Load danh sách tỉnh/thành khi mở trang
//   useEffect(() => {
//     axios.get(PROVINCES_API)
//       .then(res => setProvinces(res.data))
//       .catch(() => alert("Không tải được danh sách tỉnh/thành! Vui lòng kiểm tra mạng."));
//   }, []);

//   // Khi chọn tỉnh → load quận/huyện
//   useEffect(() => {
//     if (shippingInfo.provinceCode && provinces.length > 0) {
//       const selected = provinces.find(p => p.Id === shippingInfo.provinceCode);
//       setDistricts(selected?.Districts || []);
//       setWards([]);
//       setShippingInfo(prev => ({
//         ...prev,
//         district: "", districtCode: "", ward: "", wardCode: ""
//       }));
//     }
//   }, [shippingInfo.provinceCode, provinces]);

//   // Khi chọn quận → load phường/xã
//   useEffect(() => {
//     if (shippingInfo.districtCode && districts.length > 0) {
//       const selected = districts.find(d => d.Id === shippingInfo.districtCode);
//       setWards(selected?.Wards || []);
//       setShippingInfo(prev => ({ ...prev, ward: "", wardCode: "" }));
//     }
//   }, [shippingInfo.districtCode, districts]);

//   const handleChangeShipping = (field, value) => {
//     setShippingInfo(prev => ({ ...prev, [field]: value }));
//   };

//   const formatVND = (value) => {
//     const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
//     return num.toLocaleString("vi-VN") + "₫";
//   };

//   // CHECK TOKEN
//   const checkAndGetToken = () => {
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
//       } catch {}
//     }
//     return null;
//   };

//   // Load giỏ hàng
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem("cart");
//       if (saved) {
//         const parsed = JSON.parse(saved);
//         setProducts(Array.isArray(parsed) ? parsed.map(p => ({ ...p, qty: p.qty || 1 })) : []);
//       }
//     } catch (e) {
//       console.error("Lỗi load giỏ hàng:", e);
//     }
//   }, []);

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
//     if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.provinceCode || !shippingInfo.districtCode || !shippingInfo.wardCode || !shippingInfo.detailAddress) {
//       alert("Vui lòng nhập đầy đủ thông tin nhận hàng!");
//       return;
//     }
//     if (products.length === 0) return alert("Giỏ hàng trống!");

//     const token = checkAndGetToken();
//     if (!token) {
//       alert("Bạn chưa đăng nhập!");
//       window.location.href = "/dang-nhap";
//       return;
//     }

//     setLoading(true);

//     const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

//     try {
//       await axios.post("http://localhost:5000/api/admindonhang", {
//         items: products.map(p => ({
//           product: p.productId || p.id || p._id,
//           soLuong: p.qty || 1
//         })),
//         phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
//         ghiChu: "Đặt hàng từ website",
//         diaChiGiaoHang: {
//           hoTen: shippingInfo.fullName.trim(),
//           soDienThoai: shippingInfo.phone.trim(),
//           diaChiChiTiet: fullAddress.trim()
//         }
//       }, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       alert("Đặt hàng thành công! Cảm ơn quý khách");
//       localStorage.removeItem("cart");
//       window.dispatchEvent(new Event("cartUpdated"));
//       window.location.href = "/don-hang-cua-toi";
//     } catch (err) {
//       alert(err.response?.data?.message || "Đặt hàng thất bại!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="cart-page">
//       <div className="product-cart">
//         <section className="mt-5 mb-5">
//           <div className="container">
//             <div className="row">

//               {/* GIỎ HÀNG */}
//               <div className="col-lg-8 mb-5">
//                 <div className="card">
//                   <div className="card-header bg-white px-4">
//                     <h1>Giỏ hàng ({products.length})</h1>
//                   </div>
//                   <div className="card-body p-0 cart-list">
//                     {products.length === 0 ? (
//                       <p className="p-3 text-center">Giỏ hàng của bạn đang trống.</p>
//                     ) : (
//                       products.map(product => (
//                         <div className="cart-item border-bottom py-3" key={product.id}>
//                           <div className="d-flex align-items-start">
//                             <div className="cart-img">
//                               <img src={product.img} alt={product.name} className="img-fluid" style={{ maxWidth: "100px", borderRadius: "8px" }} />
//                             </div>
//                             <div className="px-2 flex-grow-1">
//                               <p className="p-title mb-1">{product.name}</p>
//                               <p className="text-muted mb-1">
//                                 Màu: <strong>{product.color || "Không chọn"}</strong> | Dung lượng: <strong>{product.storage || "Không chọn"}</strong>
//                               </p>
//                               <div className="d-flex align-items-center mt-2">
//                                 <span className="p-price me-2">{formatVND(product.price)}</span>
//                                 {product.originalPrice > product.price && (
//                                   <>
//                                     <span className="text-muted p-discount me-2"><s>{formatVND(product.originalPrice)}</s></span>
//                                     <span className="text-success p-off">
//                                       -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
//                                     </span>
//                                   </>
//                                 )}
//                               </div>
//                               <div className="d-flex align-items-center mt-3">
//                                 <div className="qty-container d-flex align-items-center">
//                                   <button className="qty-btn-minus btn btn-outline-secondary btn-sm" onClick={() => changeQty(product.id, -1)}>
//                                     <i className="bi bi-dash"></i>
//                                   </button>
//                                   <input type="number" value={product.qty} className="input-qty form-control form-control-sm mx-2" style={{ width: "60px" }} readOnly />
//                                   <button className="qty-btn-plus btn btn-outline-secondary btn-sm" onClick={() => changeQty(product.id, 1)}>
//                                     <i className="bi bi-plus"></i>
//                                   </button>
//                                 </div>
//                                 <div className="mx-3 remove-item">
//                                   <a href="#" className="text-muted" onClick={(e) => { e.preventDefault(); removeItem(product.id); }}>
//                                     <i className="bi bi-trash"></i> Xoá
//                                   </a>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* THÔNG TIN NHẬN HÀNG – ĐÃ HOÀN THIỆN 4 DROPDOWN */}
//               <div className="col-lg-4">
//                 <div className="card ship-card">
//                   <div className="ship-header d-flex align-items-center">
//                     <div className="ship-header-icon me-2"><i className="bi bi-geo-alt"></i></div>
//                     <div>
//                       <div className="ship-header-title">Thông tin nhận hàng</div>
//                       <div className="ship-header-subtitle">Chọn chính xác để giao nhanh hơn</div>
//                     </div>
//                   </div>

//                   <div className="ship-body">
//                     <div className="row g-2 mb-3">
//                       <div className="col-md-6">
//                         <label className="form-label ship-label">Họ tên</label>
//                         <div className="ship-input-wrap">
//                           <span className="ship-input-icon"><i className="bi bi-person"></i></span>
//                           <input type="text" className="form-control form-control-sm ship-input" placeholder="Nguyễn Văn A" value={shippingInfo.fullName} onChange={e => handleChangeShipping("fullName", e.target.value)} />
//                         </div>
//                       </div>
//                       <div className="col-md-6">
//                         <label className="form-label ship-label">Điện thoại</label>
//                         <div className="ship-input-wrap">
//                           <span className="ship-input-icon"><i className="bi bi-telephone"></i></span>
//                           <input type="tel" className="form-control form-control-sm ship-input" placeholder="09xx xxx xxx" value={shippingInfo.phone} onChange={e => handleChangeShipping("phone", e.target.value)} />
//                         </div>
//                       </div>
//                     </div>

//                     {/* TỈNH/THÀNH PHỐ */}
//                     <div className="mb-2">
//                       <label className="form-label ship-label">Tỉnh/Thành phố *</label>
//                       <select
//                         className="form-select form-select-sm"
//                         value={shippingInfo.provinceCode}
//                         onChange={(e) => {
//                           const selected = provinces.find(p => p.Id === e.target.value);
//                           handleChangeShipping("provinceCode", e.target.value);
//                           handleChangeShipping("province", selected?.Name || "");
//                         }}
//                       >
//                         <option value="">Chọn Tỉnh/Thành phố</option>
//                         {provinces.map(p => (
//                           <option key={p.Id} value={p.Id}>{p.Name}</option>
//                         ))}
//                       </select>
//                     </div>

//                     {/* QUẬN/HUYỆN */}
//                     <div className="mb-2">
//                       <label className="form-label ship-label">Quận/Huyện *</label>
//                       <select
//                         className="form-select form-select-sm"
//                         value={shippingInfo.districtCode}
//                         onChange={(e) => {
//                           const selected = districts.find(d => d.Id === e.target.value);
//                           handleChangeShipping("districtCode", e.target.value);
//                           handleChangeShipping("district", selected?.Name || "");
//                         }}
//                         disabled={!shippingInfo.provinceCode}
//                       >
//                         <option value="">Chọn Quận/Huyện</option>
//                         {districts.map(d => (
//                           <option key={d.Id} value={d.Id}>{d.Name}</option>
//                         ))}
//                       </select>
//                     </div>

//                     {/* PHƯỜNG/XÃ */}
//                     <div className="mb-2">
//                       <label className="form-label ship-label">Phường/Xã *</label>
//                       <select
//                         className="form-select form-select-sm"
//                         value={shippingInfo.wardCode}
//                         onChange={(e) => {
//                           const selected = wards.find(w => w.Id === e.target.value);
//                           handleChangeShipping("wardCode", e.target.value);
//                           handleChangeShipping("ward", selected?.Name || "");
//                         }}
//                         disabled={!shippingInfo.districtCode}
//                       >
//                         <option value="">Chọn Phường/Xã</option>
//                         {wards.map(w => (
//                           <option key={w.Id} value={w.Id}>{w.Name}</option>
//                         ))}
//                       </select>
//                     </div>

//                     {/* SỐ NHÀ, TÊN ĐƯỜNG */}
//                     <div className="mb-1">
//                       <label className="form-label ship-label">Số nhà, tên đường *</label>
//                       <div className="ship-input-wrap">
//                         <span className="ship-input-icon"><i className="bi bi-house"></i></span>
//                         <input
//                           type="text"
//                           className="form-control form-control-sm ship-input"
//                           placeholder="Ví dụ: 123 Đường Lê Lợi"
//                           value={shippingInfo.detailAddress}
//                           onChange={e => handleChangeShipping("detailAddress", e.target.value)}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* CHI TIẾT THANH TOÁN */}
//                 <div className="card bg-white mt-3">
//                   <div className="card-header bg-white px-4"><h2>Chi tiết thanh toán</h2></div>
//                   <div className="card-body p-0">
//                     <div className="px-4 py-3">
//                       <div className="d-flex justify-content-between"><span>Tạm tính ({products.length} sp)</span><span>{formatVND(totalAmount)}</span></div>
//                       <div className="d-flex justify-content-between mt-2"><span>Giảm giá</span><span className="text-danger">-{formatVND(totalDiscount)}</span></div>
//                       <div className="d-flex justify-content-between mt-2"><span>Phí vận chuyển</span><span>{formatVND(deliveryCharge)}</span></div>
//                       <div className="d-flex justify-content-between mt-3 border-top pt-2 fw-bold text-danger fs-5">
//                         <span>Tổng cộng</span><span>{formatVND(finalTotal)}</span>
//                       </div>

//                       <div className="mt-3 border-top pt-3">
//                         <div className="fw-semibold mb-2">Phương thức thanh toán</div>
//                         <div className="form-check">
//                           <input className="form-check-input" type="radio" id="payment-cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
//                           <label className="form-check-label" htmlFor="payment-cod">Thanh toán khi nhận hàng (COD)</label>
//                         </div>
//                         <div className="form-check mt-1">
//                           <input className="form-check-input" type="radio" id="payment-bank" checked={paymentMethod === "bank"} onChange={() => setPaymentMethod("bank")} />
//                           <label className="form-check-label" htmlFor="payment-bank">Chuyển khoản ngân hàng</label>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-3 promo-code-section">
//                   <form className="card p-2" onSubmit={e => e.preventDefault()}>
//                     <div className="input-group">
//                       <input type="text" className="form-control" placeholder="Nhập mã giảm giá" />
//                       <button type="submit" className="btn btn-secondary">Áp dụng</button>
//                     </div>
//                   </form>
//                 </div>

//                 <div className="checkout-btn mt-4">
//                   <button onClick={handleCheckout} disabled={loading} className="btn btn-primary btn-lg w-100">
//                     {loading ? "ĐANG XỬ LÝ..." : "HOÀN TẤT ĐẶT HÀNG"}
//                   </button>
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
import axios from "axios";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/css/style.css";
import "../../assets/css/custom.css";
import "../../assets/css/cart.css";

// API địa chỉ Việt Nam chuẩn nhất
const PROVINCES_API = "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

export default function MainProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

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

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  // Load tỉnh/thành khi mở trang
  useEffect(() => {
    axios
      .get(PROVINCES_API)
      .then((res) => setProvinces(res.data))
      .catch(() => alert("Không tải được danh sách tỉnh/thành! Vui lòng kiểm tra mạng."));
  }, []);

  // Khi chọn tỉnh → load quận/huyện
  useEffect(() => {
    if (shippingInfo.provinceCode && provinces.length > 0) {
      const selected = provinces.find((p) => p.Id === shippingInfo.provinceCode);
      setDistricts(selected?.Districts || []);
      setWards([]);
      setShippingInfo((prev) => ({
        ...prev,
        district: "",
        districtCode: "",
        ward: "",
        wardCode: "",
      }));
    }
  }, [shippingInfo.provinceCode, provinces]);

  // Khi chọn quận → load phường/xã
  useEffect(() => {
    if (shippingInfo.districtCode && districts.length > 0) {
      const selected = districts.find((d) => d.Id === shippingInfo.districtCode);
      setWards(selected?.Wards || []);
      setShippingInfo((prev) => ({ ...prev, ward: "", wardCode: "" }));
    }
  }, [shippingInfo.districtCode, districts]);

  const handleChangeShipping = (field, value) => {
    setShippingInfo((prev) => ({ ...prev, [field]: value }));
  };

  const formatVND = (value) => {
    const num = typeof value === "string" ? parseInt(value.replace(/[^0-9]/g, ""), 10) : Number(value || 0);
    return num.toLocaleString("vi-VN") + "₫";
  };

  const checkAndGetToken = () => {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const val = localStorage.getItem(key);
      if (!val) continue;
      if (val.startsWith("eyJ") && val.includes(".")) return val;
      try {
        const parsed = JSON.parse(val);
        if (parsed.token?.startsWith("eyJ")) return parsed.token;
        if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
      } catch (e) {
        // ignore
      }
    }
    return null;
  };

  // Load giỏ hàng
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        setProducts(Array.isArray(parsed) ? parsed.map((p) => ({ ...p, qty: p.qty || 1 })) : []);
      }
    } catch (e) {
      console.error("Lỗi load giỏ hàng:", e);
    }
  }, []);

  const updateCart = (updater) => {
    setProducts((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater || [];
      const normalized = next.map((item) => ({ ...item, qty: Math.max(1, item.qty || 1) }));
      localStorage.setItem("cart", JSON.stringify(normalized));
      window.dispatchEvent(new Event("cartUpdated"));
      return normalized;
    });
  };

  const changeQty = (id, delta) =>
    updateCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, (p.qty || 1) + delta) } : p)));

  const removeItem = (id) => updateCart((prev) => prev.filter((p) => p.id !== id));

  const totalAmount = products.reduce((sum, p) => sum + (p.price || 0) * (p.qty || 1), 0);
  const totalDiscount = products.reduce((sum, p) => {
    const origin = p.originalPrice || p.price || 0;
    return sum + Math.max(0, (origin - (p.price || 0)) * (p.qty || 1));
  }, 0);
  const deliveryCharge = 40000;
  const finalTotal = totalAmount + deliveryCharge;

  const handleCheckout = async () => {
    if (
      !shippingInfo.fullName ||
      !shippingInfo.phone ||
      !shippingInfo.provinceCode ||
      !shippingInfo.districtCode ||
      !shippingInfo.wardCode ||
      !shippingInfo.detailAddress
    ) {
      alert("Vui lòng nhập đầy đủ thông tin nhận hàng!");
      return;
    }
    if (products.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    const token = checkAndGetToken();
    if (!token) {
      alert("Bạn chưa đăng nhập!");
      window.location.href = "/dang-nhap";
      return;
    }

    setLoading(true);

    const fullAddress = `${shippingInfo.detailAddress}, ${shippingInfo.ward}, ${shippingInfo.district}, ${shippingInfo.province}`;

    try {
      await axios.post(
        "http://localhost:5000/api/admindonhang",
        {
          items: products.map((p) => ({
            product: p.productId || p.id || p._id,
            soLuong: p.qty || 1,
          })),
          phuongThucThanhToan: paymentMethod === "cod" ? "cod" : "chuyen-khoan",
          ghiChu: "Đặt hàng từ website",
          diaChiGiaoHang: {
            hoTen: shippingInfo.fullName.trim(),
            soDienThoai: shippingInfo.phone.trim(),
            diaChiChiTiet: fullAddress.trim(),
          },
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Thành công → hiện popup + chuyển trang
      setShowSuccessModal(true);
      localStorage.removeItem("cart");
      window.dispatchEvent(new Event("cartUpdated"));

      setTimeout(() => {
        window.location.href = "/";
      }, 3000);
    } catch (err) {
      alert(err.response?.data?.message || "Đặt hàng thất bại! Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* POPUP THÀNH CÔNG */}
      {showSuccessModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.8)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg">
              <div className="modal-body text-center py-5 px-4">
                <div className="mb-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "80px" }}></i>
                </div>
                <h2 className="fw-bold text-success mb-3">ĐẶT HÀNG THÀNH CÔNG!</h2>
                <p className="text-muted fs-5 mb-2">
                  Cảm ơn quý khách đã tin tưởng mua sắm tại cửa hàng chúng tôi
                </p>
                <p className="text-primary mb-4">
                  Đang chuyển về trang chủ trong <strong>3</strong> giây...
                </p>
                <button className="btn btn-success btn-lg px-5" onClick={() => (window.location.href = "/")}>
                  Về trang chủ ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="cart-page">
        <div className="product-cart">
          <section className="mt-5 mb-5">
            <div className="container">
              <div className="row">
                {/* GIỎ HÀNG */}
                <div className="col-lg-8 mb-5">
                  <div className="card">
                    <div className="card-header bg-white px-4">
                      <h1>Giỏ hàng ({products.length})</h1>
                    </div>
                    <div className="card-body p-0 cart-list">
                      {products.length === 0 ? (
                        <p className="p-3 text-center">Giỏ hàng của bạn đang trống.</p>
                      ) : (
                        products.map((product) => (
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
                                <p className="text-muted mb-1">
                                  Màu: <strong>{product.color || "Không chọn"}</strong> | Dung lượng:{" "}
                                  <strong>{product.storage || "Không chọn"}</strong>
                                </p>
                                <div className="d-flex align-items-center mt-2">
                                  <span className="p-price me-2">{formatVND(product.price)}</span>
                                  {product.originalPrice > product.price && (
                                    <>
                                      <span className="text-muted p-discount me-2">
                                        <s>{formatVND(product.originalPrice)}</s>
                                      </span>
                                      <span className="text-success p-off">
                                        -
                                        {Math.round(
                                          ((product.originalPrice - product.price) / product.originalPrice) * 100
                                        )}
                                        %
                                      </span>
                                    </>
                                  )}
                                </div>
                                <div className="d-flex align-items-center mt-3">
                                  <div className="qty-container d-flex align-items-center">
                                    <button
                                      className="qty-btn-minus btn btn-outline-secondary btn-sm"
                                      onClick={() => changeQty(product.id, -1)}
                                    >
                                      <i className="bi bi-dash"></i>
                                    </button>
                                    <input
                                      type="number"
                                      value={product.qty}
                                      className="input-qty form-control form-control-sm mx-2"
                                      style={{ width: "60px" }}
                                      readOnly
                                    />
                                    <button
                                      className="qty-btn-plus btn btn-outline-secondary btn-sm"
                                      onClick={() => changeQty(product.id, 1)}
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
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* THÔNG TIN NHẬN HÀNG + THANH TOÁN */}
                <div className="col-lg-4">
                  <div className="card ship-card">
                    <div className="ship-header d-flex align-items-center">
                      <div className="ship-header-icon me-2">
                        <i className="bi bi-geo-alt"></i>
                      </div>
                      <div>
                        <div className="ship-header-title">Thông tin nhận hàng</div>
                        <div className="ship-header-subtitle">Chọn chính xác để giao nhanh hơn</div>
                      </div>
                    </div>

                    <div className="ship-body">
                      <div className="row g-2 mb-3">
                        <div className="col-md-6">
                          <label className="form-label ship-label">Họ tên</label>
                          <div className="ship-input-wrap">
                            <span className="ship-input-icon">
                              <i className="bi bi-person"></i>
                            </span>
                            <input
                              type="text"
                              className="form-control form-control-sm ship-input"
                              placeholder="Nguyễn Văn A"
                              value={shippingInfo.fullName}
                              onChange={(e) => handleChangeShipping("fullName", e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label ship-label">Điện thoại</label>
                          <div className="ship-input-wrap">
                            <span className="ship-input-icon">
                              <i className="bi bi-telephone"></i>
                            </span>
                            <input
                              type="tel"
                              className="form-control form-control-sm ship-input"
                              placeholder="09xx xxx xxx"
                              value={shippingInfo.phone}
                              onChange={(e) => handleChangeShipping("phone", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      {/* TỈNH/THÀNH PHỐ */}
                      <div className="mb-2">
                        <label className="form-label ship-label">Tỉnh/Thành phố *</label>
                        <select
                          className="form-select form-select-sm"
                          value={shippingInfo.provinceCode}
                          onChange={(e) => {
                            const selected = provinces.find((p) => p.Id === e.target.value);
                            handleChangeShipping("provinceCode", e.target.value);
                            handleChangeShipping("province", selected?.Name || "");
                          }}
                        >
                          <option value="">Chọn Tỉnh/Thành phố</option>
                          {provinces.map((p) => (
                            <option key={p.Id} value={p.Id}>
                              {p.Name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* QUẬN/HUYỆN */}
                      <div className="mb-2">
                        <label className="form-label ship-label">Quận/Huyện *</label>
                        <select
                          className="form-select form-select-sm"
                          value={shippingInfo.districtCode}
                          onChange={(e) => {
                            const selected = districts.find((d) => d.Id === e.target.value);
                            handleChangeShipping("districtCode", e.target.value);
                            handleChangeShipping("district", selected?.Name || "");
                          }}
                          disabled={!shippingInfo.provinceCode}
                        >
                          <option value="">Chọn Quận/Huyện</option>
                          {districts.map((d) => (
                            <option key={d.Id} value={d.Id}>
                              {d.Name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* PHƯỜNG/XÃ */}
                      <div className="mb-2">
                        <label className="form-label ship-label">Phường/Xã *</label>
                        <select
                          className="form-select form-select-sm"
                          value={shippingInfo.wardCode}
                          onChange={(e) => {
                            const selected = wards.find((w) => w.Id === e.target.value);
                            handleChangeShipping("wardCode", e.target.value);
                            handleChangeShipping("ward", selected?.Name || "");
                          }}
                          disabled={!shippingInfo.districtCode}
                        >
                          <option value="">Chọn Phường/Xã</option>
                          {wards.map((w) => (
                            <option key={w.Id} value={w.Id}>
                              {w.Name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* SỐ NHÀ, TÊN ĐƯỜNG */}
                      <div className="mb-1">
                        <label className="form-label ship-label">Số nhà, tên đường *</label>
                        <div className="ship-input-wrap">
                          <span className="ship-input-icon">
                            <i className="bi bi-house"></i>
                          </span>
                          <input
                            type="text"
                            className="form-control form-control-sm ship-input"
                            placeholder="Ví dụ: 123 Đường Lê Lợi"
                            value={shippingInfo.detailAddress}
                            onChange={(e) => handleChangeShipping("detailAddress", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CHI TIẾT THANH TOÁN */}
                  <div className="card bg-white mt-3">
                    <div className="card-header bg-white px-4">
                      <h2>Chi tiết thanh toán</h2>
                    </div>
                    <div className="card-body p-0">
                      <div className="px-4 py-3">
                        <div className="d-flex justify-content-between">
                          <span>Tạm tính ({products.length} sp)</span>
                          <span>{formatVND(totalAmount)}</span>
                        </div>
                        <div className="d-flex justify-content-between mt-2">
                          <span>Giảm giá</span>
                          <span className="text-danger">-{formatVND(totalDiscount)}</span>
                        </div>
                        <div className="d-flex justify-content-between mt-2">
                          <span>Phí vận chuyển</span>
                          <span>{formatVND(deliveryCharge)}</span>
                        </div>
                        <div className="d-flex justify-content-between mt-3 border-top pt-2 fw-bold text-danger fs-5">
                          <span>Tổng cộng</span>
                          <span>{formatVND(finalTotal)}</span>
                        </div>

                        <div className="mt-3 border-top pt-3">
                          <div className="fw-semibold mb-2">Phương thức thanh toán</div>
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
                          <div className="form-check mt-1">
                            <input
                              className="form-check-input"
                              type="radio"
                              id="bank"
                              checked={paymentMethod === "bank"}
                              onChange={() => setPaymentMethod("bank")}
                            />
                            <label className="form-check-label" htmlFor="bank">
                              Chuyển khoản ngân hàng
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 promo-code-section">
                    <form className="card p-2" onSubmit={(e) => e.preventDefault()}>
                      <div className="input-group">
                        <input type="text" className="form-control" placeholder="Nhập mã giảm giá" />
                        <button type="submit" className="btn btn-secondary">
                          Áp dụng
                        </button>
                      </div>
                    </form>
                  </div>

                  <div className="checkout-btn mt-4">
                    <button onClick={handleCheckout} disabled={loading} className="btn btn-primary btn-lg w-100">
                      {loading ? "ĐANG XỬ LÝ..." : "HOÀN TẤT ĐẶT HÀNG"}
                    </button>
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