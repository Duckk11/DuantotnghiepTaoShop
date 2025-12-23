// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const TOP_OFFSET = 190;
// const ORDERS_PER_PAGE = 10;

// // ==== HELPER FORMAT ==========================
// const formatCurrency = (value) => {
//   if (value === null || value === undefined) return "0";
//   const num = Number(value);
//   if (Number.isNaN(num)) return String(value);
//   return num.toLocaleString("vi-VN");
// };

// const formatDateTime = (value) => {
//   if (!value) return "";
//   const d = new Date(value);
//   if (Number.isNaN(d.getTime())) return String(value);
//   return d.toLocaleString("vi-VN");
// };

// const mapOrderStatus = (trangThai) => {
//   if (!trangThai) return "";
//   const s = trangThai.toLowerCase();
//   if (s.includes("hoan-thanh")) return "Hoàn thành";
//   if (s.includes("da-xac-nhan")) return "Đã xác nhận";
//   if (s.includes("dang-chuan-bi")) return "Đang chuẩn bị";
//   if (s.includes("dang-giao")) return "Đang giao";
//   if (s.includes("cho-xac-nhan")) return "Chờ xác nhận";
//   if (s.includes("huy")) return "Đã huỷ";
//   return trangThai;
// };

// const mapPaymentStatus = (trangThaiThanhToan) => {
//   if (!trangThaiThanhToan) return "";
//   const s = trangThaiThanhToan.toLowerCase();
//   if (s.includes("da-thanh-toan")) return "Đã thanh toán";
//   if (s.includes("chua-thanh-toan")) return "Chưa thanh toán";
//   if (s.includes("cho-xac-nhan")) return "Chờ xác nhận chuyển khoản";
//   if (s.includes("hoan-tien")) return "Đã hoàn tiền";
//   return trangThaiThanhToan;
// };

// const normalizeOrder = (raw) => {
//   const id = raw._id;
//   const code = raw.maDonHang || id;
//   const userId = typeof raw.user === "string" ? raw.user : raw.user?._id || "";
//   const total = raw.tongTien || 0;
//   const statusLabel = mapOrderStatus(raw.trangThai);
//   const paymentStatusLabel = mapPaymentStatus(
//     raw.trangThaiThanhToan || raw.thanhToan
//   );
//   const orderDate = formatDateTime(raw.createdAt);
//   const items = (raw.items || []).map((item, idx) => ({
//     name:
//       item.tenSanPham || item.name || item.productName || `Sản phẩm ${idx + 1}`,
//     qty: item.soLuong || 1,
//     price: item.giaBan || item.price || 0,
//     lineTotal:
//       item.thanhTien || (item.giaBan || item.price || 0) * (item.soLuong || 1),
//   }));
//   return {
//     raw,
//     id,
//     code,
//     userId,
//     total,
//     status: statusLabel,
//     statusRaw: raw.trangThai,
//     paymentStatus: paymentStatusLabel,
//     paymentStatusRaw: raw.trangThaiThanhToan || raw.thanhToan,
//     orderDate,
//     items,
//   };
// };

// // API tỉnh thành
// const PROVINCES_API =
//   "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

// const UserProfileForm = () => {
//   const [activeTab, setActiveTab] = useState("profile");
//   const [loading, setLoading] = useState(true);
//   const [isEditingAddress, setIsEditingAddress] = useState(false);

//   const [formData, setFormData] = useState({
//     lastName: "",
//     firstName: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//   });

//   const [addressData, setAddressData] = useState({
//     detailAddress: "",
//     ward: "",
//     wardCode: "",
//     district: "",
//     districtCode: "",
//     province: "",
//     provinceCode: "",
//   });

//   const [provinces, setProvinces] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [wards, setWards] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [expandedOrderId, setExpandedOrderId] = useState(null);
//   const [activeStatusTab, setActiveStatusTab] = useState("all");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [showCancelModal, setShowCancelModal] = useState(false);
//   const [orderToCancel, setOrderToCancel] = useState(null);
//   const [showSuccessToast, setShowSuccessToast] = useState(false);
//   const [cancelling, setCancelling] = useState(false); // ĐÃ THÊM DÒNG NÀY ĐỂ SỬA LỖI

//   // Load tỉnh thành
//   useEffect(() => {
//     fetch(PROVINCES_API)
//       .then((r) => r.json())
//       .then(setProvinces)
//       .catch(() => console.log("Không tải được danh sách tỉnh thành phố"));
//   }, []);

