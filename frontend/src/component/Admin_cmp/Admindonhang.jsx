// // /* eslint-disable no-unused-vars */

// // // src/component/Admin_cmp/Admindonhang.jsx
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import {
// //   FiSearch,
// //   FiPackage,
// //   FiClock,
// //   FiTruck,
// //   FiCheckCircle,
// //   FiXCircle,
// //   FiEye,
// //   FiRefreshCw,
// //   FiTag,
// //   FiUser,
// //   FiMapPin,
// //   FiDollarSign,
// //   FiFileText,
// //   FiImage,
// //   FiCpu,
// // } from "react-icons/fi";

// // import AdminSidebar from "./sidebar.jsx";
// // import "../../assets/css/sb-admin-2.min.css";
// // import "../../assets/css/sb-admin-2.css";

// // // Cấu hình trạng thái đơn hàng
// // const TRANG_THAI = {
// //   "cho-xac-nhan": {
// //     label: "Chờ xác nhận",
// //     color: "bg-warning text-dark",
// //     icon: FiClock,
// //   },
// //   "da-xac-nhan": {
// //     label: "Đã xác nhận",
// //     color: "bg-info text-white",
// //     icon: FiPackage,
// //   },
// //   "dang-chuan-bi": {
// //     label: "Đang chuẩn bị",
// //     color: "bg-primary text-white",
// //     icon: FiPackage,
// //   },
// //   "dang-giao": {
// //     label: "Đang giao",
// //     color: "bg-purple text-white",
// //     icon: FiTruck,
// //   },
// //   "hoan-thanh": {
// //     label: "Hoàn thành",
// //     color: "bg-success text-white",
// //     icon: FiCheckCircle,
// //   },
// //   "da-huy": { label: "Đã hủy", color: "bg-danger text-white", icon: FiXCircle },
// //   // "tra-hang": {
// //   //   label: "Trả hàng",
// //   //   color: "bg-orange text-white",
// //   //   icon: FiRefreshCw,
// //   // },
// //   // "hoan-tien": {
// //   //   label: "Hoàn tiền",
// //   //   color: "bg-dark text-white",
// //   //   icon: FiDollarSign,
// //   // },
// // };

// // // Trạng thái thanh toán
// // const TRANG_THAI_THANH_TOAN = {
// //   "da-thanh-toan": { label: "Đã thanh toán", color: "bg-success text-white" },
// //   "chua-thanh-toan": {
// //     label: "Chưa thanh toán",
// //     color: "bg-danger text-white",
// //   },
// //   "cho-xac-nhan-chuyen-khoan": {
// //     label: "Chờ xác nhận CK",
// //     color: "bg-warning text-dark",
// //   },
// //   "thanh-toan-that-bai": {
// //     label: "Thanh toán thất bại",
// //     color: "bg-danger text-white",
// //   },
// //   // "da-hoan-tien": { label: "Đã hoàn tiền", color: "bg-secondary text-white" },
// // };

// // // Phương thức thanh toán
// // const PHUONG_THUC = {
// //   "chuyen-khoan": "Chuyển khoản",
// //   "tien-mat": "Tiền mặt",
// //   cod: "COD",
// //   momo: "MoMo",
// //   zalopay: "ZaloPay",
// //   vnpay: "VNPay",
// //   shopeepay: "ShopeePay",
// //   stripe: "Stripe",
// // };

// // // Render thông số kỹ thuật
// // const renderSpecifications = (specs) => {
// //   if (!specs || Object.keys(specs).length === 0) {
// //     return (
// //       <p className="text-muted fst-italic mb-0">Không có thông số kỹ thuật</p>
// //     );
// //   }
// //   return (
// //     <div className="specifications-grid">
// //       {(specs.screen || specs.chipset || specs.battery || specs.camera) && (
// //         <div className="spec-group">
// //           <h6 className="text-primary mb-3">Thông số chính</h6>
// //           {specs.screen && (
// //             <div>
// //               <strong>Màn hình:</strong> {specs.screen}
// //             </div>
// //           )}
// //           {specs.chipset && (
// //             <div>
// //               <strong>Chip:</strong> {specs.chipset}
// //             </div>
// //           )}
// //           {specs.battery && (
// //             <div>
// //               <strong>Pin:</strong> {specs.battery}
// //             </div>
// //           )}
// //           {specs.camera && (
// //             <div>
// //               <strong>Camera:</strong> {specs.camera}
// //             </div>
// //           )}
// //         </div>
// //       )}
// //       {(specs.Colors || specs.Storages) && (
// //         <div className="spec-group">
// //           <h6 className="text-success mb-3">Phiên bản có sẵn</h6>
// //           {specs.Colors?.length > 0 && (
// //             <div>
// //               <strong>Màu sắc:</strong> {specs.Colors.join(", ")}
// //             </div>
// //           )}
// //           {specs.Storages?.length > 0 && (
// //             <div>
// //               <strong>Dung lượng:</strong> {specs.Storages.join(", ")}
// //             </div>
// //           )}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default function Admindonhang() {
// //   const [donHangs, setDonHangs] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [filterStatus, setFilterStatus] = useState("");
// //   const [filterPayment, setFilterPayment] = useState("");
// //   const [sortOrder, setSortOrder] = useState("-1");
// //   const [selected, setSelected] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [totalPages, setTotalPages] = useState(1);

// //   // Edit trạng thái
// //   const [editingStatus, setEditingStatus] = useState(false);
// //   const [editingPayment, setEditingPayment] = useState(false);
// //   const [newStatus, setNewStatus] = useState("");
// //   const [newPaymentStatus, setNewPaymentStatus] = useState("");
// //   const [saving, setSaving] = useState(false);

// //   const fetchDonHangs = async (page = 1) => {
// //     setLoading(true);
// //     try {
// //       const res = await axios.get("http://localhost:5000/api/admindonhang", {
// //         params: {
// //           page,
// //           limit: 12,
// //           search: search.trim() || undefined,
// //           trangThai: filterStatus || undefined,
// //           trangThaiThanhToan: filterPayment || undefined,
// //           sort: sortOrder === "-1" ? "newest" : "oldest",
// //         },
// //         withCredentials: true,
// //       });
// //       setDonHangs(res.data.data || []);
// //       setCurrentPage(res.data.pagination?.page || 1);
// //       setTotalPages(res.data.pagination?.pages || 1);
// //     } catch (err) {
// //       alert("Không thể tải dữ liệu đơn hàng!");
// //       setDonHangs([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     const timer = setTimeout(() => fetchDonHangs(1), 300);
// //     return () => clearTimeout(timer);
// //   }, [search, filterStatus, filterPayment, sortOrder]);

// //   useEffect(() => {
// //     fetchDonHangs(1);
// //   }, []);

// //   // CẬP NHẬT TRẠNG THÁI - GỌI ĐÚNG API CỦA BẠN
// //   const handleUpdateStatus = async () => {
// //     if (!selected) return;
// //     setSaving(true);
// //     try {
// //       const updateData = {};
// //       if (editingStatus && newStatus !== selected.trangThai) {
// //         updateData.trangThai = newStatus;
// //       }
// //       if (editingPayment && newPaymentStatus !== selected.trangThaiThanhToan) {
// //         updateData.trangThaiThanhToan = newPaymentStatus;
// //       }

// //       if (Object.keys(updateData).length === 0) {
// //         setEditingStatus(false);
// //         setEditingPayment(false);
// //         setSaving(false);
// //         return;
// //       }

// //       const res = await axios.put(
// //         `http://localhost:5000/api/admindonhang/${selected._id}`,
// //         updateData,
// //         { withCredentials: true }
// //       );

// //       const updated = res.data.data;
// //       setDonHangs((prev) =>
// //         prev.map((d) => (d._id === updated._id ? updated : d))
// //       );
// //       setSelected(updated);
// //       alert("Cập nhật thành công!");
// //       setEditingStatus(false);
// //       setEditingPayment(false);
// //     } catch (err) {
// //       alert("Lỗi: " + (err.response?.data?.message || "Không thể cập nhật"));
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const formatPrice = (price) =>
// //     price ? Number(price).toLocaleString("vi-VN") + "đ" : "0đ";
// //   const getStatus = (status) =>
// //     TRANG_THAI[status] || {
// //       label: "Không rõ",
// //       color: "bg-secondary",
// //       icon: FiPackage,
// //     };

// //   return (
// //     <div id="wrapper">
// //       <AdminSidebar />
// //       <div id="content-wrapper" className="d-flex flex-column">
// //         <div id="content">
// //           <div className="container-fluid mt-4">
// //             <div className="d-sm-flex align-items-center justify-content-between mb-4">
// //               <h1 className="h3 mb-0 text-gray-800 font-weight-bold">
// //                 Quản Lý Đơn Hàng
// //               </h1>
// //             </div>

// //             {/* Bộ lọc */}
// //             <div className="card shadow mb-4">
// //               <div className="card-body">
// //                 <div className="row g-3 align-items-end">
// //                   <div className="col-lg-4">
// //                     <label className="form-label fw-bold">Tìm kiếm</label>
// //                     <input
// //                       type="text"
// //                       className="form-control"
// //                       placeholder="Mã đơn, tên, email, SĐT..."
// //                       value={search}
// //                       onChange={(e) => setSearch(e.target.value)}
// //                     />
// //                   </div>
// //                   <div className="col-lg-2">
// //                     <label className="form-label fw-bold">Trạng thái</label>
// //                     <select
// //                       className="form-select"
// //                       value={filterStatus}
// //                       onChange={(e) => setFilterStatus(e.target.value)}
// //                     >
// //                       <option value="">Tất cả</option>
// //                       {Object.entries(TRANG_THAI).map(([k, v]) => (
// //                         <option key={k} value={k}>
// //                           {v.label}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   </div>
// //                   <div className="col-lg-3">
// //                     <label className="form-label fw-bold">Thanh toán</label>
// //                     <select
// //                       className="form-select"
// //                       value={filterPayment}
// //                       onChange={(e) => setFilterPayment(e.target.value)}
// //                     >
// //                       <option value="">Tất cả</option>
// //                       {Object.entries(TRANG_THAI_THANH_TOAN).map(
// //                         ([key, val]) => (
// //                           <option key={key} value={key}>
// //                             {val.label}
// //                           </option>
// //                         )
// //                       )}
// //                     </select>
// //                   </div>
// //                   <div className="col-lg-2">
// //                     <label className="form-label fw-bold">Sắp xếp</label>
// //                     <select
// //                       className="form-select"
// //                       value={sortOrder}
// //                       onChange={(e) => setSortOrder(e.target.value)}
// //                     >
// //                       <option value="-1">Mới nhất</option>
// //                       <option value="1">Cũ nhất</option>
// //                     </select>
// //                   </div>
// //                   <div className="col-lg-1">
// //                     <button
// //                       onClick={() => fetchDonHangs(currentPage)}
// //                       className="btn btn-primary w-100"
// //                     >
// //                       Refresh
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Bảng đơn hàng */}
// //             {loading ? (
// //               <div className="text-center py-5">
// //                 <div
// //                   className="spinner-border text-primary"
// //                   style={{ width: "3rem", height: "3rem" }}
// //                 ></div>
// //               </div>
// //             ) : (
// //               <div className="card shadow">
// //                 <div className="card-body p-0">
// //                   <div className="table-responsive">
// //                     <table className="table table-hover mb-0 align-middle">
// //                       <thead className="table-dark">
// //                         <tr>
// //                           <th>Mã đơn</th>
// //                           <th>Khách hàng</th>
// //                           <th className="text-center">SL</th>
// //                           <th className="text-end">Tổng tiền</th>
// //                           <th className="text-center">Phương thức</th>
// //                           <th className="text-center">Thanh toán</th>
// //                           <th className="text-center">Trạng thái</th>
// //                           <th>Ngày đặt</th>
// //                           <th>Hành động</th>
// //                         </tr>
// //                       </thead>
// //                       <tbody>
// //                         {donHangs.length === 0 ? (
// //                           <tr>
// //                             <td
// //                               colSpan="9"
// //                               className="text-center py-5 text-muted"
// //                             >
// //                               Không có đơn hàng
// //                             </td>
// //                           </tr>
// //                         ) : (
// //                           donHangs.map((dh) => {
// //                             const status = getStatus(dh.trangThai);
// //                             const payLabel =
// //                               TRANG_THAI_THANH_TOAN[
// //                                 dh.trangThaiThanhToan || "chua-thanh-toan"
// //                               ]?.label || "Chưa thanh toán";
// //                             const payColor =
// //                               TRANG_THAI_THANH_TOAN[
// //                                 dh.trangThaiThanhToan || "chua-thanh-toan"
// //                               ]?.color || "bg-danger text-white";

