
// src/component/Admin_cmp/Admindonhang.jsx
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
} from "react-icons/fi";

import AdminSidebar from "./sidebar.jsx";
import "../../assets/css/sb-admin-2.min.css";
import "../../assets/css/sb-admin-2.css";

// Cấu hình trạng thái đơn hàng
const TRANG_THAI = {
  "cho-xac-nhan": { label: "Chờ xác nhận", color: "bg-warning text-dark", icon: FiClock },
  "da-xac-nhan": { label: "Đã xác nhận", color: "bg-info text-white", icon: FiPackage },
  "dang-chuan-bi": { label: "Đang chuẩn bị", color: "bg-primary text-white", icon: FiPackage },
  "dang-giao": { label: "Đang giao", color: "bg-purple text-white", icon: FiTruck },
  "hoan-thanh": { label: "Hoàn thành", color: "bg-success text-white", icon: FiCheckCircle },
  "da-huy": { label: "Đã hủy", color: "bg-danger text-white", icon: FiXCircle },
  "tra-hang": { label: "Trả hàng", color: "bg-orange text-white", icon: FiRefreshCw },
};

// Cấu hình phương thức thanh toán
const PHUONG_THUC = {
  "chuyen-khoan": "Chuyển khoản",
  "tien-mat": "Tiền mặt",
  "cod": "COD",
  "momo": "MoMo",
  "zalopay": "ZaloPay",
};