//   // Load user + orders + địa chỉ
//   useEffect(() => {
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) {
//       setLoading(false);
//       return;
//     }

//     const fetchUser = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5000/api/users/${localUser._id}`
//         );
//         const data = await res.json();
//         if (data.success && data.data) {
//           const u = data.data;
//           setFormData({
//             lastName: u.lastName || "",
//             firstName: u.firstName || "",
//             name: u.name || "",
//             email: u.email || "",
//             phoneNumber: u.phoneNumber || "",
//           });

//           if (
//             u.diaChiChiTiet ||
//             u.phuongXa ||
//             u.quanHuyen ||
//             u.tinhThanh ||
//             u.maTinhThanh
//           ) {
//             setAddressData({
//               detailAddress: u.diaChiChiTiet || "",
//               ward: u.phuongXa || "",
//               wardCode: u.maPhuongXa || "",
//               district: u.quanHuyen || "",
//               districtCode: u.maQuanHuyen || "",
//               province: u.tinhThanh || "",
//               provinceCode: u.maTinhThanh || "",
//             });
//           } else if (u.address) {
//             const addr = u.address;
//             const parts = addr.split(",").map((s) => s.trim());
//             let province = "",
//               district = "",
//               ward = "",
//               detailAddress = "";
//             if (parts.length >= 1) province = parts[parts.length - 1];
//             if (parts.length >= 2) district = parts[parts.length - 2];
//             if (parts.length >= 3) ward = parts[parts.length - 3];
//             if (parts.length >= 4)
//               detailAddress = parts.slice(0, parts.length - 3).join(", ");
//             const foundProvince = provinces.find((p) =>
//               p.Name.toLowerCase().includes(province.toLowerCase())
//             );
//             setAddressData((prev) => ({
//               ...prev,
//               detailAddress,
//               ward,
//               district,
//               province,
//               provinceCode: foundProvince?.Id || "",
//             }));
//           }
//         }
//       } catch (err) {
//         console.error("Lỗi load user:", err);
//       }
//     };

//     const fetchOrders = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/admindonhang");
//         const data = await res.json();
//         const allOrders = Array.isArray(data) ? data : data.data || [];
//         const normalized = allOrders.map(normalizeOrder);
//         const userOrders = normalized.filter((o) => o.userId === localUser._id);
//         setOrders(userOrders);
//       } catch (err) {
//         console.error("Lỗi load đơn hàng:", err);
//       }
//     };

//     Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
//   }, [provinces]);

//   // FIX: Khôi phục Quận/Phường khi reload
//   useEffect(() => {
//     if (provinces.length === 0 || !addressData.provinceCode) return;
//     const province = provinces.find((p) => p.Id === addressData.provinceCode);
//     if (province) {
//       setDistricts(province.Districts || []);
//       if (addressData.province !== province.Name) {
//         setAddressData((prev) => ({ ...prev, province: province.Name }));
//       }
//       if (addressData.districtCode) {
//         const district = province.Districts?.find(
//           (d) => d.Id === addressData.districtCode
//         );
//         if (district) {
//           setWards(district.Wards || []);
//           setAddressData((prev) => ({
//             ...prev,
//             district: district.Name,
//           }));
//         }
//       }
//     }
//   }, [provinces, addressData.provinceCode, addressData.districtCode]);

//   useEffect(() => {
//     if (!addressData.provinceCode || provinces.length === 0) {
//       setDistricts([]);
//       setWards([]);
//       return;
//     }
//     const province = provinces.find((p) => p.Id === addressData.provinceCode);
//     if (province) setDistricts(province.Districts || []);
//   }, [addressData.provinceCode, provinces]);

//   useEffect(() => {
//     if (!addressData.districtCode || districts.length === 0) {
//       setWards([]);
//       return;
//     }
//     const district = districts.find((d) => d.Id === addressData.districtCode);
//     if (district) setWards(district.Wards || []);
//   }, [addressData.districtCode, districts]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleAddressChange = (field, value) => {
//     setAddressData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const localUser = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!localUser?._id) return alert("Không tìm thấy người dùng!");

//     const payload = {
//       firstName: formData.firstName?.trim(),
//       lastName: formData.lastName?.trim(),
//       email: formData.email?.trim(),
//       phoneNumber: formData.phoneNumber?.trim(),
//       diaChiChiTiet: addressData.detailAddress?.trim(),
//       phuongXa: addressData.ward?.trim(),
//       maPhuongXa: addressData.wardCode || undefined,
//       quanHuyen: addressData.district?.trim(),
//       maQuanHuyen: addressData.districtCode || undefined,
//       tinhThanh: addressData.province?.trim(),
//       maTinhThanh: addressData.provinceCode || undefined,
//     };
//     Object.keys(payload).forEach(
//       (key) => payload[key] === undefined && delete payload[key]
//     );

//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/users/update/${localUser._id}`,
//         {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );
//       const data = await res.json();
//       if (data.success) {
//         alert("Cập nhật hồ sơ thành công!");
//         localStorage.setItem("user", JSON.stringify(data.data));
//         setIsEditingAddress(false);
//       } else {
//         alert("Cập nhật thất bại: " + (data.message || "Lỗi không xác định"));
//       }
//     } catch (error) {
//       console.error("Lỗi khi cập nhật:", error);
//       alert("Có lỗi xảy ra khi lưu thông tin!");
//     }
//   };

//   // === Helper render chip ===
//   const renderOrderStatusChip = (status) => {
//     const map = {
//       "Chờ xác nhận": { color: "warning", icon: "bi-hourglass-split" },
//       "Đang chuẩn bị": { color: "info", icon: "bi-box-seam" },
//       "Đã xác nhận": { color: "info", icon: "bi-check2" },
//       "Đang giao": { color: "primary", icon: "bi-truck" },
//       "Hoàn thành": { color: "success", icon: "bi-check-circle-fill" },
//       "Đã huỷ": { color: "danger", icon: "bi-x-circle-fill" },
//     };
//     const s = map[status] || { color: "secondary", icon: "bi-question-circle" };
//     return (
//       <span
//         className={`bg-${s.color} text-white rounded-pill d-inline-flex align-items-center justify-content-center`}
//         style={{ minWidth: 110, height: 32, fontSize: "0.85rem" }}
//       >
//         <i className={`${s.icon} me-1`}></i>
//         {status}
//       </span>
//     );
//   };

//   const renderPaymentStatusChip = (status) => {
//     const map = {
//       "Đã thanh toán": {
//         bg: "#198754",
//         text: "Đã thanh toán",
//         icon: "bi-check-circle-fill",
//       },
//       "Chưa thanh toán": {
//         bg: "#dc3545",
//         text: "Chưa thanh toán",
//         icon: "bi-x-circle-fill",
//       },
//       "Chờ xác nhận chuyển khoản": {
//         bg: "#ffc107",
//         text: "Chờ xác nhận",
//         icon: "bi-hourglass-split",
//       },
//       "Đã hoàn tiền": {
//         bg: "#6c757d",
//         text: "Đã hoàn tiền",
//         icon: "bi-arrow-counterclockwise",
//       },
//     };

//     const s = map[status] || {
//       bg: "#6c757d",
//       text: status || "Không xác định",
//       icon: "bi-question-circle",
//     };

//     return (
//       <span
//         className="d-inline-flex align-items-center justify-content-center gap-2 text-white rounded-pill"
//         style={{
//           backgroundColor: s.bg,
//           minWidth: 140,
//           height: 34,
//           fontSize: "0.85rem",
//           padding: "0 14px",
//           whiteSpace: "nowrap",
//         }}
//       >
//         <i className={`bi ${s.icon}`} />
//         {s.text}
//       </span>
//     );
//   };

//   const openCancelModal = (order) => {
//     setOrderToCancel(order);
//     setShowCancelModal(true);
//   };

//   // === HỦY ĐƠN HÀNG ===
//   const confirmCancelOrder = async () => {
//     if (!orderToCancel) return;

//     setCancelling(true);
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/admindonhang/${orderToCancel.id}`,
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "include",
//           body: JSON.stringify({
//             trangThai: "da-huy",
//           }),
//         }
//       );

//       const data = await res.json();

//       if (res.ok && data.success) {
//         setOrders((prev) =>
//           prev.map((o) =>
//             o.id === orderToCancel.id
//               ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" }
//               : o
//           )
//         );
//         setShowSuccessToast(true);
//         setTimeout(() => setShowSuccessToast(false), 5000);
//       } else {
//         alert("Hủy đơn thất bại: " + (data.message || "Lỗi server"));
//       }
//     } catch (err) {
//       console.error("Lỗi hủy đơn:", err);
//       alert("Không thể kết nối đến server. Vui lòng thử lại!");
//     } finally {
//       setCancelling(false);
//       setShowCancelModal(false);
//       setOrderToCancel(null);
//     }
//   };

//   // === RENDER PROFILE TAB ===
//   const renderProfileTab = () => (
//     <div
//       className="card border-0 shadow-lg"
//       style={{ borderRadius: 18, overflow: "hidden" }}
//     >
//       <div
//         className="d-flex align-items-center justify-content-between px-4 py-3"
//         style={{
//           background:
//             "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)",
//           color: "#fff",
//         }}
//       >
//         <div className="d-flex align-items-center gap-3">
//           <div
//             className="rounded-circle d-flex align-items-center justify-content-center"
//             style={{
//               width: 54,
//               height: 54,
//               backgroundColor: "rgba(255,255,255,0.2)",
//             }}
//           >
//             <i className="bi bi-person-fill fs-3"></i>
//           </div>
//           <div>
//             <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
//             <small className="opacity-75">
//               Quản lý thông tin cá nhân và bảo mật tài khoản
//             </small>
//           </div>
//         </div>
//       </div>
//       <div className="card-body p-4 p-lg-5">
//         <form onSubmit={handleSubmit}>
//           <div className="row g-4">
//             <div className="col-lg-6 border-end">
//               <h6 className="fw-semibold mb-3 text-uppercase text-muted">
//                 Thông tin cá nhân
//               </h6>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Tên đăng nhập</label>
//                 <input
//                   type="text"
//                   className="form-control form-control-lg"
//                   value={formData.name}
//                   disabled
//                 />
//               </div>
//               <div className="row g-3 mb-3">
//                 <div className="col-md-6">
//                   <label className="form-label fw-semibold">Họ</label>
//                   <input
//                     type="text"
//                     className="form-control form-control-lg"
//                     name="lastName"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     disabled={!isEditingAddress}
//                   />
//                 </div>
//                 <div className="col-md-6">
//                   <label className="form-label fw-semibold">Tên</label>
//                   <input
//                     type="text"
//                     className="form-control form-control-lg"
//                     name="firstName"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     disabled={!isEditingAddress}
//                   />
//                 </div>
//               </div>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <input
//                   type="email"
//                   className="form-control form-control-lg"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   disabled={!isEditingAddress}
//                 />
//               </div>
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Số điện thoại</label>
//                 <input
//                   type="text"
//                   className="form-control form-control-lg"
//                   name="phoneNumber"
//                   value={formData.phoneNumber}
//                   onChange={handleChange}
//                   disabled={!isEditingAddress}
//                 />
//               </div>
//             </div>

//             <div className="col-lg-6">
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h6 className="fw-semibold mb-0 text-uppercase text-muted">
//                   Địa chỉ nhận hàng mặc định
//                 </h6>
//                 <button
//                   type="button"
//                   className="btn btn-sm btn-primary rounded-pill px-4 shadow-sm"
//                   onClick={() => setIsEditingAddress(!isEditingAddress)}
//                   style={{ fontWeight: 600 }}
//                 >
//                   {isEditingAddress ? "Hủy chỉnh sửa" : "Chỉnh sửa địa chỉ"}
//                 </button>
//               </div>

//               {isEditingAddress ? (
//                 <>
//                   <div className="mb-3">
//                     <label className="form-label fw-medium text-dark">
//                       Tỉnh/Thành phố *
//                     </label>
//                     <select
//                       className="form-select form-select-lg border-primary"
//                       value={addressData.provinceCode}
//                       onChange={(e) => {
//                         const p = provinces.find(
//                           (x) => x.Id === e.target.value
//                         );
//                         handleAddressChange("provinceCode", e.target.value);
//                         handleAddressChange("province", p?.Name || "");
//                         handleAddressChange("districtCode", "");
//                         handleAddressChange("district", "");
//                         handleAddressChange("wardCode", "");
//                         handleAddressChange("ward", "");
//                       }}
//                     >
//                       <option value="">-- Chọn Tỉnh/Thành phố --</option>
//                       {provinces.map((p) => (
//                         <option key={p.Id} value={p.Id}>
//                           {p.Name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label fw-medium text-dark">
//                       Quận/Huyện *
//                     </label>
//                     <select
//                       className="form-select form-select-lg border-primary"
//                       value={addressData.districtCode}
//                       onChange={(e) => {
//                         const d = districts.find(
//                           (x) => x.Id === e.target.value
//                         );
//                         handleAddressChange("districtCode", e.target.value);
//                         handleAddressChange("district", d?.Name || "");
//                         handleAddressChange("wardCode", "");
//                         handleAddressChange("ward", "");
//                       }}
//                       disabled={!addressData.provinceCode}
//                     >
//                       <option value="">-- Chọn Quận/Huyện --</option>
//                       {districts.map((d) => (
//                         <option key={d.Id} value={d.Id}>
//                           {d.Name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label fw-medium text-dark">
//                       Phường/Xã *
//                     </label>
//                     <select
//                       className="form-select form-select-lg border-primary"
//                       value={addressData.wardCode}
//                       onChange={(e) => {
//                         const w = wards.find((x) => x.Id === e.target.value);
//                         handleAddressChange("wardCode", e.target.value);
//                         handleAddressChange("ward", w?.Name || "");
//                       }}
//                       disabled={!addressData.districtCode}
//                     >
//                       <option value="">-- Chọn Phường/Xã --</option>
//                       {wards.map((w) => (
//                         <option key={w.Id} value={w.Id}>
//                           {w.Name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="mb-4">
//                     <label className="form-label fw-medium text-dark">
//                       Số nhà, tên đường... *
//                     </label>
//                     <input
//                       type="text"
//                       className="form-control form-control-lg border-primary"
//                       placeholder="Ví dụ: Số 123, Đường Lê Lợi"
//                       value={addressData.detailAddress}
//                       onChange={(e) =>
//                         handleAddressChange("detailAddress", e.target.value)
//                       }
//                     />
//                   </div>
//                 </>
//               ) : (
//                 <div
//                   className="border rounded-4 p-4 bg-white shadow-sm"
//                   style={{ minHeight: "220px" }}
//                 >
//                   {addressData.province ? (
//                     <div className="d-flex flex-column gap-3">
//                       <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
//                         <div className="flex-shrink-0">
//                           <div
//                             className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
//                             style={{ width: 50, height: 50 }}
//                           >
//                             <i className="bi bi-person-fill fs-4"></i>
//                           </div>
//                         </div>
//                         <div>
//                           <strong className="d-block fs-5 text-dark">
//                             {formData.name || "Khách hàng"}
//                           </strong>
//                           <span className="text-muted">
//                             {formData.phoneNumber || "Chưa có số điện thoại"}
//                           </span>
//                         </div>
//                       </div>
//                       <div className="mt-3">
//                         <div className="d-flex gap-3 align-items-start">
//                           <i className="bi bi-geo-alt-fill text-danger fs-4"></i>
//                           <div className="flex-grow-1">
//                             <p className="mb-2 fw-semibold text-dark fs-6">
//                               <i className="bi bi-house-door me-2 text-primary"></i>
//                               {addressData.detailAddress ||
//                                 "Chưa có số nhà/tên đường"}
//                             </p>
//                             {addressData.ward && (
//                               <p className="mb-2 text-muted">
//                                 <i className="bi bi-signpost-2 me-2 text-success"></i>
//                                 <strong>Phường/Xã:</strong> {addressData.ward}
//                               </p>
//                             )}
//                             {addressData.district && (
//                               <p className="mb-2 text-muted">
//                                 <i className="bi bi-building me-2 text-info"></i>
//                                 <strong>Quận/Huyện:</strong>{" "}
//                                 {addressData.district}
//                               </p>
//                             )}
//                             <p className="mb-0 text-muted">
//                               <i className="bi bi-geo-fill me-2 text-warning"></i>
//                               <strong>Tỉnh/Thành phố:</strong>{" "}
//                               <span className="text-primary fw-bold">
//                                 {addressData.province}
//                               </span>
//                             </p>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="mt-4 text-end"></div>
//                     </div>
//                   ) : (
//                     <div className="text-center py-5">
//                       <i className="bi bi-house-door-fill display-4 text-muted opacity-50 mb-4"></i>
//                       <h6 className="text-muted mb-2">
//                         Chưa có địa chỉ nhận hàng
//                       </h6>
//                       <p className="text-danger small">
//                         Vui lòng thêm địa chỉ để đặt hàng
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           {isEditingAddress && (
//             <div className="text-end mt-5">
//               <button
//                 type="submit"
//                 className="btn btn-lg btn-warning rounded-pill px-6 py-3 text-white fw-bold shadow-lg"
//                 style={{ minWidth: "220px", fontSize: "1.1rem" }}
//               >
//                 <i className="bi bi-check-circle-fill me-2"></i> Lưu địa chỉ mới
//               </button>
//             </div>
//           )}
//         </form>
//       </div>
//     </div>
//   );

//   // === RENDER ORDERS TAB ===
//   const renderOrdersTab = () => {
//     const groupedOrders = {
//       all: orders,
//       "Chờ xác nhận": orders.filter((o) => o.status === "Chờ xác nhận"),
//       "Đang chuẩn bị": orders.filter((o) =>
//         ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)
//       ),
//       "Đang giao": orders.filter((o) => o.status === "Đang giao"),
//       "Hoàn thành": orders.filter((o) => o.status === "Hoàn thành"),
//       "Đã huỷ": orders.filter((o) => o.status === "Đã huỷ"),
//     };

//     const statusTabs = [
//       { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
//       {
//         key: "Chờ xác nhận",
//         label: "Chờ xác nhận",
//         icon: "bi-hourglass-split",
//         count: groupedOrders["Chờ xác nhận"].length,
//       },
//       {
//         key: "Đang chuẩn bị",
//         label: "Chuẩn bị hàng",
//         icon: "bi-box-seam",
//         count: groupedOrders["Đang chuẩn bị"].length,
//       },
//       {
//         key: "Đang giao",
//         label: "Đang giao",
//         icon: "bi-truck",
//         count: groupedOrders["Đang giao"].length,
//       },
//       {
//         key: "Hoàn thành",
//         label: "Hoàn thành",
//         icon: "bi-check-circle-fill",
//         count: groupedOrders["Hoàn thành"].length,
//       },
//       {
//         key: "Đã huỷ",
//         label: "Đã huỷ",
//         icon: "bi-x-circle-fill",
//         count: groupedOrders["Đã huỷ"].length,
//       },
//     ];

//     const currentOrdersAll = groupedOrders[activeStatusTab] || [];
//     const totalPages = Math.ceil(currentOrdersAll.length / ORDERS_PER_PAGE);
//     const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
//     const currentOrders = currentOrdersAll.slice(
//       startIndex,
//       startIndex + ORDERS_PER_PAGE
//     );

//    return (
//       <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
//         <div
//           className="px-4 py-3 d-flex align-items-center justify-content-between"
//           style={{ background: "#ee4d2d", color: "#fff" }}
//         >
//           <div className="d-flex align-items-center gap-3">
//             <div
//               className="rounded-circle d-flex align-items-center justify-content-center"
//               style={{
//                 width: 54,
//                 height: 54,
//                 backgroundColor: "rgba(255,255,255,0.2)",
//               }}
//             >
//               <i className="bi bi-bag-check-fill fs-3"></i>
//             </div>
//             <div>
//               <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
//               <small className="opacity-75">
//                 Xem lại các đơn đã mua và trạng thái giao hàng
//               </small>
//             </div>
//           </div>
//         </div>

//         <div className="border-bottom bg-white">
//           <div
//             className="nav nav-pills d-flex align-items-center px-4 pt-3"
//             style={{
//               gap: "10px",
//               flexWrap: "nowrap",
//               overflowX: "auto",
//               whiteSpace: "nowrap",
//             }}
//           >
//             {statusTabs.map((tab) => (
//               <button
//                 key={tab.key}
//                 className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
//                   activeStatusTab === tab.key
//                     ? "bg-danger text-white shadow-sm"
//                     : "text-muted bg-light border"
//                 }`}
//                 style={{
//                   whiteSpace: "nowrap",
//                   fontSize: "0.9rem",
//                   fontWeight: 400,
//                 }}
//                 onClick={() => {
//                   setActiveStatusTab(tab.key);
//                   setCurrentPage(1);
//                   setExpandedOrderId(null);
//                 }}
//               >
//                 <i className={`bi ${tab.icon}`}></i>
//                 {tab.label}
//                 {tab.count > 0 && (
//                   <span
//                     className="badge rounded-pill ms-2"
//                     style={{
//                       backgroundColor:
//                         activeStatusTab === tab.key
//                           ? "rgba(255,255,255,0.3)"
//                           : "#ee4d2d",
//                       fontSize: "0.65rem",
//                     }}
//                   >
//                     {tab.count}
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="card-body p-4 p-lg-5">
//           {currentOrders.length === 0 ? (
//             <div className="text-center py-5">
//               <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
//               <p className="mt-3 text-muted">
//                 {activeStatusTab === "all"
//                   ? "Chưa có đơn hàng nào."
//                   : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
//               </p>
//             </div>
//           ) : (
//             <>
//               <div className="table-responsive rounded-4 shadow-sm">
//                 <table className="table mb-0 align-middle">
//                   <thead style={{ backgroundColor: "#fdf4f3" }}>
//                     <tr>
//                       <th>Mã đơn hàng</th>
//                       <th>Ngày đặt</th>
//                       <th>Tổng tiền</th>
//                       <th>Trạng thái đơn hàng</th>
//                       <th>Trạng thái thanh toán</th>
//                       <th className="text-center">Thao tác</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {currentOrders.map((order) => (
//                       <React.Fragment key={order.id}>
//                         <tr
//                           style={{
//                             backgroundColor:
//                               expandedOrderId === order.id
//                                 ? "#fff8f7"
//                                 : "transparent",
//                           }}
//                         >
//                           <td className="fw-semibold text-danger">
//                             {order.code}
//                           </td>
//                           <td>{order.orderDate}</td>
//                           <td className="text-danger fw-bold">
//                             {formatCurrency(order.total)} đ
//                           </td>
//                           <td>{renderOrderStatusChip(order.status)}</td>
//                           <td>
//                             {renderPaymentStatusChip(order.paymentStatus)}
//                           </td>
//                           <td
//                             className="text-center"
//                             style={{ whiteSpace: "nowrap" }}
//                           >
//                             <div className="d-inline-flex gap-2">
//                               <button
//                                 className="btn btn-sm btn-outline-danger rounded-pill px-3"
//                                 style={{ minWidth: 90 }}
//                                 onClick={() =>
//                                   setExpandedOrderId(
//                                     expandedOrderId === order.id
//                                       ? null
//                                       : order.id
//                                   )
//                                 }
//                               >
//                                 Chi tiết
//                               </button>
//                               <button
//                                 className="btn btn-sm btn-outline-secondary rounded-pill px-3"
//                                 style={{ minWidth: 90 }}
//                                 onClick={() =>
//                                   console.log("Mua lại:", order.id)
//                                 }
//                               >
//                                 Mua lại
//                               </button>
//                             </div>
//                           </td>
//                         </tr>