// //                             return (
// //                               <tr key={dh._id}>
// //                                 <td>
// //                                   <strong className="text-primary">
// //                                     #{dh.maDonHang}
// //                                   </strong>
// //                                 </td>
// //                                 <td>
// //                                   <div className="fw-bold">
// //                                     {dh.user?.name || "Khách lẻ"}
// //                                   </div>
// //                                   <small className="text-muted">
// //                                     {dh.user?.phoneNumber ||
// //                                       dh.user?.email ||
// //                                       "—"}
// //                                   </small>
// //                                 </td>
// //                                 <td className="text-center">
// //                                   <span className="bg-info text-white px-3 py-2 rounded">
// //                                     {dh.tongSoLuong}
// //                                   </span>
// //                                 </td>
// //                                 <td className="text-end text-danger fw-bold">
// //                                   {formatPrice(dh.tongTien)}
// //                                 </td>
// //                                 <td className="text-center">
// //                                   <span
// //                                     className={`px-3 py-2 rounded ${
// //                                       [
// //                                         "chuyen-khoan",
// //                                         "momo",
// //                                         "zalopay",
// //                                       ].includes(dh.phuongThucThanhToan)
// //                                         ? "bg-success text-white"
// //                                         : "bg-warning text-dark"
// //                                     }`}
// //                                   >
// //                                     {PHUONG_THUC[dh.phuongThucThanhToan] ||
// //                                       dh.phuongThucThanhToan}
// //                                   </span>
// //                                 </td>
// //                                 <td className="text-center">
// //                                   <span
// //                                     className={`px-3 py-2 rounded ${payColor}`}
// //                                   >
// //                                     {payLabel}
// //                                   </span>
// //                                 </td>
// //                                 <td className="text-center">
// //                                   <span
// //                                     className={`${status.color} px-3 py-2 rounded d-inline-flex align-items-center`}
// //                                   >
// //                                     <status.icon className="me-1" />
// //                                     {status.label}
// //                                   </span>
// //                                 </td>
// //                                 <td className="text-nowrap">
// //                                   <div className="fw-bold">
// //                                     {new Date(dh.createdAt).toLocaleDateString(
// //                                       "vi-VN"
// //                                     )}
// //                                   </div>
// //                                   <small className="text-muted">
// //                                     {new Date(dh.createdAt).toLocaleTimeString(
// //                                       "vi-VN",
// //                                       {
// //                                         hour: "2-digit",
// //                                         minute: "2-digit",
// //                                         second: "2-digit",
// //                                       }
// //                                     )}
// //                                   </small>
// //                                 </td>
// //                                 <td>
// //                                   <button
// //                                     onClick={() => {
// //                                       setSelected(dh);
// //                                       setEditingStatus(false);
// //                                       setEditingPayment(false);
// //                                     }}
// //                                     className="btn btn-sm btn-outline-primary"
// //                                   >
// //                                     Xem
// //                                   </button>
// //                                 </td>
// //                               </tr>
// //                             );
// //                           })
// //                         )}
// //                       </tbody>
// //                     </table>
// //                   </div>
// //                 </div>
// //               </div>
// //             )}

// //             {/* MODAL CHI TIẾT + EDIT */}
// //             {selected && (
// //               <div
// //                 className="modal fade show d-block"
// //                 style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
// //                 tabIndex="-1"
// //               >
// //                 <div className="modal-dialog modal-xl modal-dialog-scrollable">
// //                   <div className="modal-content shadow-lg border-0">
// //                     <div className="modal-header bg-gradient-primary text-white">
// //                       <h4 className="modal-title fw-bold">
// //                         CHI TIẾT ĐƠN HÀNG #{selected.maDonHang}
// //                       </h4>
// //                       <button
// //                         type="button"
// //                         className="btn-close btn-close-white"
// //                         onClick={() => setSelected(null)}
// //                       ></button>
// //                     </div>

// //                     <div className="modal-body py-4">
// //                       <div className="row g-4 mb-4">
// //                         <div className="col-lg-4">
// //                           <div className="card h-100 border-0 shadow-sm">
// //                             <div className="card-header bg-light fw-bold">
// //                               Khách hàng
// //                             </div>
// //                             <div className="card-body">
// //                               <p>
// //                                 <strong>Họ tên:</strong>{" "}
// //                                 {selected.user?.name || "Khách lẻ"}
// //                               </p>
// //                               <p>
// //                                 <strong>Email:</strong>{" "}
// //                                 {selected.user?.email || "—"}
// //                               </p>
// //                               <p>
// //                                 <strong>SĐT:</strong>{" "}
// //                                 {selected.user?.phoneNumber || "—"}
// //                               </p>
// //                             </div>
// //                           </div>
// //                         </div>
// //                         <div className="col-lg-4">
// //                           <div className="card h-100 border-0 shadow-sm">
// //                             <div className="card-header bg-light fw-bold">
// //                               Địa chỉ giao
// //                             </div>
// //                             <div className="card-body">
// //                               <p>
// //                                 <strong>Người nhận:</strong>{" "}
// //                                 {selected.diaChiGiaoHang?.hoTen || "—"}
// //                               </p>
// //                               <p>
// //                                 <strong>SĐT:</strong>{" "}
// //                                 {selected.diaChiGiaoHang?.soDienThoai || "—"}
// //                               </p>
// //                               <p className="small text-muted">
// //                                 {[
// //                                   selected.diaChiGiaoHang?.diaChiChiTiet,
// //                                   selected.diaChiGiaoHang?.phuongXa,
// //                                   selected.diaChiGiaoHang?.quanHuyen,
// //                                   selected.diaChiGiaoHang?.tinhThanh,
// //                                 ]
// //                                   .filter(Boolean)
// //                                   .join(", ")}
// //                               </p>
// //                             </div>
// //                           </div>
// //                         </div>
// //                         <div className="col-lg-4">
// //                           <div className="card h-100 border-0 shadow-sm">
// //                             <div className="card-header bg-light fw-bold">
// //                               Thanh toán
// //                             </div>
// //                             <div className="card-body">
// //                               <p>
// //                                 <strong>Phương thức:</strong>{" "}
// //                                 {PHUONG_THUC[selected.phuongThucThanhToan] ||
// //                                   selected.phuongThucThanhToan}
// //                               </p>
// //                               <p>
// //                                 <strong>Trạng thái:</strong>
// //                                 <span
// //                                   className={`${
// //                                     TRANG_THAI_THANH_TOAN[
// //                                       selected.trangThaiThanhToan ||
// //                                         "chua-thanh-toan"
// //                                     ]?.color
// //                                   } px-3 py-1 rounded ms-2`}
// //                                 >
// //                                   {
// //                                     TRANG_THAI_THANH_TOAN[
// //                                       selected.trangThaiThanhToan ||
// //                                         "chua-thanh-toan"
// //                                     ]?.label
// //                                   }
// //                                 </span>
// //                               </p>
// //                               <hr />
// //                               <h4 className="text-end text-danger fw-bold">
// //                                 {formatPrice(selected.tongTien)}
// //                               </h4>
// //                             </div>
// //                           </div>
// //                         </div>
// //                       </div>