export default function Admindonhang() {
  const [donHangs, setDonHangs] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchDonHangs = async (page = 1) => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/admindonhang", {
        params: { page, limit: 12 },
        withCredentials: true,
      });

      console.clear();
      console.log("API RESPONSE FULL:", res.data);
      console.log("ĐƠN HÀNG ĐẦU TIÊN:", res.data.data?.[0]);

      setDonHangs(res.data.data || []);
      setCurrentPage(res.data.pagination?.page || 1);
      setTotalPages(res.data.pagination?.pages || 1);
    } catch (err) {
      console.error("LỖI KẾT NỐI:", err.response?.data || err.message);
      alert("Không thể tải đơn hàng! Kiểm tra backend.");
      setDonHangs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonHangs(1);
  }, []);

  // Tìm kiếm
  const filtered = donHangs.filter((dh) => {
    const q = search.toLowerCase();
    return (
      dh.maDonHang?.toLowerCase().includes(q) ||
      dh.user?.name?.toLowerCase().includes(q) ||
      dh.user?.email?.toLowerCase().includes(q) ||
      dh.user?.soDienThoai?.includes(q)
    );
  });

  const formatPrice = (price) => {
    return price ? Number(price).toLocaleString("vi-VN") + "đ" : "0đ";
  };

  const getStatus = (status) => TRANG_THAI[status] || { label: status || "Không rõ", color: "bg-secondary", icon: FiPackage };

  return (
    <div id="wrapper">
      <AdminSidebar />

      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          <div className="container-fluid mt-4">
            {/* Header */}
            <div className="d-sm-flex align-items-center justify-content-between mb-4">
              <h1 className="h3 mb-0 text-gray-800 font-weight-bold">Quản Lý Đơn Hàng</h1>
              <button onClick={() => fetchDonHangs(currentPage)} className="btn btn-primary">
                <FiRefreshCw className="me-2" /> Làm mới
              </button>
            </div>

            {/* Search */}
            <div className="card shadow mb-4">
              <div className="card-body">
                <div className="input-group">
                  <span className="input-group-text"><FiSearch /></span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Tìm mã đơn, tên, email, SĐT..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Loading */}
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }}></div>
                <p className="mt-3">Đang tải đơn hàng...</p>
              </div>
            ) : (
              <div className="card shadow">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th>Mã đơn</th>
                          <th>Khách hàng</th>
                          <th className="text-center">SL</th>
                          <th>Tổng tiền</th>
                          <th>Phương thức</th>
                          <th>Trạng thái</th>
                          <th>Ngày đặt</th>
                          <th className="text-center">Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.length === 0 ? (
                          <tr>
                            <td colSpan="8" className="text-center py-5 text-muted">
                              {search ? "Không tìm thấy đơn hàng phù hợp" : "Chưa có đơn hàng nào"}
                            </td>
                          </tr>
                        ) : (
                          filtered.map((dh) => {
                            const status = getStatus(dh.trangThai);

                            return (
                              <tr key={dh._id}>
                                {/* Mã đơn */}
                                <td>
                                  <strong className="text-primary">#{dh.maDonHang}</strong>
                                  {dh.voucher && <FiTag className="ms-2 text-success" title={dh.voucher} />}
                                </td>

                                {/* Khách hàng */}
                                <td>
                                  <div className="fw-bold">{dh.user?.name || "Khách lẻ"}</div>
                                  <small className="text-muted">
                                    {dh.user?.soDienThoai || dh.user?.email || "—"}
                                  </small>
                                </td>

                                {/* SỐ LƯỢNG – BẮT BUỘC HIỆN */}
                                <td className="text-center">
                                  <span className="badge bg-info fs-6 px-3 py-2">
                                    {dh.tongSoLuong ?? 0}
                                  </span>
                                </td>

                                {/* Tổng tiền */}
                                <td className="fw-bold text-danger fs-5">
                                  {formatPrice(dh.tongTien)}
                                </td>

                                {/* Phương thức thanh toán – hỗ trợ đầy đủ */}
                                <td>
                                  <span className={`badge fs-6 px-3 py-2 ${
                                    ["chuyen-khoan", "momo", "zalopay"].includes(dh.phuongThucThanhToan)
                                      ? "bg-success"
                                      : "bg-warning"
                                  }`}>
                                    {PHUONG_THUC[dh.phuongThucThanhToan] || dh.phuongThucThanhToan || "—"}
                                  </span>
                                </td>

                                {/* Trạng thái – có icon + màu */}
                                <td>
                                  <span className={`badge ${status.color} fs-6 px-3 py-2`}>
                                    <status.icon className="me-1" />
                                    {status.label}
                                  </span>
                                </td>

                                {/* Ngày đặt */}
                                <td>
                                  {new Date(dh.createdAt).toLocaleDateString("vi-VN")}
                                  <br />
                                  <small>{new Date(dh.createdAt).toLocaleTimeString("vi-VN")}</small>
                                </td>

                                {/* Xem chi tiết */}
                                <td className="text-center">
                                  <button
                                    onClick={() => setSelected(dh)}
                                    className="btn btn-sm btn-outline-primary"
                                    title="Xem chi tiết"
                                  >
                                    <FiEye size={18} />
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Phân trang */}
                  {totalPages > 1 && (
                    <nav className="mt-4">
                      <ul className="pagination justify-content-center">
                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                          <button className="page-link" onClick={() => fetchDonHangs(currentPage - 1)}>
                            Trước
                          </button>
                        </li>
                        {[...Array(totalPages)].map((_, i) => (
                          <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                            <button className="page-link" onClick={() => fetchDonHangs(i + 1)}>
                              {i + 1}
                            </button>
                          </li>
                        ))}
                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                          <button className="page-link" onClick={() => fetchDonHangs(currentPage + 1)}>
                            Sau
                          </button>
                        </li>
                      </ul>
                    </nav>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL CHI TIẾT ĐƠN HÀNG – ĐẸP LUNG LINH */}
      {selected && (
        <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.7)" }} tabIndex="-1">
          <div className="modal-dialog modal-xl">
            <div className="modal-content shadow-lg">
              <div className="modal-header bg-primary text-white">
                <h4 className="modal-title">
                  <FiPackage className="me-2" />
                  ĐƠN HÀNG #{selected.maDonHang}
                </h4>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-4">
                  {/* Khách hàng */}
                  <div className="col-md-4">
                    <div className="card h-100">
                      <div className="card-header bg-light"><FiUser /> Khách hàng</div>
                      <div className="card-body">
                        <p><strong>Tên:</strong> {selected.user?.name || "Khách lẻ"}</p>
                        <p><strong>Email:</strong> {selected.user?.email || "—"}</p>
                        <p><strong>SĐT:</strong> {selected.user?.soDienThoai || "—"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Địa chỉ */}
                  <div className="col-md-4">
                    <div className="card h-100">
                      <div className="card-header bg-light"><FiMapPin /> Địa chỉ giao</div>
                      <div className="card-body">
                        <p><strong>Người nhận:</strong> {selected.diaChiGiaoHang?.name || "—"}</p>
                        <p><strong>SĐT:</strong> {selected.diaChiGiaoHang?.soDienThoai || "—"}</p>
                        <p className="small">
                          {selected.diaChiGiaoHang?.diaChiChiTiet}<br />
                          {selected.diaChiGiaoHang?.phuongXa}, {selected.diaChiGiaoHang?.quanHuyen}<br />
                          {selected.diaChiGiaoHang?.tinhThanh}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Thanh toán */}
                  <div className="col-md-4">
                    <div className="card h-100">
                      <div className="card-header bg-light"><FiDollarSign /> Thanh toán</div>
                      <div className="card-body">
                        <p><strong>Phương thức:</strong> {PHUONG_THUC[selected.phuongThucThanhToan] || selected.phuongThucThanhToan}</p>
                        <p><strong>Trạng thái:</strong> <span className={`badge ${getStatus(selected.trangThai).color}`}>{getStatus(selected.trangThai).label}</span></p>
                        {selected.voucher && <p><strong>Voucher:</strong> <span className="text-success fw-bold">{selected.voucher}</span></p>}
                        <h4 className="text-end text-primary mt-3">
                          Tổng tiền: <strong>{formatPrice(selected.tongTien)}</strong>
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ghi chú & Ảnh chứng từ */}
                {selected.ghiChu && (
                  <div className="alert alert-info mt-3">
                    <FiFileText /> <strong>Ghi chú:</strong> {selected.ghiChu}
                  </div>
                )}

                {selected.anhChungTu?.length > 0 && (
                  <div className="mt-4">
                    <h5><FiImage /> Ảnh chứng từ chuyển khoản</h5>
                    <div className="row g-3">
                      {selected.anhChungTu.map((url, i) => (
                        <div key={i} className="col-4">
                          <a href={url} target="_blank" rel="noopener noreferrer">
                            <img src={url} alt="Chứng từ" className="img-fluid rounded shadow" style={{ maxHeight: "200px" }} />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Danh sách sản phẩm */}
                <h5 className="mt-4">Sản phẩm ({selected.tongSoLuong} món)</h5>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Ảnh</th>
                        <th>Tên SP</th>
                        <th>Thuộc tính</th>
                        <th>SL</th>
                        <th>Giá</th>
                        <th>Thành tiền</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selected.items?.map((it, idx) => (
                        <tr key={idx}>
                          <td>
                            <img
                              src={it.hinhAnh || "/no-image.jpg"}
                              alt=""
                              style={{ width: "60px", height: "60px", objectFit: "cover" }}
                              className="rounded"
                            />
                          </td>
                          <td className="align-middle">{it.tenSanPham}</td>
                          <td className="align-middle">
                            {it.thuocTinh?.mauSac && <span className="badge bg-secondary me-1">{it.thuocTinh.mauSac}</span>}
                            {it.thuocTinh?.kichThuoc && <span className="badge bg-secondary">{it.thuocTinh.kichThuoc}</span>}
                          </td>
                          <td className="text-center align-middle">{it.soLuong}</td>
                          <td className="text-end align-middle">{formatPrice(it.giaBan)}</td>
                          <td className="text-end align-middle text-primary fw-bold">
                            {formatPrice(it.thanhTien)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelected(null)}>
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}