//                         {expandedOrderId === order.id && (
//                           <tr>
//                             <td colSpan="6" className="p-0 bg-white">
//                               <div className="p-4 border-top border-danger">
//                                 <div className="row g-4">
//                                   <div className="col-lg-8">
//                                     <h6 className="fw-semibold mb-3 text-danger">
//                                       Sản phẩm trong đơn
//                                     </h6>
//                                     <div className="bg-white rounded-3 shadow-sm">
//                                       <table className="table mb-0">
//                                         <thead className="table-light">
//                                           <tr>
//                                             <th>Sản phẩm</th>
//                                             <th className="text-center">SL</th>
//                                             <th className="text-end">
//                                               Thành tiền
//                                             </th>
//                                           </tr>
//                                         </thead>
//                                         <tbody>
//                                           {order.items.map((item, idx) => (
//                                             <tr key={idx}>
//                                               <td className="fw-medium">
//                                                 {item.name}
//                                               </td>
//                                               <td className="text-center text-muted">
//                                                 x{item.qty}
//                                               </td>
//                                               <td className="text-end text-danger">
//                                                 {formatCurrency(item.lineTotal)}{" "}
//                                                 đ
//                                               </td>
//                                             </tr>
//                                           ))}
//                                           <tr className="table-danger text-white">
//                                             <td
//                                               colSpan="2"
//                                               className="text-end fw-bold"
//                                             >
//                                               Tổng cộng:
//                                             </td>
//                                             <td className="text-end fw-bold">
//                                               {formatCurrency(order.total)} đ
//                                             </td>
//                                           </tr>
//                                         </tbody>
//                                       </table>
//                                     </div>
//                                   </div>