// //                       {/* 2 Ô CHỈNH SỬA */}
// //                       <div className="row g-4">
// //                         <div className="col-lg-6">
// //                           <div className="card border-0 shadow-sm">
// //                             <div className="card-header bg-light d-flex justify-content-between align-items-center">
// //                               <strong>Trạng thái đơn hàng</strong>
// //                               {selected.trangThai !== "hoan-thanh" &&
// //                                 !editingPayment && (
// //                                   <button
// //                                     className="btn btn-sm btn-outline-primary"
// //                                     onClick={() => {
// //                                       setEditingStatus(true);
// //                                       setNewStatus(selected.trangThai);
// //                                     }}
// //                                     disabled={saving}
// //                                   >
// //                                     Chỉnh sửa
// //                                   </button>
// //                                 )}
// //                             </div>
// //                             <div className="card-body">
// //                               {editingStatus ? (
// //                                 <div className="d-flex gap-2">
// //                                   <select
// //                                     className="form-select"
// //                                     value={newStatus}
// //                                     onChange={(e) =>
// //                                       setNewStatus(e.target.value)
// //                                     }
// //                                   >
// //                                     {Object.entries(TRANG_THAI).map(
// //                                       ([k, v]) => (
// //                                         <option key={k} value={k}>
// //                                           {v.label}
// //                                         </option>
// //                                       )
// //                                     )}
// //                                   </select>
// //                                   <button
// //                                     className="btn btn-success btn-sm"
// //                                     onClick={handleUpdateStatus}
// //                                     disabled={saving}
// //                                   >
// //                                     Lưu
// //                                   </button>
// //                                   <button
// //                                     className="btn btn-secondary btn-sm"
// //                                     onClick={() => setEditingStatus(false)}
// //                                     disabled={saving}
// //                                   >
// //                                     Hủy
// //                                   </button>
// //                                 </div>
// //                               ) : (
// //                                 <span
// //                                   className={`px-4 py-2 rounded fs-5 ${
// //                                     getStatus(selected.trangThai).color
// //                                   }`}
// //                                 >
// //                                   {getStatus(selected.trangThai).label}
// //                                 </span>
// //                               )}
// //                             </div>
// //                           </div>
// //                         </div>

// //                         <div className="col-lg-6">
// //                           <div className="card border-0 shadow-sm">
// //                             <div className="card-header bg-light d-flex justify-content-between align-items-center">
// //                               <strong>Trạng thái thanh toán</strong>
// //                               {selected.trangThaiThanhToan !==
// //                                 "da-thanh-toan" &&
// //                                 !editingStatus && (
// //                                   <button
// //                                     className="btn btn-sm btn-success"
// //                                     onClick={() => {
// //                                       setEditingPayment(true);
// //                                       setNewPaymentStatus("da-thanh-toan");
// //                                     }}
// //                                     disabled={saving}
// //                                   >
// //                                     Đánh dấu đã thanh toán
// //                                   </button>
// //                                 )}
// //                             </div>
// //                             <div className="card-body">
// //                               {editingPayment ? (
// //                                 <div className="d-flex gap-2">
// //                                   <select
// //                                     className="form-select"
// //                                     value={newPaymentStatus}
// //                                     onChange={(e) =>
// //                                       setNewPaymentStatus(e.target.value)
// //                                     }
// //                                   >
// //                                     <option value="chua-thanh-toan">
// //                                       Chưa thanh toán
// //                                     </option>
// //                                     <option value="cho-xac-nhan-chuyen-khoan">
// //                                       Chờ xác nhận CK
// //                                     </option>
// //                                     <option value="da-thanh-toan">
// //                                       Đã thanh toán
// //                                     </option>
// //                                     <option value="thanh-toan-that-bai">
// //                                       Thanh toán thất bại
// //                                     </option>
// //                                     <option value="da-hoan-tien">
// //                                       Đã hoàn tiền
// //                                     </option>
// //                                   </select>
// //                                   <button
// //                                     className="btn btn-success btn-sm"
// //                                     onClick={handleUpdateStatus}
// //                                     disabled={saving}
// //                                   >
// //                                     Lưu
// //                                   </button>
// //                                   <button
// //                                     className="btn btn-secondary btn-sm"
// //                                     onClick={() => setEditingPayment(false)}
// //                                     disabled={saving}
// //                                   >
// //                                     Hủy
// //                                   </button>
// //                                 </div>
// //                               ) : (
// //                                 <span
// //                                   className={`px-4 py-2 rounded fs-5 ${
// //                                     TRANG_THAI_THANH_TOAN[
// //                                       selected.trangThaiThanhToan ||
// //                                         "chua-thanh-toan"
// //                                     ]?.color
// //                                   }`}
// //                                 >
// //                                   {
// //                                     TRANG_THAI_THANH_TOAN[
// //                                       selected.trangThaiThanhToan ||
// //                                         "chua-thanh-toan"
// //                                     ]?.label
// //                                   }
// //                                 </span>
// //                               )}
// //                             </div>
// //                           </div>
// //                         </div>
// //                       </div>

// //                       {/* Ghi chú & ảnh chứng từ & sản phẩm */}
// //                       {selected.ghiChu && (
// //                         <div className="alert alert-info mt-4">
// //                           <strong>Ghi chú:</strong> {selected.ghiChu}
// //                         </div>
// //                       )}
// //                       {selected.anhChungTu?.length > 0 && (
// //                         <div className="mt-4">
// //                           <h5 className="fw-bold text-primary">Ảnh chứng từ</h5>
// //                           <div className="row g-3">
// //                             {selected.anhChungTu.map((url, i) => (
// //                               <div key={i} className="col-md-4">
// //                                 <a
// //                                   href={`http://localhost:5000${url}`}
// //                                   target="_blank"
// //                                   rel="noopener noreferrer"
// //                                 >
// //                                   <img
// //                                     src={`http://localhost:5000${url}`}
// //                                     className="img-fluid rounded shadow"
// //                                     style={{
// //                                       maxHeight: "250px",
// //                                       objectFit: "cover",
// //                                     }}
// //                                     alt="Chứng từ"
// //                                   />
// //                                 </a>
// //                               </div>
// //                             ))}
// //                           </div>
// //                         </div>
// //                       )}

// //                       <h4 className="mt-5 mb-4 text-primary border-bottom pb-3">
// //                         Sản phẩm ({selected.tongSoLuong} món)
// //                       </h4>
// //                       {selected.items?.map((item, i) => (
// //                         <div key={i} className="card shadow-sm mb-4 border-0">
// //                           <div className="card-body p-4">
// //                             <div className="row align-items-start">
// //                               <div className="col-md-2 text-center">
// //                                 <img
// //                                   src={
// //                                     item.hinhAnh
// //                                       ? `http://localhost:5000${item.hinhAnh}`
// //                                       : "/images/no-image.jpg"
// //                                   }
// //                                   className="img-fluid rounded shadow"
// //                                   style={{
// //                                     maxHeight: "140px",
// //                                     objectFit: "cover",
// //                                   }}
// //                                   alt={item.tenSanPham}
// //                                 />
// //                               </div>
// //                               <div className="col-md-5">
// //                                 <h5 className="fw-bold">{item.tenSanPham}</h5>
// //                                 <div className="d-flex gap-2 mb-2">
// //                                   {item.thuocTinh?.mauSac && (
// //                                     <span className="badge bg-secondary">
// //                                       {item.thuocTinh.mauSac}
// //                                     </span>
// //                                   )}
// //                                   {item.thuocTinh?.kichThuoc && (
// //                                     <span className="badge bg-secondary">
// //                                       {item.thuocTinh.kichThuoc}
// //                                     </span>
// //                                   )}
// //                                 </div>
// //                                 <p className="text-muted mb-0">
// //                                   {item.soLuong} × {formatPrice(item.giaBan)} ={" "}
// //                                   <strong className="text-primary">
// //                                     {formatPrice(item.thanhTien)}
// //                                   </strong>
// //                                 </p>
// //                               </div>
// //                               <div className="col-md-5">
// //                                 <div className="border-start ps-4">
// //                                   <h6 className="text-success fw-bold mb-3">
// //                                     Thông số
// //                                   </h6>
// //                                   {renderSpecifications(
// //                                     item.specifications ||
// //                                       item.thongSoKyThuat ||
// //                                       {}
// //                                   )}
// //                                 </div>
// //                               </div>
// //                             </div>
// //                           </div>
// //                         </div>
// //                       ))}
// //                     </div>

// //                     <div className="modal-footer bg-light">
// //                       <button
// //                         className="btn btn-lg btn-secondary px-5"
// //                         onClick={() => setSelected(null)}
// //                       >
// //                         Đóng
// //                       </button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       <style jsx>{`
// //         .bg-purple {
// //           background-color: #6f42c1 !important;
// //         }
// //         .bg-orange {
// //           background-color: #fd7e14 !important;
// //         }
// //         .specifications-grid {
// //           display: grid;
// //           gap: 1rem;
// //           font-size: 0.95rem;
// //         }
// //         .spec-group {
// //           background: #f8f9fa;
// //           padding: 1rem;
// //           border-radius: 12px;
// //           border-left: 4px solid #007bff;
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }


// /* eslint-disable no-unused-vars */

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   FiSearch,
//   FiPackage,
//   FiClock,
//   FiTruck,
//   FiCheckCircle,
//   FiXCircle,
//   FiEye,
//   FiRefreshCw,
//   FiTag,
//   FiUser,
//   FiMapPin,
//   FiDollarSign,
//   FiFileText,
//   FiImage,
//   FiCpu,
// } from "react-icons/fi";

// import AdminSidebar from "./sidebar.jsx";
// import "../../assets/css/sb-admin-2.min.css";
// import "../../assets/css/sb-admin-2.css";

// // Cấu hình trạng thái đơn hàng
// const TRANG_THAI = {
//   "cho-xac-nhan": {
//     label: "Chờ xác nhận",
//     color: "bg-warning text-dark",
//     icon: FiClock,
//   },
//   "da-xac-nhan": {
//     label: "Đã xác nhận",
//     color: "bg-info text-white",
//     icon: FiPackage,
//   },
//   "dang-chuan-bi": {
//     label: "Đang chuẩn bị",
//     color: "bg-primary text-white",
//     icon: FiPackage,
//   },
//   "dang-giao": {
//     label: "Đang giao",
//     color: "bg-purple text-white",
//     icon: FiTruck,
//   },
//   "hoan-thanh": {
//     label: "Hoàn thành",
//     color: "bg-success text-white",
//     icon: FiCheckCircle,
//   },
//   "da-huy": { label: "Đã hủy", color: "bg-danger text-white", icon: FiXCircle },
// };

// // Trạng thái thanh toán
// const TRANG_THAI_THANH_TOAN = {
//   "da-thanh-toan": { label: "Đã thanh toán", color: "bg-success text-white" },
//   "chua-thanh-toan": {
//     label: "Chưa thanh toán",
//     color: "bg-danger text-white",
//   },
//   "cho-xac-nhan-chuyen-khoan": {
//     label: "Chờ xác nhận CK",
//     color: "bg-warning text-dark",
//   },
//   "thanh-toan-that-bai": {
//     label: "Thanh toán thất bại",
//     color: "bg-danger text-white",
//   },
// };

// // Phương thức thanh toán
// const PHUONG_THUC = {
//   "chuyen-khoan": "Chuyển khoản",
//   "tien-mat": "Tiền mặt",
//   cod: "COD",
//   momo: "MoMo",
//   zalopay: "ZaloPay",
//   vnpay: "VNPay",
//   shopeepay: "ShopeePay",
//   stripe: "Stripe",
// };

// // Render thông số kỹ thuật
// const renderSpecifications = (specs) => {
//   if (!specs || Object.keys(specs).length === 0) {
//     return (
//       <p className="text-muted fst-italic mb-0">Không có thông số kỹ thuật</p>
//     );
//   }
//   return (
//     <div className="specifications-grid">
//       {(specs.screen || specs.chipset || specs.battery || specs.camera) && (
//         <div className="spec-group">
//           <h6 className="text-primary mb-3">Thông số chính</h6>
//           {specs.screen && (
//             <div>
//               <strong>Màn hình:</strong> {specs.screen}
//             </div>
//           )}
//           {specs.chipset && (
//             <div>
//               <strong>Chip:</strong> {specs.chipset}
//             </div>
//           )}
//           {specs.battery && (
//             <div>
//               <strong>Pin:</strong> {specs.battery}
//             </div>
//           )}
//           {specs.camera && (
//             <div>
//               <strong>Camera:</strong> {specs.camera}
//             </div>
//           )}
//         </div>
//       )}
//       {(specs.Colors || specs.Storages) && (
//         <div className="spec-group">
//           <h6 className="text-success mb-3">Phiên bản có sẵn</h6>
//           {specs.Colors?.length > 0 && (
//             <div>
//               <strong>Màu sắc:</strong> {specs.Colors.join(", ")}
//             </div>
//           )}
//           {specs.Storages?.length > 0 && (
//             <div>
//               <strong>Dung lượng:</strong> {specs.Storages.join(", ")}
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default function Admindonhang() {
//   const [donHangs, setDonHangs] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("");
//   const [filterPayment, setFilterPayment] = useState("");
//   const [sortOrder, setSortOrder] = useState("-1");
//   const [selected, setSelected] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalItems, setTotalItems] = useState(0);

//   // Edit trạng thái
//   const [editingStatus, setEditingStatus] = useState(false);
//   const [editingPayment, setEditingPayment] = useState(false);
//   const [newStatus, setNewStatus] = useState("");
//   const [newPaymentStatus, setNewPaymentStatus] = useState("");
//   const [saving, setSaving] = useState(false);

//   const ITEMS_PER_PAGE = 10;

//   const fetchDonHangs = async (page = 1) => {
//     setLoading(true);
//     try {
//       const res = await axios.get("http://localhost:5000/api/admindonhang", {
//         params: {
//           page,
//           limit: ITEMS_PER_PAGE,
//           search: search.trim() || undefined,
//           trangThai: filterStatus || undefined,
//           trangThaiThanhToan: filterPayment || undefined,
//           sort: sortOrder === "-1" ? "newest" : "oldest",
//         },
//         withCredentials: true,
//       });
//       setDonHangs(res.data.data || []);
//       setCurrentPage(res.data.pagination?.page || 1);
//       setTotalPages(res.data.pagination?.pages || 1);
//       setTotalItems(res.data.pagination?.total || 0);
//     } catch (err) {
//       alert("Không thể tải dữ liệu đơn hàng!");
//       setDonHangs([]);
//       setTotalPages(1);
//       setTotalItems(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => fetchDonHangs(1), 300);
//     return () => clearTimeout(timer);
//   }, [search, filterStatus, filterPayment, sortOrder]);

//   useEffect(() => {
//     fetchDonHangs(currentPage);
//   }, [currentPage]);

//   // CẬP NHẬT TRẠNG THÁI
//   const handleUpdateStatus = async () => {
//     if (!selected) return;
//     setSaving(true);
//     try {
//       const updateData = {};
//       if (editingStatus && newStatus !== selected.trangThai) {
//         updateData.trangThai = newStatus;
//       }
//       if (editingPayment && newPaymentStatus !== selected.trangThaiThanhToan) {
//         updateData.trangThaiThanhToan = newPaymentStatus;
//       }

//       if (Object.keys(updateData).length === 0) {
//         setEditingStatus(false);
//         setEditingPayment(false);
//         setSaving(false);
//         return;
//       }

//       const res = await axios.put(
//         `http://localhost:5000/api/admindonhang/${selected._id}`,
//         updateData,
//         { withCredentials: true }
//       );

//       const updated = res.data.data;
//       setDonHangs((prev) =>
//         prev.map((d) => (d._id === updated._id ? updated : d))
//       );
//       setSelected(updated);
//       alert("Cập nhật thành công!");
//       setEditingStatus(false);
//       setEditingPayment(false);
//     } catch (err) {
//       alert("Lỗi: " + (err.response?.data?.message || "Không thể cập nhật"));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const formatPrice = (price) =>
//     price ? Number(price).toLocaleString("vi-VN") + "đ" : "0đ";
//   const getStatus = (status) =>
//     TRANG_THAI[status] || {
//       label: "Không rõ",
//       color: "bg-secondary",
//       icon: FiPackage,
//     };

//   return (
//     <div id="wrapper">
//       <AdminSidebar />
//       <div id="content-wrapper" className="d-flex flex-column">
//         <div id="content">
//           <div className="container-fluid mt-4">
//             <div className="d-sm-flex align-items-center justify-content-between mb-4">
//               <h1 className="h3 mb-0 text-gray-800 font-weight-bold">
//                 Quản Lý Đơn Hàng
//               </h1>
//             </div>

//             {/* Bộ lọc */}
//             <div className="card shadow mb-4">
//               <div className="card-body">
//                 <div className="row g-3 align-items-end">
//                   <div className="col-lg-4">
//                     <label className="form-label fw-bold">Tìm kiếm</label>
//                     <input
//                       type="text"
//                       className="form-control"
//                       placeholder="Mã đơn, tên, email, SĐT..."
//                       value={search}
//                       onChange={(e) => setSearch(e.target.value)}
//                     />
//                   </div>
//                   <div className="col-lg-2">
//                     <label className="form-label fw-bold">Trạng thái</label>
//                     <select
//                       className="form-select"
//                       value={filterStatus}
//                       onChange={(e) => setFilterStatus(e.target.value)}
//                     >
//                       <option value="">Tất cả</option>
//                       {Object.entries(TRANG_THAI).map(([k, v]) => (
//                         <option key={k} value={k}>
//                           {v.label}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   <div className="col-lg-3">
//                     <label className="form-label fw-bold">Thanh toán</label>
//                     <select
//                       className="form-select"
//                       value={filterPayment}
//                       onChange={(e) => setFilterPayment(e.target.value)}
//                     >
//                       <option value="">Tất cả</option>
//                       {Object.entries(TRANG_THAI_THANH_TOAN).map(
//                         ([key, val]) => (
//                           <option key={key} value={key}>
//                             {val.label}
//                           </option>
//                         )
//                       )}
//                     </select>
//                   </div>
//                   <div className="col-lg-2">
//                     <label className="form-label fw-bold">Sắp xếp</label>
//                     <select
//                       className="form-select"
//                       value={sortOrder}
//                       onChange={(e) => setSortOrder(e.target.value)}
//                     >
//                       <option value="-1">Mới nhất</option>
//                       <option value="1">Cũ nhất</option>
//                     </select>
//                   </div>
//                   <div className="col-lg-1">
//                     <button
//                       onClick={() => fetchDonHangs(currentPage)}
//                       className="btn btn-primary w-100"
//                     >
//                       <FiRefreshCw />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Bảng đơn hàng + Phân trang */}
//             <div className="card shadow">
//               <div className="card-body p-0">
//                 {loading ? (
//                   <div className="text-center py-5">
//                     <div
//                       className="spinner-border text-primary"
//                       style={{ width: "3rem", height: "3rem" }}
//                     ></div>
//                   </div>
//                 ) : (
//                   <div className="table-responsive">
//                     <table className="table table-hover mb-0 align-middle">
//                       <thead className="table-dark">
//                         <tr>
//                           <th>Mã đơn</th>
//                           <th>Khách hàng</th>
//                           <th className="text-center">SL</th>
//                           <th className="text-end">Tổng tiền</th>
//                           <th className="text-center">Phương thức</th>
//                           <th className="text-center">Thanh toán</th>
//                           <th className="text-center">Trạng thái</th>
//                           <th>Ngày đặt</th>
//                           <th>Hành động</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {donHangs.length === 0 ? (
//                           <tr>
//                             <td
//                               colSpan="9"
//                               className="text-center py-5 text-muted"
//                             >
//                               Không có đơn hàng nào
//                             </td>
//                           </tr>
//                         ) : (
//                           donHangs.map((dh) => {
//                             const status = getStatus(dh.trangThai);
//                             const payLabel =
//                               TRANG_THAI_THANH_TOAN[
//                                 dh.trangThaiThanhToan || "chua-thanh-toan"
//                               ]?.label || "Chưa thanh toán";
//                             const payColor =
//                               TRANG_THAI_THANH_TOAN[
//                                 dh.trangThaiThanhToan || "chua-thanh-toan"
//                               ]?.color || "bg-danger text-white";

//                             return (
//                               <tr key={dh._id}>
//                                 <td>
//                                   <strong className="text-primary">
//                                     #{dh.maDonHang}
//                                   </strong>
//                                 </td>
//                                 <td>
//                                   <div className="fw-bold">
//                                     {dh.user?.name || "Khách lẻ"}
//                                   </div>
//                                   <small className="text-muted">
//                                     {dh.user?.phoneNumber ||
//                                       dh.user?.email ||
//                                       "—"}
//                                   </small>
//                                 </td>
//                                 <td className="text-center">
//                                   <span className="bg-info text-white px-3 py-2 rounded">
//                                     {dh.tongSoLuong}
//                                   </span>
//                                 </td>
//                                 <td className="text-end text-danger fw-bold">
//                                   {formatPrice(dh.tongTien)}
//                                 </td>
//                                 <td className="text-center">
//                                   <span
//                                     className={`px-3 py-2 rounded ${
//                                       [
//                                         "chuyen-khoan",
//                                         "momo",
//                                         "zalopay",
//                                       ].includes(dh.phuongThucThanhToan)
//                                         ? "bg-success text-white"
//                                         : "bg-warning text-dark"
//                                     }`}
//                                   >
//                                     {PHUONG_THUC[dh.phuongThucThanhToan] ||
//                                       dh.phuongThucThanhToan}
//                                   </span>
//                                 </td>
//                                 <td className="text-center">
//                                   <span
//                                     className={`px-3 py-2 rounded ${payColor}`}
//                                   >
//                                     {payLabel}
//                                   </span>
//                                 </td>
//                                 <td className="text-center">
//                                   <span
//                                     className={`${status.color} px-3 py-2 rounded d-inline-flex align-items-center`}
//                                   >
//                                     <status.icon className="me-1" />
//                                     {status.label}
//                                   </span>
//                                 </td>
//                                 <td className="text-nowrap">
//                                   <div className="fw-bold">
//                                     {new Date(dh.createdAt).toLocaleDateString(
//                                       "vi-VN"
//                                     )}
//                                   </div>
//                                   <small className="text-muted">
//                                     {new Date(dh.createdAt).toLocaleTimeString(
//                                       "vi-VN",
//                                       {
//                                         hour: "2-digit",
//                                         minute: "2-digit",
//                                       }
//                                     )}
//                                   </small>
//                                 </td>
//                                 <td>
//                                   <button
//                                     onClick={() => {
//                                       setSelected(dh);
//                                       setEditingStatus(false);
//                                       setEditingPayment(false);
//                                     }}
//                                     className="btn btn-sm btn-outline-primary"
//                                   >
//                                     <FiEye /> Xem
//                                   </button>
//                                 </td>
//                               </tr>
//                             );
//                           })
//                         )}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>

//               {/* PHÂN TRANG */}
//               {totalPages > 1 && (
//                 <div className="card-footer bg-white border-top py-4">
//                   <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
//                     <div className="text-muted mb-3 mb-md-0">
//                       Hiển thị {(currentPage - 1) * ITEMS_PER_PAGE + 1} -{" "}
//                       {Math.min(currentPage * ITEMS_PER_PAGE, totalItems)} trong{" "}
//                       <strong>{totalItems}</strong> đơn hàng
//                     </div>
//                     <nav>
//                       <ul className="pagination pagination-md mb-0">
//                         <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//                           <button
//                             className="page-link"
//                             onClick={() => fetchDonHangs(currentPage - 1)}
//                             disabled={currentPage === 1}
//                           >
//                             Trước
//                           </button>
//                         </li>

//                         {(() => {
//                           const pages = [];
//                           const start = Math.max(1, currentPage - 2);
//                           const end = Math.min(totalPages, currentPage + 2);

//                           if (start > 1) {
//                             pages.push(
//                               <li key={1} className="page-item">
//                                 <button className="page-link" onClick={() => fetchDonHangs(1)}>
//                                   1
//                                 </button>
//                               </li>
//                             );
//                             if (start > 2) {
//                               pages.push(
//                                 <li key="start-ellipsis" className="page-item disabled">
//                                   <span className="page-link">...</span>
//                                 </li>
//                               );
//                             }
//                           }

//                           for (let i = start; i <= end; i++) {
//                             pages.push(
//                               <li
//                                 key={i}
//                                 className={`page-item ${i === currentPage ? "active" : ""}`}
//                               >
//                                 <button className="page-link" onClick={() => fetchDonHangs(i)}>
//                                   {i}
//                                 </button>
//                               </li>
//                             );
//                           }

//                           if (end < totalPages) {
//                             if (end < totalPages - 1) {
//                               pages.push(
//                                 <li key="end-ellipsis" className="page-item disabled">
//                                   <span className="page-link">...</span>
//                                 </li>
//                               );
//                             }
//                             pages.push(
//                               <li key={totalPages} className="page-item">
//                                 <button className="page-link" onClick={() => fetchDonHangs(totalPages)}>
//                                   {totalPages}
//                                 </button>
//                               </li>
//                             );
//                           }

//                           return pages;
//                         })()}

//                         <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//                           <button
//                             className="page-link"
//                             onClick={() => fetchDonHangs(currentPage + 1)}
//                             disabled={currentPage === totalPages}
//                           >
//                             Sau
//                           </button>
//                         </li>
//                       </ul>
//                     </nav>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* MODAL CHI TIẾT + EDIT */}
//             {selected && (
//               <div
//                 className="modal fade show d-block"
//                 style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
//                 tabIndex="-1"
//               >
//                 <div className="modal-dialog modal-xl modal-dialog-scrollable">
//                   <div className="modal-content shadow-lg border-0">
//                     <div className="modal-header bg-gradient-primary text-white">
//                       <h4 className="modal-title fw-bold">
//                         CHI TIẾT ĐƠN HÀNG #{selected.maDonHang}
//                       </h4>
//                       <button
//                         type="button"
//                         className="btn-close btn-close-white"
//                         onClick={() => setSelected(null)}
//                       ></button>
//                     </div>

//                     <div className="modal-body py-4">
//                       {/* Nội dung modal giữ nguyên như cũ */}
//                       <div className="row g-4 mb-4">
//                         <div className="col-lg-4">
//                           <div className="card h-100 border-0 shadow-sm">
//                             <div className="card-header bg-light fw-bold">
//                               Khách hàng
//                             </div>
//                             <div className="card-body">
//                               <p>
//                                 <strong>Họ tên:</strong>{" "}
//                                 {selected.user?.name || "Khách lẻ"}
//                               </p>
//                               <p>
//                                 <strong>Email:</strong>{" "}
//                                 {selected.user?.email || "—"}
//                               </p>
//                               <p>
//                                 <strong>SĐT:</strong>{" "}
//                                 {selected.user?.phoneNumber || "—"}
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="col-lg-4">
//                           <div className="card h-100 border-0 shadow-sm">
//                             <div className="card-header bg-light fw-bold">
//                               Địa chỉ giao
//                             </div>
//                             <div className="card-body">
//                               <p>
//                                 <strong>Người nhận:</strong>{" "}
//                                 {selected.diaChiGiaoHang?.hoTen || "—"}
//                               </p>
//                               <p>
//                                 <strong>SĐT:</strong>{" "}
//                                 {selected.diaChiGiaoHang?.soDienThoai || "—"}
//                               </p>
//                               <p className="small text-muted">
//                                 {[
//                                   selected.diaChiGiaoHang?.diaChiChiTiet,
//                                   selected.diaChiGiaoHang?.phuongXa,
//                                   selected.diaChiGiaoHang?.quanHuyen,
//                                   selected.diaChiGiaoHang?.tinhThanh,
//                                 ]
//                                   .filter(Boolean)
//                                   .join(", ")}
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="col-lg-4">
//                           <div className="card h-100 border-0 shadow-sm">
//                             <div className="card-header bg-light fw-bold">
//                               Thanh toán
//                             </div>
//                             <div className="card-body">
//                               <p>
//                                 <strong>Phương thức:</strong>{" "}
//                                 {PHUONG_THUC[selected.phuongThucThanhToan] ||
//                                   selected.phuongThucThanhToan}
//                               </p>
//                               <p>
//                                 <strong>Trạng thái:</strong>
//                                 <span
//                                   className={`${
//                                     TRANG_THAI_THANH_TOAN[
//                                       selected.trangThaiThanhToan ||
//                                         "chua-thanh-toan"
//                                     ]?.color
//                                   } px-3 py-1 rounded ms-2`}
//                                 >
//                                   {
//                                     TRANG_THAI_THANH_TOAN[
//                                       selected.trangThaiThanhToan ||
//                                         "chua-thanh-toan"
//                                     ]?.label
//                                   }
//                                 </span>
//                               </p>
//                               <hr />
//                               <h4 className="text-end text-danger fw-bold">
//                                 {formatPrice(selected.tongTien)}
//                               </h4>
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* 2 Ô CHỈNH SỬA */}
//                       <div className="row g-4">
//                         <div className="col-lg-6">
//                           <div className="card border-0 shadow-sm">
//                             <div className="card-header bg-light d-flex justify-content-between align-items-center">
//                               <strong>Trạng thái đơn hàng</strong>
//                               {selected.trangThai !== "hoan-thanh" &&
//                                 !editingPayment && (
//                                   <button
//                                     className="btn btn-sm btn-outline-primary"
//                                     onClick={() => {
//                                       setEditingStatus(true);
//                                       setNewStatus(selected.trangThai);
//                                     }}
//                                     disabled={saving}
//                                   >
//                                     Chỉnh sửa
//                                   </button>
//                                 )}
//                             </div>
//                             <div className="card-body">
//                               {editingStatus ? (
//                                 <div className="d-flex gap-2">
//                                   <select
//                                     className="form-select"
//                                     value={newStatus}
//                                     onChange={(e) =>
//                                       setNewStatus(e.target.value)
//                                     }
//                                   >
//                                     {Object.entries(TRANG_THAI).map(
//                                       ([k, v]) => (
//                                         <option key={k} value={k}>
//                                           {v.label}
//                                         </option>
//                                       )
//                                     )}
//                                   </select>
//                                   <button
//                                     className="btn btn-success btn-sm"
//                                     onClick={handleUpdateStatus}
//                                     disabled={saving}
//                                   >
//                                     Lưu
//                                   </button>
//                                   <button
//                                     className="btn btn-secondary btn-sm"
//                                     onClick={() => setEditingStatus(false)}
//                                     disabled={saving}
//                                   >
//                                     Hủy
//                                   </button>
//                                 </div>
//                               ) : (
//                                 <span
//                                   className={`px-4 py-2 rounded fs-5 ${
//                                     getStatus(selected.trangThai).color
//                                   }`}
//                                 >
//                                   {getStatus(selected.trangThai).label}
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                         </div>

//                         <div className="col-lg-6">
//                           <div className="card border-0 shadow-sm">
//                             <div className="card-header bg-light d-flex justify-content-between align-items-center">
//                               <strong>Trạng thái thanh toán</strong>
//                               {selected.trangThaiThanhToan !==
//                                 "da-thanh-toan" &&
//                                 !editingStatus && (
//                                   <button
//                                     className="btn btn-sm btn-success"
//                                     onClick={() => {
//                                       setEditingPayment(true);
//                                       setNewPaymentStatus("da-thanh-toan");
//                                     }}
//                                     disabled={saving}
//                                   >
//                                     Đánh dấu đã thanh toán
//                                   </button>
//                                 )}
//                             </div>
//                             <div className="card-body">
//                               {editingPayment ? (
//                                 <div className="d-flex gap-2">
//                                   <select
//                                     className="form-select"
//                                     value={newPaymentStatus}
//                                     onChange={(e) =>
//                                       setNewPaymentStatus(e.target.value)
//                                     }
//                                   >
//                                     <option value="chua-thanh-toan">
//                                       Chưa thanh toán
//                                     </option>
//                                     <option value="cho-xac-nhan-chuyen-khoan">
//                                       Chờ xác nhận CK
//                                     </option>
//                                     <option value="da-thanh-toan">
//                                       Đã thanh toán
//                                     </option>
//                                     <option value="thanh-toan-that-bai">
//                                       Thanh toán thất bại
//                                     </option>
//                                   </select>
//                                   <button
//                                     className="btn btn-success btn-sm"
//                                     onClick={handleUpdateStatus}
//                                     disabled={saving}
//                                   >
//                                     Lưu
//                                   </button>
//                                   <button
//                                     className="btn btn-secondary btn-sm"
//                                     onClick={() => setEditingPayment(false)}
//                                     disabled={saving}
//                                   >
//                                     Hủy
//                                   </button>
//                                 </div>
//                               ) : (
//                                 <span
//                                   className={`px-4 py-2 rounded fs-5 ${
//                                     TRANG_THAI_THANH_TOAN[
//                                       selected.trangThaiThanhToan ||
//                                         "chua-thanh-toan"
//                                     ]?.color
//                                   }`}
//                                 >
//                                   {
//                                     TRANG_THAI_THANH_TOAN[
//                                       selected.trangThaiThanhToan ||
//                                         "chua-thanh-toan"
//                                     ]?.label
//                                   }
//                                 </span>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       {selected.ghiChu && (
//                         <div className="alert alert-info mt-4">
//                           <strong>Ghi chú:</strong> {selected.ghiChu}
//                         </div>
//                       )}
//                       {selected.anhChungTu?.length > 0 && (
//                         <div className="mt-4">
//                           <h5 className="fw-bold text-primary">Ảnh chứng từ</h5>
//                           <div className="row g-3">
//                             {selected.anhChungTu.map((url, i) => (
//                               <div key={i} className="col-md-4">
//                                 <a
//                                   href={`http://localhost:5000${url}`}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                 >
//                                   <img
//                                     src={`http://localhost:5000${url}`}
//                                     className="img-fluid rounded shadow"
//                                     style={{
//                                       maxHeight: "250px",
//                                       objectFit: "cover",
//                                     }}
//                                     alt="Chứng từ"
//                                   />
//                                 </a>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       <h4 className="mt-5 mb-4 text-primary border-bottom pb-3">
//                         Sản phẩm ({selected.tongSoLuong} món)
//                       </h4>
//                       {selected.items?.map((item, i) => (
//                         <div key={i} className="card shadow-sm mb-4 border-0">
//                           <div className="card-body p-4">
//                             <div className="row align-items-start">
//                               <div className="col-md-2 text-center">
//                                 <img
//                                   src={
//                                     item.hinhAnh
//                                       ? `http://localhost:5000${item.hinhAnh}`
//                                       : "/images/no-image.jpg"
//                                   }
//                                   className="img-fluid rounded shadow"
//                                   style={{
//                                     maxHeight: "140px",
//                                     objectFit: "cover",
//                                   }}
//                                   alt={item.tenSanPham}
//                                 />
//                               </div>
//                               <div className="col-md-5">
//                                 <h5 className="fw-bold">{item.tenSanPham}</h5>
//                                 <div className="d-flex gap-2 mb-2">
//                                   {item.thuocTinh?.mauSac && (
//                                     <span className="badge bg-secondary">
//                                       {item.thuocTinh.mauSac}
//                                     </span>
//                                   )}
//                                   {item.thuocTinh?.kichThuoc && (
//                                     <span className="badge bg-secondary">
//                                       {item.thuocTinh.kichThuoc}
//                                     </span>
//                                   )}
//                                 </div>
//                                 <p className="text-muted mb-0">
//                                   {item.soLuong} × {formatPrice(item.giaBan)} ={" "}
//                                   <strong className="text-primary">
//                                     {formatPrice(item.thanhTien)}
//                                   </strong>
//                                 </p>
//                               </div>
//                               <div className="col-md-5">
//                                 <div className="border-start ps-4">
//                                   <h6 className="text-success fw-bold mb-3">
//                                     Thông số
//                                   </h6>
//                                   {renderSpecifications(
//                                     item.specifications ||
//                                       item.thongSoKyThuat ||
//                                       {}
//                                   )}
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="modal-footer bg-light">
//                       <button
//                         className="btn btn-lg btn-secondary px-5"
//                         onClick={() => setSelected(null)}
//                       >
//                         Đóng
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .bg-purple {
//           background-color: #6f42c1 !important;
//         }
//         .bg-orange {
//           background-color: #fd7e14 !important;
//         }
//         .specifications-grid {
//           display: grid;
//           gap: 1rem;
//           font-size: 0.95rem;
//         }
//         .spec-group {
//           background: #f8f9fa;
//           padding: 1rem;
//           border-radius: 12px;
//           border-left: 4px solid #007bff;
//         }
//       `}</style>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FiSearch,
  FiPackage,
  FiClock,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
  FiEye,
  FiRefreshCw,
  FiTag,
  FiUser,
  FiMapPin,
  FiDollarSign,
  FiFileText,
  FiImage,
  FiCpu,
} from "react-icons/fi";
import AdminSidebar from "./sidebar.jsx";
import "../../assets/css/sb-admin-2.min.css";
import "../../assets/css/sb-admin-2.css";

// Cấu hình trạng thái đơn hàng
const TRANG_THAI = {
  "cho-xac-nhan": {
    label: "Chờ xác nhận",
    color: "bg-warning text-dark",
    icon: FiClock,
  },
  "da-xac-nhan": {
    label: "Đã xác nhận",
    color: "bg-info text-white",
    icon: FiPackage,
  },
  "dang-chuan-bi": {
    label: "Đang chuẩn bị",
    color: "bg-primary text-white",
    icon: FiPackage,
  },
  "dang-giao": {
    label: "Đang giao",
    color: "bg-purple text-white",
    icon: FiTruck,
  },
  "hoan-thanh": {
    label: "Hoàn thành",
    color: "bg-success text-white",
    icon: FiCheckCircle,
  },
  "da-huy": { label: "Đã hủy", color: "bg-danger text-white", icon: FiXCircle },
};

// Thứ tự trạng thái hợp lý - không thể quay ngược
const TRANG_THAI_ORDER = [
  "cho-xac-nhan",
  "da-xac-nhan",
  "dang-chuan-bi",
  "dang-giao",
  "hoan-thanh",
];

// Hàm lấy các trạng thái được phép chọn dựa trên trạng thái hiện tại
const getAllowedStatuses = (currentStatus) => {
  if (currentStatus === "hoan-thanh" || currentStatus === "da-huy") {
    return [currentStatus]; // Đã kết thúc → không cho sửa
  }

  const currentIndex = TRANG_THAI_ORDER.indexOf(currentStatus);
  if (currentIndex === -1) return [currentStatus];

  // Cho phép chọn từ trạng thái hiện tại trở đi + "da-huy"
  const allowed = TRANG_THAI_ORDER.slice(currentIndex);
  if (!allowed.includes("da-huy")) {
    allowed.push("da-huy");
  }
  return allowed;
};

// Trạng thái thanh toán
const TRANG_THAI_THANH_TOAN = {
  "da-thanh-toan": { label: "Đã thanh toán", color: "bg-success text-white" },
  "chua-thanh-toan": {
    label: "Chưa thanh toán",
    color: "bg-danger text-white",
  },
  "cho-xac-nhan-chuyen-khoan": {
    label: "Chờ xác nhận CK",
    color: "bg-warning text-dark",
  },
  "thanh-toan-that-bai": {
    label: "Thanh toán thất bại",
    color: "bg-danger text-white",
  },
};

// Phương thức thanh toán
const PHUONG_THUC = {
  "chuyen-khoan": "Chuyển khoản",
  "tien-mat": "Tiền mặt",
  cod: "COD",
  momo: "MoMo",
  zalopay: "ZaloPay",
  vnpay: "VNPay",
  shopeepay: "ShopeePay",
  stripe: "Stripe",
};

// Render thông số kỹ thuật
const renderSpecifications = (specs) => {
  if (!specs || Object.keys(specs).length === 0) {
    return (
      <p className="text-muted fst-italic mb-0">Không có thông số kỹ thuật</p>
    );
  }
  return (
    <div className="specifications-grid">
      {(specs.screen || specs.chipset || specs.battery || specs.camera) && (
        <div className="spec-group">
          <h6 className="text-primary mb-3">Thông số chính</h6>
          {specs.screen && (
            <div>
              <strong>Màn hình:</strong> {specs.screen}
            </div>
          )}
          {specs.chipset && (
            <div>
              <strong>Chip:</strong> {specs.chipset}
            </div>
          )}
          {specs.battery && (
            <div>
              <strong>Pin:</strong> {specs.battery}
            </div>
          )}
          {specs.camera && (
            <div>
              <strong>Camera:</strong> {specs.camera}
            </div>
          )}
        </div>
      )}
      {(specs.Colors || specs.Storages) && (
        <div className="spec-group">
          <h6 className="text-success mb-3">Phiên bản có sẵn</h6>
          {specs.Colors?.length > 0 && (
            <div>
              <strong>Màu sắc:</strong> {specs.Colors.join(", ")}
            </div>
          )}
          {specs.Storages?.length > 0 && (
            <div>
              <strong>Dung lượng:</strong> {specs.Storages.join(", ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default function Admindonhang() {
  const [donHangs, setDonHangs] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPayment, setFilterPayment] = useState("");
  const [sortOrder, setSortOrder] = useState("-1");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Edit trạng thái
  const [editingStatus, setEditingStatus] = useState(false);
  const [editingPayment, setEditingPayment] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [newPaymentStatus, setNewPaymentStatus] = useState("");
  const [saving, setSaving] = useState(false);

  const ITEMS_PER_PAGE = 10;

  const fetchDonHangs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admindonhang", {
        params: {
          page,
          limit: ITEMS_PER_PAGE,
          search: search.trim() || undefined,
          trangThai: filterStatus || undefined,
          trangThaiThanhToan: filterPayment || undefined,
          sort: sortOrder === "-1" ? "newest" : "oldest",
        },
        withCredentials: true,
      });
      setDonHangs(res.data.data || []);
      setCurrentPage(res.data.pagination?.page || 1);
      setTotalPages(res.data.pagination?.pages || 1);
      setTotalItems(res.data.pagination?.total || 0);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Không thể tải dữ liệu đơn hàng!");
      setDonHangs([]);
      setTotalPages(1);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchDonHangs(1), 300);
    return () => clearTimeout(timer);
  }, [search, filterStatus, filterPayment, sortOrder]);

  useEffect(() => {
    fetchDonHangs(currentPage);
  }, [currentPage]);

  // CẬP NHẬT TRẠNG THÁI
  const handleUpdateStatus = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const updateData = {};
      if (editingStatus && newStatus !== selected.trangThai) {
        updateData.trangThai = newStatus;
      }
      if (editingPayment && newPaymentStatus !== selected.trangThaiThanhToan) {
        updateData.trangThaiThanhToan = newPaymentStatus;
      }
      if (Object.keys(updateData).length === 0) {
        setEditingStatus(false);
        setEditingPayment(false);
        setSaving(false);
        return;
      }
      const res = await axios.put(
        `http://localhost:5000/api/admindonhang/${selected._id}`,
        updateData,
        { withCredentials: true }
      );
      const updated = res.data.data;
      setDonHangs((prev) =>
        prev.map((d) => (d._id === updated._id ? updated : d))
      );
      setSelected(updated);
      alert("Cập nhật thành công!");
      setEditingStatus(false);
      setEditingPayment(false);
    } catch (err) {
      alert("Lỗi: " + (err.response?.data?.message || "Không thể cập nhật"));
    } finally {
      setSaving(false);
    }
  };

  const formatPrice = (price) =>
    price ? Number(price).toLocaleString("vi-VN") + "đ" : "0đ";

  const getStatus = (status) =>
    TRANG_THAI[status] || {
      label: "Không rõ",
      color: "bg-secondary",
      icon: FiPackage,
    };

  return (
    <div id="wrapper">
      <AdminSidebar />
      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          <div className="container-fluid mt-4">
            <div className="d-sm-flex align-items-center justify-content-between mb-4">
              <h1 className="h3 mb-0 text-gray-800 font-weight-bold">
                Quản Lý Đơn Hàng
              </h1>
            </div>

            {/* Bộ lọc */}
            <div className="card shadow mb-4">
              <div className="card-body">
                <div className="row g-3 align-items-end">
                  <div className="col-lg-4">
                    <label className="form-label fw-bold">Tìm kiếm</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Mã đơn, tên, email, SĐT..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="col-lg-2">
                    <label className="form-label fw-bold">Trạng thái</label>
                    <select
                      className="form-select"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="">Tất cả</option>
                      {Object.entries(TRANG_THAI).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-lg-3">
                    <label className="form-label fw-bold">Thanh toán</label>
                    <select
                      className="form-select"
                      value={filterPayment}
                      onChange={(e) => setFilterPayment(e.target.value)}
                    >
                      <option value="">Tất cả</option>
                      {Object.entries(TRANG_THAI_THANH_TOAN).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-lg-2">
                    <label className="form-label fw-bold">Sắp xếp</label>
                    <select
                      className="form-select"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                    >
                      <option value="-1">Mới nhất</option>
                      <option value="1">Cũ nhất</option>
                    </select>
                  </div>
                  <div className="col-lg-1">
                    <button
                      onClick={() => fetchDonHangs(currentPage)}
                      className="btn btn-primary w-100"
                    >
                      <FiRefreshCw />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bảng đơn hàng + Phân trang */}
            <div className="card shadow">
              <div className="card-body p-0">
                {loading ? (
                  <div className="text-center py-5">
                    <div
                      className="spinner-border text-primary"
                      style={{ width: "3rem", height: "3rem" }}
                    ></div>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover mb-0 align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th>Mã đơn</th>
                          <th>Khách hàng</th>
                          <th className="text-center">SL</th>
                          <th className="text-end">Tổng tiền</th>
                          <th className="text-center">Phương thức</th>
                          <th className="text-center">Thanh toán</th>
                          <th className="text-center">Trạng thái</th>
                          <th>Ngày đặt</th>
                          <th>Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {donHangs.length === 0 ? (
                          <tr>
                            <td colSpan="9" className="text-center py-5 text-muted">
                              Không có đơn hàng nào
                            </td>
                          </tr>
                        ) : (
                          donHangs.map((dh) => {
                            const status = getStatus(dh.trangThai);
                            const payLabel =
                              TRANG_THAI_THANH_TOAN[
                                dh.trangThaiThanhToan || "chua-thanh-toan"
                              ]?.label || "Chưa thanh toán";
                            const payColor =
                              TRANG_THAI_THANH_TOAN[
                                dh.trangThaiThanhToan || "chua-thanh-toan"
                              ]?.color || "bg-danger text-white";
                            return (
                              <tr key={dh._id}>
                                <td>
                                  <strong className="text-primary">
                                    #{dh.maDonHang}
                                  </strong>
                                </td>
                                <td>
                                  <div className="fw-bold">
                                    {dh.user?.name || "Khách lẻ"}
                                  </div>
                                  <small className="text-muted">
                                    {dh.user?.phoneNumber ||
                                      dh.user?.email ||
                                      "—"}
                                  </small>
                                </td>
                                <td className="text-center">
                                  <span className="bg-info text-white px-3 py-2 rounded">
                                    {dh.tongSoLuong}
                                  </span>
                                </td>
                                <td className="text-end text-danger fw-bold">
                                  {formatPrice(dh.tongTien)}
                                </td>
                                <td className="text-center">
                                  <span
                                    className={`px-3 py-2 rounded ${
                                      [
                                        "chuyen-khoan",
                                        "momo",
                                        "zalopay",
                                      ].includes(dh.phuongThucThanhToan)
                                        ? "bg-success text-white"
                                        : "bg-warning text-dark"
                                    }`}
                                  >
                                    {PHUONG_THUC[dh.phuongThucThanhToan] ||
                                      dh.phuongThucThanhToan}
                                  </span>
                                </td>
                                <td className="text-center">
                                  <span className={`px-3 py-2 rounded ${payColor}`}>
                                    {payLabel}
                                  </span>
                                </td>
                                <td className="text-center">
                                  <span
                                    className={`${status.color} px-3 py-2 rounded d-inline-flex align-items-center`}
                                  >
                                    <status.icon className="me-1" />
                                    {status.label}
                                  </span>
                                </td>
                                <td className="text-nowrap">
                                  <div className="fw-bold">
                                    {new Date(dh.createdAt).toLocaleDateString("vi-VN")}
                                  </div>
                                  <small className="text-muted">
                                    {new Date(dh.createdAt).toLocaleTimeString("vi-VN", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </small>
                                </td>
                                <td>
                                  <button
                                    onClick={() => {
                                      setSelected(dh);
                                      setEditingStatus(false);
                                      setEditingPayment(false);
                                      setNewStatus(dh.trangThai);
                                      setNewPaymentStatus(dh.trangThaiThanhToan || "chua-thanh-toan");
                                    }}
                                    className="btn btn-sm btn-outline-primary"
                                  >
                                    <FiEye /> Xem
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* PHÂN TRANG */}
              {totalPages > 1 && (
                <div className="card-footer bg-white border-top py-4">
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                    <div className="text-muted mb-3 mb-md-0">
                      Hiển thị {(currentPage - 1) * ITEMS_PER_PAGE + 1} -{" "}
                      {Math.min(currentPage * ITEMS_PER_PAGE, totalItems)} trong{" "}
                      <strong>{totalItems}</strong> đơn hàng
                    </div>
                    <nav>
                      <ul className="pagination pagination-md mb-0">
                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                          <button
                            className="page-link"
                            onClick={() => fetchDonHangs(currentPage - 1)}
                            disabled={currentPage === 1}
                          >
                            Trước
                          </button>
                        </li>
                        {(() => {
                          const pages = [];
                          const start = Math.max(1, currentPage - 2);
                          const end = Math.min(totalPages, currentPage + 2);
                          if (start > 1) {
                            pages.push(
                              <li key={1} className="page-item">
                                <button className="page-link" onClick={() => fetchDonHangs(1)}>
                                  1
                                </button>
                              </li>
                            );
                            if (start > 2) {
                              pages.push(
                                <li key="start-ellipsis" className="page-item disabled">
                                  <span className="page-link">...</span>
                                </li>
                              );
                            }
                          }
                          for (let i = start; i <= end; i++) {
                            pages.push(
                              <li
                                key={i}
                                className={`page-item ${i === currentPage ? "active" : ""}`}
                              >
                                <button className="page-link" onClick={() => fetchDonHangs(i)}>
                                  {i}
                                </button>
                              </li>
                            );
                          }
                          if (end < totalPages) {
                            if (end < totalPages - 1) {
                              pages.push(
                                <li key="end-ellipsis" className="page-item disabled">
                                  <span className="page-link">...</span>
                                </li>
                              );
                            }
                            pages.push(
                              <li key={totalPages} className="page-item">
                                <button className="page-link" onClick={() => fetchDonHangs(totalPages)}>
                                  {totalPages}
                                </button>
                              </li>
                            );
                          }
                          return pages;
                        })()}
                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                          <button
                            className="page-link"
                            onClick={() => fetchDonHangs(currentPage + 1)}
                            disabled={currentPage === totalPages}
                          >
                            Sau
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              )}
            </div>

            {/* MODAL CHI TIẾT + EDIT */}
            {selected && (
              <div
                className="modal fade show d-block"
                style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
                tabIndex="-1"
              >
                <div className="modal-dialog modal-xl modal-dialog-scrollable">
                  <div className="modal-content shadow-lg border-0">
                    <div className="modal-header bg-gradient-primary text-white">
                      <h4 className="modal-title fw-bold">
                        CHI TIẾT ĐƠN HÀNG #{selected.maDonHang}
                      </h4>
                      <button
                        type="button"
                        className="btn-close btn-close-white"
                        onClick={() => setSelected(null)}
                      ></button>
                    </div>
                    <div className="modal-body py-4">
                      <div className="row g-4 mb-4">
                        <div className="col-lg-4">
                          <div className="card h-100 border-0 shadow-sm">
                            <div className="card-header bg-light fw-bold">
                              Khách hàng
                            </div>
                            <div className="card-body">
                              <p>
                                <strong>Họ tên:</strong>{" "}
                                {selected.user?.name || "Khách lẻ"}
                              </p>
                              <p>
                                <strong>Email:</strong>{" "}
                                {selected.user?.email || "—"}
                              </p>
                              <p>
                                <strong>SĐT:</strong>{" "}
                                {selected.user?.phoneNumber || "—"}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="card h-100 border-0 shadow-sm">
                            <div className="card-header bg-light fw-bold">
                              Địa chỉ giao
                            </div>
                            <div className="card-body">
                              <p>
                                <strong>Người nhận:</strong>{" "}
                                {selected.diaChiGiaoHang?.hoTen || "—"}
                              </p>
                              <p>
                                <strong>SĐT:</strong>{" "}
                                {selected.diaChiGiaoHang?.soDienThoai || "—"}
                              </p>
                              <p className="small text-muted">
                                {[
                                  selected.diaChiGiaoHang?.diaChiChiTiet,
                                  selected.diaChiGiaoHang?.phuongXa,
                                  selected.diaChiGiaoHang?.quanHuyen,
                                  selected.diaChiGiaoHang?.tinhThanh,
                                ]
                                  .filter(Boolean)
                                  .join(", ")}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-4">
                          <div className="card h-100 border-0 shadow-sm">
                            <div className="card-header bg-light fw-bold">
                              Thanh toán
                            </div>
                            <div className="card-body">
                              <p>
                                <strong>Phương thức:</strong>{" "}
                                {PHUONG_THUC[selected.phuongThucThanhToan] ||
                                  selected.phuongThucThanhToan}
                              </p>
                              <p>
                                <strong>Trạng thái:</strong>
                                <span
                                  className={`${
                                    TRANG_THAI_THANH_TOAN[
                                      selected.trangThaiThanhToan ||
                                        "chua-thanh-toan"
                                    ]?.color
                                  } px-3 py-1 rounded ms-2`}
                                >
                                  {
                                    TRANG_THAI_THANH_TOAN[
                                      selected.trangThaiThanhToan ||
                                        "chua-thanh-toan"
                                    ]?.label
                                  }
                                </span>
                              </p>
                              <hr />
                              <h4 className="text-end text-danger fw-bold">
                                {formatPrice(selected.tongTien)}
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 2 Ô CHỈNH SỬA */}
                      <div className="row g-4">
                        <div className="col-lg-6">
                          <div className="card border-0 shadow-sm">
                            <div className="card-header bg-light d-flex justify-content-between align-items-center">
                              <strong>Trạng thái đơn hàng</strong>
                              {selected.trangThai !== "hoan-thanh" &&
                                selected.trangThai !== "da-huy" &&
                                !editingPayment && (
                                  <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={() => {
                                      setEditingStatus(true);
                                      setNewStatus(selected.trangThai);
                                    }}
                                    disabled={saving}
                                  >
                                    Chỉnh sửa
                                  </button>
                                )}
                            </div>
                            <div className="card-body">
                              {editingStatus ? (
                                <div className="d-flex gap-2 align-items-center">
                                  <select
                                    className="form-select"
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                  >
                                    {getAllowedStatuses(selected.trangThai).map((key) => {
                                      const status = TRANG_THAI[key];
                                      return (
                                        <option key={key} value={key}>
                                          {status.label}
                                        </option>
                                      );
                                    })}
                                  </select>
                                  <button
                                    className="btn btn-success btn-sm"
                                    onClick={handleUpdateStatus}
                                    disabled={saving || newStatus === selected.trangThai}
                                  >
                                    Lưu
                                  </button>
                                  <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => {
                                      setEditingStatus(false);
                                      setNewStatus(selected.trangThai);
                                    }}
                                    disabled={saving}
                                  >
                                    Hủy
                                  </button>
                                </div>
                              ) : (
                                <div className="d-flex align-items-center justify-content-between">
                                  <span
                                    className={`px-4 py-2 rounded fs-5 d-inline-flex align-items-center ${
                                      getStatus(selected.trangThai).color
                                    }`}
                                  >
                                    {React.createElement(getStatus(selected.trangThai).icon, { className: "me-1" })}
                                    {getStatus(selected.trangThai).label}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="col-lg-6">
                          <div className="card border-0 shadow-sm">
                            <div className="card-header bg-light d-flex justify-content-between align-items-center">
                              <strong>Trạng thái thanh toán</strong>
                              {selected.trangThaiThanhToan !== "da-thanh-toan" &&
                                !editingStatus && (
                                  <button
                                    className="btn btn-sm btn-success"
                                    onClick={() => {
                                      setEditingPayment(true);
                                      setNewPaymentStatus("da-thanh-toan");
                                    }}
                                    disabled={saving}
                                  >
                                    Đánh dấu đã thanh toán
                                  </button>
                                )}
                            </div>
                            <div className="card-body">
                              {editingPayment ? (
                                <div className="d-flex gap-2">
                                  <select
                                    className="form-select"
                                    value={newPaymentStatus}
                                    onChange={(e) =>
                                      setNewPaymentStatus(e.target.value)
                                    }
                                  >
                                    <option value="chua-thanh-toan">
                                      Chưa thanh toán
                                    </option>
                                    <option value="cho-xac-nhan-chuyen-khoan">
                                      Chờ xác nhận CK
                                    </option>
                                    <option value="da-thanh-toan">
                                      Đã thanh toán
                                    </option>
                                    <option value="thanh-toan-that-bai">
                                      Thanh toán thất bại
                                    </option>
                                  </select>
                                  <button
                                    className="btn btn-success btn-sm"
                                    onClick={handleUpdateStatus}
                                    disabled={saving}
                                  >
                                    Lưu
                                  </button>
                                  <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => setEditingPayment(false)}
                                    disabled={saving}
                                  >
                                    Hủy
                                  </button>
                                </div>
                              ) : (
                                <span
                                  className={`px-4 py-2 rounded fs-5 ${
                                    TRANG_THAI_THANH_TOAN[
                                      selected.trangThaiThanhToan ||
                                        "chua-thanh-toan"
                                    ]?.color
                                  }`}
                                >
                                  {
                                    TRANG_THAI_THANH_TOAN[
                                      selected.trangThaiThanhToan ||
                                        "chua-thanh-toan"
                                    ]?.label
                                  }
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {selected.ghiChu && (
                        <div className="alert alert-info mt-4">
                          <strong>Ghi chú:</strong> {selected.ghiChu}
                        </div>
                      )}

                      {selected.anhChungTu?.length > 0 && (
                        <div className="mt-4">
                          <h5 className="fw-bold text-primary">Ảnh chứng từ</h5>
                          <div className="row g-3">
                            {selected.anhChungTu.map((url, i) => (
                              <div key={i} className="col-md-4">
                                <a
                                  href={`http://localhost:5000${url}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <img
                                    src={`http://localhost:5000${url}`}
                                    className="img-fluid rounded shadow"
                                    style={{
                                      maxHeight: "250px",
                                      objectFit: "cover",
                                    }}
                                    alt="Chứng từ"
                                  />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <h4 className="mt-5 mb-4 text-primary border-bottom pb-3">
                        Sản phẩm ({selected.tongSoLuong} món)
                      </h4>
                      {selected.items?.map((item, i) => (
                        <div key={i} className="card shadow-sm mb-4 border-0">
                          <div className="card-body p-4">
                            <div className="row align-items-start">
                              <div className="col-md-2 text-center">
                                <img
                                  src={
                                    item.hinhAnh
                                      ? `http://localhost:5000${item.hinhAnh}`
                                      : "/images/no-image.jpg"
                                  }
                                  className="img-fluid rounded shadow"
                                  style={{
                                    maxHeight: "140px",
                                    objectFit: "cover",
                                  }}
                                  alt={item.tenSanPham}
                                />
                              </div>
                              <div className="col-md-5">
                                <h5 className="fw-bold">{item.tenSanPham}</h5>
                                <div className="d-flex gap-2 mb-2">
                                  {item.thuocTinh?.mauSac && (
                                    <span className="badge bg-secondary">
                                      {item.thuocTinh.mauSac}
                                    </span>
                                  )}
                                  {item.thuocTinh?.kichThuoc && (
                                    <span className="badge bg-secondary">
                                      {item.thuocTinh.kichThuoc}
                                    </span>
                                  )}
                                </div>
                                <p className="text-muted mb-0">
                                  {item.soLuong} × {formatPrice(item.giaBan)} ={" "}
                                  <strong className="text-primary">
                                    {formatPrice(item.thanhTien)}
                                  </strong>
                                </p>
                              </div>
                              <div className="col-md-5">
                                <div className="border-start ps-4">
                                  <h6 className="text-success fw-bold mb-3">
                                    Thông số
                                  </h6>
                                  {renderSpecifications(
                                    item.specifications ||
                                      item.thongSoKyThuat ||
                                      {}
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="modal-footer bg-light">
                      <button
                        className="btn btn-lg btn-secondary px-5"
                        onClick={() => setSelected(null)}
                      >
                        Đóng
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-purple {
          background-color: #6f42c1 !important;
        }
        .specifications-grid {
          display: grid;
          gap: 1rem;
          font-size: 0.95rem;
        }
        .spec-group {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 12px;
          border-left: 4px solid #007bff;
        }
      `}</style>
    </div>
  );
}