//                                   <div className="col-lg-4">
//                                     <div className="d-grid gap-3">
//                                       {order.status === "Đã huỷ" ? (
//                                         <button
//                                           className="btn btn-secondary rounded-pill"
//                                           disabled
//                                         >
//                                           Đã hủy
//                                         </button>
//                                       ) : order.status === "Hoàn thành" ||
//                                         order.status === "Đang giao" ? (
//                                         <button
//                                           className="btn btn-secondary rounded-pill"
//                                           disabled
//                                         >
//                                           Không thể hủy
//                                         </button>
//                                       ) : (
//                                         <button
//                                           className="btn btn-outline-danger rounded-pill"
//                                           onClick={() => openCancelModal(order)}
//                                         >
//                                           Hủy đơn hàng
//                                         </button>
//                                       )}
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                             </td>
//                           </tr>
//                         )}
//                       </React.Fragment>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {totalPages > 1 && (
//                 <div className="d-flex justify-content-center mt-5">
//                   <nav>
//                     <ul className="pagination pagination-lg">
//                       <li
//                         className={`page-item ${
//                           currentPage === 1 ? "disabled" : ""
//                         }`}
//                       >
//                         <button
//                           className="page-link rounded-pill"
//                           onClick={() =>
//                             setCurrentPage((p) => Math.max(p - 1, 1))
//                           }
//                           disabled={currentPage === 1}
//                         >
//                           Trước
//                         </button>
//                       </li>
//                       {[...Array(totalPages)].map((_, i) => (
//                         <li
//                           key={i + 1}
//                           className={`page-item ${
//                             currentPage === i + 1 ? "active" : ""
//                           }`}
//                         >
//                           <button
//                             className="page-link rounded-pill"
//                             style={
//                               currentPage === i + 1
//                                 ? {
//                                     backgroundColor: "#ee4d2d",
//                                     borderColor: "#ee4d2d",
//                                   }
//                                 : {}
//                             }
//                             onClick={() => setCurrentPage(i + 1)}
//                           >
//                             {i + 1}
//                           </button>
//                         </li>
//                       ))}
//                       <li
//                         className={`page-item ${
//                           currentPage === totalPages ? "disabled" : ""
//                         }`}
//                       >
//                         <button
//                           className="page-link rounded-pill"
//                           onClick={() =>
//                             setCurrentPage((p) => Math.min(p + 1, totalPages))
//                           }
//                           disabled={currentPage === totalPages}
//                         >
//                           Sau
//                         </button>
//                       </li>
//                     </ul>
//                   </nav>
//                 </div>
//               )}

//               {showSuccessToast && (
//                 <div
//                   className="position-fixed"
//                   style={{ bottom: "20px", right: "20px", zIndex: 9999 }}
//                 >
//                   <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center">
//                     <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
//                     <div>
//                       <strong>Hủy đơn hàng thành công!</strong>
//                       <small>
//                         Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"
//                       </small>
//                     </div>
//                     <button
//                       type="button"
//                       className="btn-close ms-4"
//                       onClick={() => setShowSuccessToast(false)}
//                     />
//                   </div>
//                 </div>
//               )}

//               <div
//                 className={`modal fade ${showCancelModal ? "show" : ""}`}
//                 style={{ display: showCancelModal ? "block" : "none" }}
//                 tabIndex="-1"
//               >
//                 <div className="modal-dialog modal-dialog-centered">
//                   <div className="modal-content border-danger">
//                     <div className="modal-header border-0">
//                       <h5 className="modal-title text-danger">
//                         Xác nhận hủy đơn hàng
//                       </h5>
//                       <button
//                         type="button"
//                         className="btn-close"
//                         onClick={() => setShowCancelModal(false)}
//                       ></button>
//                     </div>
//                     <div className="modal-body">
//                       <p>
//                         Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này
//                         không?
//                       </p>
//                       {orderToCancel && (
//                         <div className="bg-light p-3 rounded">
//                           <strong>Mã đơn:</strong> {orderToCancel.code}
//                           <br />
//                           <strong>Tổng tiền:</strong>{" "}
//                           {formatCurrency(orderToCancel.total)} đ
//                         </div>
//                       )}
//                     </div>
//                     <div className="modal-footer border-0">
//                       <button
//                         type="button"
//                         className="btn btn-secondary rounded-pill px-4"
//                         onClick={() => setShowCancelModal(false)}
//                       >
//                         Quay lại
//                       </button>
//                       <button
//                         type="button"
//                         className="btn btn-danger rounded-pill px-4"
//                         onClick={confirmCancelOrder}
//                         disabled={cancelling}
//                       >
//                         {cancelling ? "Đang xử lý..." : "Xác nhận hủy"}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//               {showCancelModal && (
//                 <div className="modal-backdrop fade show"></div>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//     );
//   };

//   if (loading) {
//     return (
//       <div
//         className="d-flex flex-column align-items-center justify-content-center"
//         style={{ minHeight: "60vh" }}
//       >
//         <div
//           className="spinner-border text-warning"
//           style={{ width: "4rem", height: "4rem" }}
//           role="status"
//         ></div>
//         <p className="mt-3 fs-5">Đang tải thông tin...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <link
//         rel="stylesheet"
//         href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
//       />
//       <div
//         className="profile-page-wrapper"
//         style={{
//           paddingTop: TOP_OFFSET,
//           paddingBottom: 60,
//           backgroundColor: "#f8f9fa",
//           minHeight: "100vh",
//         }}
//       >
//         <div className="container" style={{ maxWidth: "1400px" }}>
//           <div className="row g-4">
//             <div className="col-lg-3">
//               <div
//                 className="card border-0 shadow-sm rounded-4 p-3 sticky-top"
//                 style={{ top: TOP_OFFSET + 20 }}
//               >
//                 <div className="d-flex align-items-center mb-4">
//                   <div
//                     className="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center me-3"
//                     style={{ width: 60, height: 60 }}
//                   >
//                     <i className="bi bi-person-fill fs-3"></i>
//                   </div>
//                   <div>
//                     <h5 className="mb-0">Xin chào</h5>
//                     <strong>{formData.name || "Khách"}</strong>
//                   </div>
//                 </div>
//                 <hr />
//                 <button
//                   className={`btn w-100 text-start mb-2 rounded-pill py-3 ${
//                     activeTab === "profile"
//                       ? "btn-warning text-white"
//                       : "btn-light"
//                   } fw-medium`}
//                   onClick={() => setActiveTab("profile")}
//                 >
//                   <i className="bi bi-person-badge me-3"></i> Hồ sơ của tôi
//                 </button>
//                 <button
//                   className={`btn w-100 text-start rounded-pill py-3 ${
//                     activeTab === "orders"
//                       ? "btn-danger text-white"
//                       : "btn-light"
//                   } fw-medium`}
//                   onClick={() => setActiveTab("orders")}
//                 >
//                   <i className="bi bi-bag-check me-3"></i> Lịch sử đơn hàng
//                 </button>
//               </div>
//             </div>
//             <div className="col-lg-9">
//               {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default UserProfileForm;


/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const TOP_OFFSET = 190;
const ORDERS_PER_PAGE = 10;

// ==== HELPER FORMAT ==========================
const formatCurrency = (value) => {
  if (value === null || value === undefined) return "0";
  const num = Number(value);
  if (Number.isNaN(num)) return String(value);
  return num.toLocaleString("vi-VN");
};

const formatDateTime = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("vi-VN");
};

const mapOrderStatus = (trangThai) => {
  if (!trangThai) return "";
  const s = trangThai.toLowerCase();
  if (s.includes("hoan-thanh")) return "Hoàn thành";
  if (s.includes("da-xac-nhan")) return "Đã xác nhận";
  if (s.includes("dang-chuan-bi")) return "Đang chuẩn bị";
  if (s.includes("dang-giao")) return "Đang giao";
  if (s.includes("cho-xac-nhan")) return "Chờ xác nhận";
  if (s.includes("huy")) return "Đã huỷ";
  return trangThai;
};

const mapPaymentStatus = (trangThaiThanhToan) => {
  if (!trangThaiThanhToan) return "";
  const s = trangThaiThanhToan.toLowerCase();
  if (s.includes("da-thanh-toan")) return "Đã thanh toán";
  if (s.includes("chua-thanh-toan")) return "Chưa thanh toán";
  if (s.includes("cho-xac-nhan")) return "Chờ xác nhận chuyển khoản";
  if (s.includes("hoan-tien")) return "Đã hoàn tiền";
  return trangThaiThanhToan;
};

const normalizeOrder = (raw) => {
  const id = raw._id;
  const code = raw.maDonHang || id;
  const userId = typeof raw.user === "string" ? raw.user : raw.user?._id || "";
  const total = raw.tongTien || 0;
  const statusLabel = mapOrderStatus(raw.trangThai);
  const paymentStatusLabel = mapPaymentStatus(
    raw.trangThaiThanhToan || raw.thanhToan
  );
  const orderDate = formatDateTime(raw.createdAt);
  const items = (raw.items || []).map((item, idx) => ({
    name:
      item.tenSanPham || item.name || item.productName || `Sản phẩm ${idx + 1}`,
    qty: item.soLuong || 1,
    price: item.giaBan || item.price || 0,
    lineTotal:
      item.thanhTien || (item.giaBan || item.price || 0) * (item.soLuong || 1),
  }));
  return {
    raw,
    id,
    code,
    userId,
    total,
    status: statusLabel,
    statusRaw: raw.trangThai,
    paymentStatus: paymentStatusLabel,
    paymentStatusRaw: raw.trangThaiThanhToan || raw.thanhToan,
    orderDate,
    items,
  };
};

// API tỉnh thành
const PROVINCES_API =
  "https://raw.githubusercontent.com/kenzouno1/DiaGioiHanhChinhVN/master/data.json";

const UserProfileForm = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    name: "",
    email: "",
    phoneNumber: "",
  });

  const [addressData, setAddressData] = useState({
    detailAddress: "",
    ward: "",
    wardCode: "",
    district: "",
    districtCode: "",
    province: "",
    provinceCode: "",
  });

  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [orders, setOrders] = useState([]);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [activeStatusTab, setActiveStatusTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  // Load tỉnh thành
  useEffect(() => {
    fetch(PROVINCES_API)
      .then((r) => r.json())
      .then(setProvinces)
      .catch(() => console.log("Không tải được danh sách tỉnh thành phố"));
  }, []);

  // Load user + orders + địa chỉ - FILTER CHÍNH XÁC TỪ address string (TỈNH ĐẦU TIÊN)
  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!localUser?._id) {
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/users/${localUser._id}`
        );
        const data = await res.json();
        if (data.success && data.data) {
          const u = data.data;
          setFormData({
            lastName: u.lastName || "",
            firstName: u.firstName || "",
            name: u.name || "",
            email: u.email || "",
            phoneNumber: u.phoneNumber || "",
          });

          // FILTER ĐỊA CHỈ TỪ address string (TỈNH Ở ĐẦU → SỐ NHÀ Ở CUỐI)
          if (u.address && typeof u.address === "string") {
            const addr = u.address.trim();
            const parts = addr.split(",").map((s) => s.trim());

            // Thứ tự: [0] Tỉnh, [1] Quận/Huyện, [2] Phường/Xã, [3] Số nhà
            const provinceName = parts[0] || "";
            const districtName = parts[1] || "";
            const wardName = parts[2] || "";
            const detailAddress = parts[3] || "";

            let provinceCode = "";
            let districtCode = "";
            let wardCode = "";

            // Tìm tỉnh/thành phố trước
            if (provinceName && provinces.length > 0) {
              const foundProvince = provinces.find((p) =>
                p.Name.toLowerCase().includes(provinceName.toLowerCase())
              );

              if (foundProvince) {
                provinceCode = foundProvince.Id;

                // Tìm quận/huyện
                if (districtName && foundProvince.Districts) {
                  const foundDistrict = foundProvince.Districts.find((d) =>
                    d.Name.toLowerCase().includes(districtName.toLowerCase())
                  );

                  if (foundDistrict) {
                    districtCode = foundDistrict.Id;

                    // Tìm phường/xã
                    if (wardName && foundDistrict.Wards) {
                      const foundWard = foundDistrict.Wards.find((w) =>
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

            setAddressData({
              detailAddress,
              ward: wardName,
              wardCode,
              district: districtName,
              districtCode,
              province: provinceName,
              provinceCode,
            });
          } else {
            setAddressData({
              detailAddress: "",
              ward: "",
              wardCode: "",
              district: "",
              districtCode: "",
              province: "",
              provinceCode: "",
            });
          }
        }
      } catch (err) {
        console.error("Lỗi load user:", err);
      }
    };

    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admindonhang");
        const data = await res.json();
        const allOrders = Array.isArray(data) ? data : data.data || [];
        const normalized = allOrders.map(normalizeOrder);
        const userOrders = normalized.filter((o) => o.userId === localUser._id);
        setOrders(userOrders);
      } catch (err) {
        console.error("Lỗi load đơn hàng:", err);
      }
    };

    Promise.all([fetchUser(), fetchOrders()]).finally(() => setLoading(false));
  }, [provinces]);

  // Cập nhật quận/huyện khi chọn tỉnh
  useEffect(() => {
    if (!addressData.provinceCode || provinces.length === 0) {
      setDistricts([]);
      setWards([]);
      return;
    }
    const province = provinces.find((p) => p.Id === addressData.provinceCode);
    if (province) setDistricts(province.Districts || []);
  }, [addressData.provinceCode, provinces]);

  // Cập nhật phường/xã khi chọn quận
  useEffect(() => {
    if (!addressData.districtCode || districts.length === 0) {
      setWards([]);
      return;
    }
    const district = districts.find((d) => d.Id === addressData.districtCode);
    if (district) setWards(district.Wards || []);
  }, [addressData.districtCode, districts]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (field, value) => {
    setAddressData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const localUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (!localUser?._id) return alert("Không tìm thấy người dùng!");

    const payload = {
      firstName: formData.firstName?.trim(),
      lastName: formData.lastName?.trim(),
      email: formData.email?.trim(),
      phoneNumber: formData.phoneNumber?.trim(),
      province: addressData.province?.trim(),
      district: addressData.district?.trim(),
      ward: addressData.ward?.trim(),
      detailAddress: addressData.detailAddress?.trim(),
    };

    Object.keys(payload).forEach(
      (key) => payload[key] === undefined && delete payload[key]
    );

    try {
      const res = await fetch(
        `http://localhost:5000/api/users/update/${localUser._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (data.success) {
        alert("Cập nhật hồ sơ thành công!");
        localStorage.setItem("user", JSON.stringify(data.data));
        setIsEditingAddress(false);
      } else {
        alert("Cập nhật thất bại: " + (data.message || "Lỗi không xác định"));
      }
    } catch (error) {
      console.error("Lỗi khi cập nhật:", error);
      alert("Có lỗi xảy ra khi lưu thông tin!");
    }
  };

  // === Helper render chip ===
  const renderOrderStatusChip = (status) => {
    const map = {
      "Chờ xác nhận": { color: "warning", icon: "bi-hourglass-split" },
      "Đang chuẩn bị": { color: "info", icon: "bi-box-seam" },
      "Đã xác nhận": { color: "info", icon: "bi-check2" },
      "Đang giao": { color: "primary", icon: "bi-truck" },
      "Hoàn thành": { color: "success", icon: "bi-check-circle-fill" },
      "Đã huỷ": { color: "danger", icon: "bi-x-circle-fill" },
    };
    const s = map[status] || { color: "secondary", icon: "bi-question-circle" };
    return (
      <span
        className={`bg-${s.color} text-white rounded-pill d-inline-flex align-items-center justify-content-center`}
        style={{ minWidth: 110, height: 32, fontSize: "0.85rem" }}
      >
        <i className={`${s.icon} me-1`}></i>
        {status}
      </span>
    );
  };

  const renderPaymentStatusChip = (status) => {
    const map = {
      "Đã thanh toán": {
        bg: "#198754",
        text: "Đã thanh toán",
        icon: "bi-check-circle-fill",
      },
      "Chưa thanh toán": {
        bg: "#dc3545",
        text: "Chưa thanh toán",
        icon: "bi-x-circle-fill",
      },
      "Chờ xác nhận chuyển khoản": {
        bg: "#ffc107",
        text: "Chờ xác nhận",
        icon: "bi-hourglass-split",
      },
      "Đã hoàn tiền": {
        bg: "#6c757d",
        text: "Đã hoàn tiền",
        icon: "bi-arrow-counterclockwise",
      },
    };

    const s = map[status] || {
      bg: "#6c757d",
      text: status || "Không xác định",
      icon: "bi-question-circle",
    };

    return (
      <span
        className="d-inline-flex align-items-center justify-content-center gap-2 text-white rounded-pill"
        style={{
          backgroundColor: s.bg,
          minWidth: 140,
          height: 34,
          fontSize: "0.85rem",
          padding: "0 14px",
          whiteSpace: "nowrap",
        }}
      >
        <i className={`bi ${s.icon}`} />
        {s.text}
      </span>
    );
  };

  const openCancelModal = (order) => {
    setOrderToCancel(order);
    setShowCancelModal(true);
  };

  const confirmCancelOrder = async () => {
    if (!orderToCancel) return;

    setCancelling(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/admindonhang/${orderToCancel.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            trangThai: "da-huy",
          }),
        }
      );

      const data = await res.json();

      if (res.ok && data.success) {
        setOrders((prev) =>
          prev.map((o) =>
            o.id === orderToCancel.id
              ? { ...o, status: "Đã huỷ", statusRaw: "da-huy" }
              : o
          )
        );
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 5000);
      } else {
        alert("Hủy đơn thất bại: " + (data.message || "Lỗi server"));
      }
    } catch (err) {
      console.error("Lỗi hủy đơn:", err);
      alert("Không thể kết nối đến server. Vui lòng thử lại!");
    } finally {
      setCancelling(false);
      setShowCancelModal(false);
      setOrderToCancel(null);
    }
  };

  // === RENDER PROFILE TAB ===
  const renderProfileTab = () => (
    <div
      className="card border-0 shadow-lg"
      style={{ borderRadius: 18, overflow: "hidden" }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-4 py-3"
        style={{
          background:
            "linear-gradient(90deg, #f6891a 0%, #ff9f2a 40%, #ffb347 100%)",
          color: "#fff",
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: 54,
              height: 54,
              backgroundColor: "rgba(255,255,255,0.2)",
            }}
          >
            <i className="bi bi-person-fill fs-3"></i>
          </div>
          <div>
            <h5 className="mb-0 fw-semibold">Hồ sơ của tôi</h5>
            <small className="opacity-75">
              Quản lý thông tin cá nhân và bảo mật tài khoản
            </small>
          </div>
        </div>
      </div>
      <div className="card-body p-4 p-lg-5">
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-lg-6 border-end">
              <h6 className="fw-semibold mb-3 text-uppercase text-muted">
                Thông tin cá nhân
              </h6>
              <div className="mb-3">
                <label className="form-label fw-semibold">Tên đăng nhập</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  value={formData.name}
                  disabled
                />
              </div>
              <div className="row g-3 mb-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Họ</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Tên</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Số điện thoại</label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h6 className="fw-semibold mb-0 text-uppercase text-muted">
                  Địa chỉ nhận hàng mặc định
                </h6>
               <button
  type="button"
  onClick={() => setIsEditingAddress(!isEditingAddress)}
  style={{
    border: "1px solid #0d6efd",
    background: "#fff",
    color: "#0d6efd",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.2s ease",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "#0d6efd";
    e.currentTarget.style.color = "#fff";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "#fff";
    e.currentTarget.style.color = "#0d6efd";
  }}
>
  <i className="bi bi-pencil-square"></i>
  {isEditingAddress ? "Hủy" : "Chỉnh sửa"}
</button>
              </div>

              {isEditingAddress ? (
                <>
                  {/* SỐ NHÀ ĐẦU TIÊN */}
                  <div className="mb-4">
                    <label className="form-label fw-medium text-dark">
                      Số nhà, tên đường... *
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-primary"
                      placeholder="Ví dụ: 12312121"
                      value={addressData.detailAddress}
                      onChange={(e) =>
                        handleAddressChange("detailAddress", e.target.value)
                      }
                    />
                  </div>

                  {/* PHƯỜNG/XÃ */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">
                      Phường/Xã *
                    </label>
                    <select
                      className="form-select form-select-lg border-primary"
                      value={addressData.wardCode}
                      onChange={(e) => {
                        const w = wards.find((x) => x.Id === e.target.value);
                        handleAddressChange("wardCode", e.target.value);
                        handleAddressChange("ward", w?.Name || "");
                      }}
                      disabled={!addressData.districtCode}
                    >
                      <option value="">-- Chọn Phường/Xã --</option>
                      {wards.map((w) => (
                        <option key={w.Id} value={w.Id}>
                          {w.Name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* QUẬN/HUYỆN */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">
                      Quận/Huyện *
                    </label>
                    <select
                      className="form-select form-select-lg border-primary"
                      value={addressData.districtCode}
                      onChange={(e) => {
                        const d = districts.find((x) => x.Id === e.target.value);
                        handleAddressChange("districtCode", e.target.value);
                        handleAddressChange("district", d?.Name || "");
                        handleAddressChange("wardCode", "");
                        handleAddressChange("ward", "");
                      }}
                      disabled={!addressData.provinceCode}
                    >
                      <option value="">-- Chọn Quận/Huyện --</option>
                      {districts.map((d) => (
                        <option key={d.Id} value={d.Id}>
                          {d.Name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* TỈNH/THÀNH PHỐ */}
                  <div className="mb-3">
                    <label className="form-label fw-medium text-dark">
                      Tỉnh/Thành phố *
                    </label>
                    <select
                      className="form-select form-select-lg border-primary"
                      value={addressData.provinceCode}
                      onChange={(e) => {
                        const p = provinces.find((x) => x.Id === e.target.value);
                        handleAddressChange("provinceCode", e.target.value);
                        handleAddressChange("province", p?.Name || "");
                        handleAddressChange("districtCode", "");
                        handleAddressChange("district", "");
                        handleAddressChange("wardCode", "");
                        handleAddressChange("ward", "");
                      }}
                    >
                      <option value="">-- Chọn Tỉnh/Thành phố --</option>
                      {provinces.map((p) => (
                        <option key={p.Id} value={p.Id}>
                          {p.Name}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <div
                  className="border rounded-4 p-4 bg-white shadow-sm"
                  style={{ minHeight: "220px" }}
                >
                  {addressData.province ? (
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                        <div className="flex-shrink-0">
                          <div
                            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: 50, height: 50 }}
                          >
                            <i className="bi bi-person-fill fs-4"></i>
                          </div>
                        </div>
                        <div>
                          <strong className="d-block fs-5 text-dark">
                            {formData.name || "Khách hàng"}
                          </strong>
                          <span className="text-muted">
                            {formData.phoneNumber || "Chưa có số điện thoại"}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="d-flex gap-3 align-items-start">
                          <i className="bi bi-geo-alt-fill text-danger fs-4"></i>
                          <div className="flex-grow-1">
                            <p className="mb-2 fw-semibold text-dark fs-6">
                              <i className="bi bi-house-door me-2 text-primary"></i>
                              {addressData.detailAddress || "Chưa có số nhà"}
                            </p>
                            {addressData.ward && (
                              <p className="mb-2 text-muted">
                                <i className="bi bi-signpost-2 me-2 text-success"></i>
                                <strong>Phường/Xã:</strong> {addressData.ward}
                              </p>
                            )}
                            {addressData.district && (
                              <p className="mb-2 text-muted">
                                <i className="bi bi-building me-2 text-info"></i>
                                <strong>Quận/Huyện:</strong> {addressData.district}
                              </p>
                            )}
                            <p className="mb-0 text-muted">
                              <i className="bi bi-geo-fill me-2 text-warning"></i>
                              <strong>Tỉnh/Thành phố:</strong>{" "}
                              <span className="text-primary fw-bold">
                                {addressData.province}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-5">
                      <i className="bi bi-house-door-fill display-4 text-muted opacity-50 mb-4"></i>
                      <h6 className="text-muted mb-2">
                        Chưa có địa chỉ nhận hàng
                      </h6>
                      <p className="text-danger small">
                        Vui lòng thêm địa chỉ để đặt hàng
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="text-end mt-5">
            <button
              type="submit"
              className="btn btn-lg btn-warning rounded-pill px-6 py-3 text-white fw-bold shadow-lg"
              style={{ minWidth: "220px", fontSize: "1.1rem" }}
            >
              <i className="bi bi-check-circle-fill me-2"></i> Lưu thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // === RENDER ORDERS TAB (GIỮ NGUYÊN) ===
  const renderOrdersTab = () => {
    const groupedOrders = {
      all: orders,
      "Chờ xác nhận": orders.filter((o) => o.status === "Chờ xác nhận"),
      "Đang chuẩn bị": orders.filter((o) =>
        ["Đang chuẩn bị", "Đã xác nhận"].includes(o.status)
      ),
      "Đang giao": orders.filter((o) => o.status === "Đang giao"),
      "Hoàn thành": orders.filter((o) => o.status === "Hoàn thành"),
      "Đã huỷ": orders.filter((o) => o.status === "Đã huỷ"),
    };

    const statusTabs = [
      { key: "all", label: "Tất cả", icon: "bi-grid-3x3-gap-fill" },
      {
        key: "Chờ xác nhận",
        label: "Chờ xác nhận",
        icon: "bi-hourglass-split",
        count: groupedOrders["Chờ xác nhận"].length,
      },
      {
        key: "Đang chuẩn bị",
        label: "Chuẩn bị hàng",
        icon: "bi-box-seam",
        count: groupedOrders["Đang chuẩn bị"].length,
      },
      {
        key: "Đang giao",
        label: "Đang giao",
        icon: "bi-truck",
        count: groupedOrders["Đang giao"].length,
      },
      {
        key: "Hoàn thành",
        label: "Hoàn thành",
        icon: "bi-check-circle-fill",
        count: groupedOrders["Hoàn thành"].length,
      },
      {
        key: "Đã huỷ",
        label: "Đã huỷ",
        icon: "bi-x-circle-fill",
        count: groupedOrders["Đã huỷ"].length,
      },
    ];

    const currentOrdersAll = groupedOrders[activeStatusTab] || [];
    const totalPages = Math.ceil(currentOrdersAll.length / ORDERS_PER_PAGE);
    const startIndex = (currentPage - 1) * ORDERS_PER_PAGE;
    const currentOrders = currentOrdersAll.slice(
      startIndex,
      startIndex + ORDERS_PER_PAGE
    );

    return (
      <div className="card border-0 shadow-lg" style={{ borderRadius: 18 }}>
        <div
          className="px-4 py-3 d-flex align-items-center justify-content-between"
          style={{ background: "#ee4d2d", color: "#fff" }}
        >
          <div className="d-flex align-items-center gap-3">
            <div
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: 54,
                height: 54,
                backgroundColor: "rgba(255,255,255,0.2)",
              }}
            >
              <i className="bi bi-bag-check-fill fs-3"></i>
            </div>
            <div>
              <h5 className="mb-0 fw-semibold">Lịch sử đơn hàng</h5>
              <small className="opacity-75">
                Xem lại các đơn đã mua và trạng thái giao hàng
              </small>
            </div>
          </div>
        </div>

        <div className="border-bottom bg-white">
          <div
            className="nav nav-pills d-flex align-items-center px-4 pt-3"
            style={{
              gap: "10px",
              flexWrap: "nowrap",
              overflowX: "auto",
              whiteSpace: "nowrap",
            }}
          >
            {statusTabs.map((tab) => (
              <button
                key={tab.key}
                className={`nav-link d-flex align-items-center gap-2 px-4 py-3 rounded-pill me-2 mb-2 ${
                  activeStatusTab === tab.key
                    ? "bg-danger text-white shadow-sm"
                    : "text-muted bg-light border"
                }`}
                style={{
                  whiteSpace: "nowrap",
                  fontSize: "0.9rem",
                  fontWeight: 400,
                }}
                onClick={() => {
                  setActiveStatusTab(tab.key);
                  setCurrentPage(1);
                  setExpandedOrderId(null);
                }}
              >
                <i className={`bi ${tab.icon}`}></i>
                {tab.label}
                {tab.count > 0 && (
                  <span
                    className="badge rounded-pill ms-2"
                    style={{
                      backgroundColor:
                        activeStatusTab === tab.key
                          ? "rgba(255,255,255,0.3)"
                          : "#ee4d2d",
                      fontSize: "0.65rem",
                    }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="card-body p-4 p-lg-5">
          {currentOrders.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-bag-x display-1 text-muted opacity-25"></i>
              <p className="mt-3 text-muted">
                {activeStatusTab === "all"
                  ? "Chưa có đơn hàng nào."
                  : `Chưa có đơn hàng ${activeStatusTab.toLowerCase()}`}
              </p>
            </div>
          ) : (
            <>
              <div className="table-responsive rounded-4 shadow-sm">
                <table className="table mb-0 align-middle">
                  <thead style={{ backgroundColor: "#fdf4f3" }}>
                    <tr>
                      <th>Mã đơn hàng</th>
                      <th>Ngày đặt</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái đơn hàng</th>
                      <th>Trạng thái thanh toán</th>
                      <th className="text-center">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.map((order) => (
                      <React.Fragment key={order.id}>
                        <tr
                          style={{
                            backgroundColor:
                              expandedOrderId === order.id
                                ? "#fff8f7"
                                : "transparent",
                          }}
                        >
                          <td className="fw-semibold text-danger">
                            {order.code}
                          </td>
                          <td>{order.orderDate}</td>
                          <td className="text-danger fw-bold">
                            {formatCurrency(order.total)} đ
                          </td>
                          <td>{renderOrderStatusChip(order.status)}</td>
                          <td>
                            {renderPaymentStatusChip(order.paymentStatus)}
                          </td>
                          <td
                            className="text-center"
                            style={{ whiteSpace: "nowrap" }}
                          >
                            <div className="d-inline-flex gap-2">
                              <button
                                className="btn btn-sm btn-outline-danger rounded-pill px-3"
                                style={{ minWidth: 90 }}
                                onClick={() =>
                                  setExpandedOrderId(
                                    expandedOrderId === order.id
                                      ? null
                                      : order.id
                                  )
                                }
                              >
                                Chi tiết
                              </button>
                              <button
                                className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                                style={{ minWidth: 90 }}
                                onClick={() =>
                                  console.log("Mua lại:", order.id)
                                }
                              >
                                Mua lại
                              </button>
                            </div>
                          </td>
                        </tr>

                        {expandedOrderId === order.id && (
                          <tr>
                            <td colSpan="6" className="p-0 bg-white">
                              <div className="p-4 border-top border-danger">
                                <div className="row g-4">
                                  <div className="col-lg-8">
                                    <h6 className="fw-semibold mb-3 text-danger">
                                      Sản phẩm trong đơn
                                    </h6>
                                    <div className="bg-white rounded-3 shadow-sm">
                                      <table className="table mb-0">
                                        <thead className="table-light">
                                          <tr>
                                            <th>Sản phẩm</th>
                                            <th className="text-center">SL</th>
                                            <th className="text-end">
                                              Thành tiền
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {order.items.map((item, idx) => (
                                            <tr key={idx}>
                                              <td className="fw-medium">
                                                {item.name}
                                              </td>
                                              <td className="text-center text-muted">
                                                x{item.qty}
                                              </td>
                                              <td className="text-end text-danger">
                                                {formatCurrency(item.lineTotal)}{" "}
                                                đ
                                              </td>
                                            </tr>
                                          ))}
                                          <tr className="table-danger text-white">
                                            <td
                                              colSpan="2"
                                              className="text-end fw-bold"
                                            >
                                              Tổng cộng:
                                            </td>
                                            <td className="text-end fw-bold">
                                              {formatCurrency(order.total)} đ
                                            </td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>

                                  <div className="col-lg-4">
                                    <div className="d-grid gap-3">
                                      {order.status === "Đã huỷ" ? (
                                        <button
                                          className="btn btn-secondary rounded-pill"
                                          disabled
                                        >
                                          Đã hủy
                                        </button>
                                      ) : order.status === "Hoàn thành" ||
                                        order.status === "Đang giao" ? (
                                        <button
                                          className="btn btn-secondary rounded-pill"
                                          disabled
                                        >
                                          Không thể hủy
                                        </button>
                                      ) : (
                                        <button
                                          className="btn btn-outline-danger rounded-pill"
                                          onClick={() => openCancelModal(order)}
                                        >
                                          Hủy đơn hàng
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  <nav>
                    <ul className="pagination pagination-lg">
                      <li
                        className={`page-item ${
                          currentPage === 1 ? "disabled" : ""
                        }`}
                      >
                        <button
                          className="page-link rounded-pill"
                          onClick={() =>
                            setCurrentPage((p) => Math.max(p - 1, 1))
                          }
                          disabled={currentPage === 1}
                        >
                          Trước
                        </button>
                      </li>
                      {[...Array(totalPages)].map((_, i) => (
                        <li
                          key={i + 1}
                          className={`page-item ${
                            currentPage === i + 1 ? "active" : ""
                          }`}
                        >
                          <button
                            className="page-link rounded-pill"
                            style={
                              currentPage === i + 1
                                ? {
                                    backgroundColor: "#ee4d2d",
                                    borderColor: "#ee4d2d",
                                  }
                                : {}
                            }
                            onClick={() => setCurrentPage(i + 1)}
                          >
                            {i + 1}
                          </button>
                        </li>
                      ))}
                      <li
                        className={`page-item ${
                          currentPage === totalPages ? "disabled" : ""
                        }`}
                      >
                        <button
                          className="page-link rounded-pill"
                          onClick={() =>
                            setCurrentPage((p) => Math.min(p + 1, totalPages))
                          }
                          disabled={currentPage === totalPages}
                        >
                          Sau
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}

              {showSuccessToast && (
                <div
                  className="position-fixed"
                  style={{ bottom: "20px", right: "20px", zIndex: 9999 }}
                >
                  <div className="alert alert-success shadow-lg border-0 rounded-4 p-4 d-flex align-items-center">
                    <i className="bi bi-check-circle-fill fs-2 me-3 text-success"></i>
                    <div>
                      <strong>Hủy đơn hàng thành công!</strong>
                      <small>
                        Đơn hàng đã được chuyển sang trạng thái "Đã huỷ"
                      </small>
                    </div>
                    <button
                      type="button"
                      className="btn-close ms-4"
                      onClick={() => setShowSuccessToast(false)}
                    />
                  </div>
                </div>
              )}

              <div
                className={`modal fade ${showCancelModal ? "show" : ""}`}
                style={{ display: showCancelModal ? "block" : "none" }}
                tabIndex="-1"
              >
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content border-danger">
                    <div className="modal-header border-0">
                      <h5 className="modal-title text-danger">
                        Xác nhận hủy đơn hàng
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        onClick={() => setShowCancelModal(false)}
                      ></button>
                    </div>
                    <div className="modal-body">
                      <p>
                        Bạn có chắc chắn muốn <strong>hủy đơn hàng</strong> này
                        không?
                      </p>
                      {orderToCancel && (
                        <div className="bg-light p-3 rounded">
                          <strong>Mã đơn:</strong> {orderToCancel.code}
                          <br />
                          <strong>Tổng tiền:</strong>{" "}
                          {formatCurrency(orderToCancel.total)} đ
                        </div>
                      )}
                    </div>
                    <div className="modal-footer border-0">
                      <button
                        type="button"
                        className="btn btn-secondary rounded-pill px-4"
                        onClick={() => setShowCancelModal(false)}
                      >
                        Quay lại
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger rounded-pill px-4"
                        onClick={confirmCancelOrder}
                        disabled={cancelling}
                      >
                        {cancelling ? "Đang xử lý..." : "Xác nhận hủy"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {showCancelModal && (
                <div className="modal-backdrop fade show"></div>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{ minHeight: "60vh" }}
      >
        <div
          className="spinner-border text-warning"
          style={{ width: "4rem", height: "4rem" }}
          role="status"
        ></div>
        <p className="mt-3 fs-5">Đang tải thông tin...</p>
      </div>
    );
  }

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      />
      <div
        className="profile-page-wrapper"
        style={{
          paddingTop: TOP_OFFSET,
          paddingBottom: 60,
          backgroundColor: "#f8f9fa",
          minHeight: "100vh",
        }}
      >
        <div className="container" style={{ maxWidth: "1400px" }}>
          <div className="row g-4">
            <div className="col-lg-3">
              <div
                className="card border-0 shadow-sm rounded-4 p-3 sticky-top"
                style={{ top: TOP_OFFSET + 20 }}
              >
                <div className="d-flex align-items-center mb-4">
                  <div
                    className="rounded-circle bg-warning text-white d-flex align-items-center justify-content-center me-3"
                    style={{ width: 60, height: 60 }}
                  >
                    <i className="bi bi-person-fill fs-3"></i>
                  </div>
                  <div>
                    <h5 className="mb-0">Xin chào</h5>
                    <strong>{formData.name || "Khách"}</strong>
                  </div>
                </div>
                <hr />
                <button
                  className={`btn w-100 text-start mb-2 rounded-pill py-3 ${
                    activeTab === "profile"
                      ? "btn-warning text-white"
                      : "btn-light"
                  } fw-medium`}
                  onClick={() => setActiveTab("profile")}
                >
                  <i className="bi bi-person-badge me-3"></i> Hồ sơ của tôi
                </button>
                <button
                  className={`btn w-100 text-start rounded-pill py-3 ${
                    activeTab === "orders"
                      ? "btn-danger text-white"
                      : "btn-light"
                  } fw-medium`}
                  onClick={() => setActiveTab("orders")}
                >
                  <i className="bi bi-bag-check me-3"></i> Lịch sử đơn hàng
                </button>
              </div>
            </div>
            <div className="col-lg-9">
              {activeTab === "profile" ? renderProfileTab() : renderOrdersTab()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfileForm;