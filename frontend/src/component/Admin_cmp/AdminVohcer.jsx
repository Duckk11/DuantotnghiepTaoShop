
// src/pages/admin/AdminVouchers.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../Admin_cmp/sidebar";

const API_BASE = "http://localhost:5000/api/vocher";
const API_USERS_SEARCH = "http://localhost:5000/api/vocher/search";

const getImageUrl = (img) => {
  if (!img) return "https://via.placeholder.com/60?text=No+Image";
  if (img.startsWith("http")) return img;
  return `http://localhost:5000/${img.replace(/^\/+/, "")}`;
};

const VOUCHERS_PER_PAGE = 10;

export default function AdminVouchers() {
  const [vouchers, setVouchers] = useState([]);
  const [openVouchers, setOpenVouchers] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal tạo mới
  const [showCreateModal, setShowCreateModal] = useState(false);
  // Modal sửa
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);

  const [formData, setFormData] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    usageLimit: 1,
    userId: "",
    startDate: "",
    endDate: "",
    minOrderValue: 0,
    isActive: true,
  });

  const [searchUser, setSearchUser] = useState("");
  const [userResults, setUserResults] = useState([]);
  const [searchingUser, setSearchingUser] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Fetch danh sách voucher
  const fetchVouchers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_BASE);

      if (response.data.success) {
        setVouchers(response.data.data || []);
      } else {
        setError("Không nhận được dữ liệu hợp lệ từ server");
      }
    } catch (err) {
      console.error("Lỗi khi tải voucher:", err);
      setError(
        err.response?.data?.message ||
          "Không thể kết nối đến server. Vui lòng kiểm tra backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVouchers();
    const interval = setInterval(fetchVouchers, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Tìm kiếm user realtime
  useEffect(() => {
    if (searchUser.trim().length < 2) {
      setUserResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setSearchingUser(true);
        const res = await axios.get(
          `${API_USERS_SEARCH}?q=${encodeURIComponent(searchUser)}`
        );
        if (res.data.success) {
          setUserResults(res.data.data || []);
        }
      } catch (err) {
        console.error("Lỗi tìm user:", err);
      } finally {
        setSearchingUser(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchUser]);

  // Reset form chung
  const resetForm = () => {
    setFormData({
      code: "",
      discountType: "percentage",
      discountValue: "",
      usageLimit: 1,
      userId: "",
      startDate: "",
      endDate: "",
      minOrderValue: 0,
      isActive: true,
    });
    setSearchUser("");
    setUserResults([]);
    setSubmitError("");
  };

  // Mở modal sửa voucher
  const handleEdit = async (voucher) => {
    try {
      const res = await axios.get(`${API_BASE}/${voucher._id}`);
      const data = res.data.data;

      setEditingVoucher(data);
      setFormData({
        code: data.code,
        discountType: data.discountType,
        discountValue: data.discountValue,
        usageLimit: data.usageLimit,
        userId: data.userId?._id || "",
        startDate: data.startDate.split("T")[0],
        endDate: data.endDate.split("T")[0],
        minOrderValue: data.minOrderValue || 0,
        isActive: data.isActive,
      });

      if (data.userId) {
        setSearchUser(`${data.userId.name} (${data.userId.email})`);
      } else {
        setSearchUser("");
      }

      setShowEditModal(true);
    } catch (err) {
      alert("Không thể tải thông tin voucher: " + (err.response?.data?.message || err.message));
    }
  };

  // Xử lý tạo hoặc cập nhật voucher
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitLoading(true);

    try {
      const payload = {
        ...formData,
        discountValue: Number(formData.discountValue),
        usageLimit: Number(formData.usageLimit),
        minOrderValue: Number(formData.minOrderValue),
        userId: formData.userId || null,
      };

      let res;
      if (showEditModal) {
        res = await axios.put(`${API_BASE}/${editingVoucher._id}`, payload);
      } else {
        res = await axios.post(API_BASE, payload);
      }

      if (res.data.success) {
        alert(showEditModal ? "Cập nhật voucher thành công!" : "Tạo voucher thành công!");
        setShowCreateModal(false);
        setShowEditModal(false);
        resetForm();
        fetchVouchers();
      }
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || "Thao tác thất bại. Vui lòng thử lại."
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  // Xử lý xóa voucher
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn XÓA vĩnh viễn voucher này không?")) return;

    try {
      const response = await axios.delete(`${API_BASE}/${id}`);
      if (response.data.success) {
        alert("Xóa voucher thành công!");
        setVouchers((prev) => prev.filter((v) => v._id !== id));
      }
    } catch (err) {
      alert("Xóa thất bại: " + (err.response?.data?.message || err.message));
    }
  };

  // Phân trang
  const totalPages = Math.ceil(vouchers.length / VOUCHERS_PER_PAGE); // Giữ lại để dùng trong pagination
  const paginatedVouchers = vouchers.slice(
    (currentPage - 1) * VOUCHERS_PER_PAGE,
    currentPage * VOUCHERS_PER_PAGE
  );

  const toggleVoucher = (id) => {
    setOpenVouchers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const formatDiscount = (v) => {
    if (v.discountType === "percentage") return `${v.discountValue}%`;
    return new Intl.NumberFormat("vi-VN").format(v.discountValue) + " ₫";
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("vi-VN");
  };

  return (
    <div id="wrapper">
      <AdminSidebar />
      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow d-flex justify-content-between align-items-center px-4">
            <h3 className="text-gray-800 font-weight-bold mb-0">
              Quản lý Voucher
            </h3>
            <div className="d-flex align-items-center gap-3">
              <small className="text-success">
                Tự động cập nhật mỗi 5 phút
              </small>
              <button
                className="btn btn-primary btn-sm"
                onClick={fetchVouchers}
                disabled={loading}
              >
                <i className="fas fa-sync-alt me-2"></i>
                Tải lại
              </button>
              <button
                className="btn btn-success btn-sm"
                onClick={() => {
                  resetForm();
                  setShowCreateModal(true);
                }}
              >
                <i className="fas fa-plus me-2"></i>
                Tạo voucher mới
              </button>
            </div>
          </nav>

          <div className="container-fluid">
            {loading ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary"
                  style={{ width: "3rem", height: "3rem" }}
                />
                <p className="mt-3">Đang tải dữ liệu voucher...</p>
              </div>
            ) : error ? (
              <div className="alert alert-danger text-center py-4">
                <i className="fas fa-exclamation-triangle me-2"></i>
                <strong>Lỗi:</strong> {error}
                <button
                  className="btn btn-outline-danger btn-sm ms-3"
                  onClick={fetchVouchers}
                >
                  Thử lại
                </button>
              </div>
            ) : vouchers.length === 0 ? (
              <div className="card shadow text-center py-5">
                <i className="fas fa-ticket-alt fa-5x text-muted mb-4" />
                <h4 className="text-muted">Chưa có voucher nào</h4>
                <p className="text-muted">
                  Nhấn nút "Tạo voucher mới" để thêm voucher đầu tiên.
                </p>
              </div>
            ) : (
              <div className="card shadow">
                <div className="card-header py-3 bg-light d-flex justify-content-between align-items-center">
                  <h6 className="m-0 font-weight-bold text-primary">
                    Danh sách voucher ({vouchers.length})
                  </h6>
                  <span className="text-muted small">
                    Trang {currentPage} / {totalPages}
                  </span>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover mb-0 align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th width="60">#</th>
                        <th>Mã & Loại giảm</th>
                        <th width="140" className="text-center">
                          Loại voucher
                        </th>
                        <th width="160" className="text-center">
                          Sử dụng / Giới hạn
                        </th>
                        <th width="160" className="text-center">
                          Hiệu lực
                        </th>
                        <th width="100" className="text-center">
                          Trạng thái
                        </th>
                        <th width="100" className="text-center">
                          Chi tiết
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedVouchers.map((v, index) => {
                        const globalIndex =
                          (currentPage - 1) * VOUCHERS_PER_PAGE + index + 1;
                        const isPrivate = !!v.userId;

                        return (
                          <React.Fragment key={v._id}>
                            <tr
                              className="cursor-pointer bg-white"
                              onClick={() => toggleVoucher(v._id)}
                            >
                              <td>{globalIndex}</td>
                              <td>
                                <div>
                                  <div className="fw-bold text-primary">
                                    {v.code}
                                  </div>
                                  <small className="text-success fw-medium">
                                    Giảm {formatDiscount(v)}
                                  </small>
                                  {v.minOrderValue > 0 && (
                                    <small className="text-muted d-block">
                                      Đơn tối thiểu:{" "}
                                      {new Intl.NumberFormat("vi-VN").format(
                                        v.minOrderValue
                                      )}{" "}
                                      ₫
                                    </small>
                                  )}
                                </div>
                              </td>
                              <td className="text-center">
                                <span
                                  className={` ${
                                    isPrivate
                                      ? "bg-warning text-dark"
                                      : "bg-info text-white"
                                  }`}
                                >
                                  {isPrivate ? "Cá nhân" : "Chung"}
                                </span>
                              </td>
                              <td className="text-center">
                                <div className="fw-bold">
                                  {isPrivate ? v.usedByUserCount : v.usedCount}
                                </div>
                                <small className="text-muted">
                                  / {v.usageLimit}
                                </small>
                              </td>
                              <td className="text-center small">
                                <div>{formatDate(v.startDate)}</div>
                                <div>→ {formatDate(v.endDate)}</div>
                              </td>
                              <td className="text-center">
                                <span
                                  className={` ${
                                    v.isActive ? "bg-success" : "bg-secondary"
                                  } text-white`}
                                >
                                  {v.isActive ? "Hoạt động" : "Tắt"}
                                </span>
                              </td>
                              <td className="text-center">
                                <i
                                  className={`fas fa-chevron-${
                                    openVouchers[v._id] ? "down" : "right"
                                  } text-primary`}
                                />
                              </td>
                            </tr>

                            {openVouchers[v._id] && (
                              <tr>
                                <td colSpan="7" className="p-0 bg-light">
                                  <div className="p-4">
                                    <div className="row">
                                      <div className="col-md-6">
                                        <h6 className="fw-bold text-primary mb-3">
                                          Thông tin chi tiết
                                        </h6>
                                        <table className="table table-sm">
                                          <tbody>
                                            <tr>
                                              <th width="150">Mã voucher</th>
                                              <td>
                                                <code className="fw-bold">
                                                  {v.code}
                                                </code>
                                              </td>
                                            </tr>
                                            <tr>
                                              <th>Loại giảm giá</th>
                                              <td>
                                                {v.discountType === "percentage"
                                                  ? "Phần trăm"
                                                  : "Số tiền cố định"}
                                              </td>
                                            </tr>
                                            <tr>
                                              <th>Giá trị</th>
                                              <td className="text-success fw-bold">
                                                {formatDiscount(v)}
                                              </td>
                                            </tr>
                                            <tr>
                                              <th>Giới hạn sử dụng</th>
                                              <td>{v.usageLimit} lần</td>
                                            </tr>
                                            <tr>
                                              <th>Đã sử dụng</th>
                                              <td>
                                                {isPrivate
                                                  ? v.usedByUserCount
                                                  : v.usedCount}{" "}
                                                lần
                                              </td>
                                            </tr>
                                            <tr>
                                              <th>Đơn tối thiểu</th>
                                              <td>
                                                {v.minOrderValue === 0
                                                  ? "Không yêu cầu"
                                                  : new Intl.NumberFormat(
                                                      "vi-VN"
                                                    ).format(v.minOrderValue) +
                                                    " ₫"}
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>

                                      <div className="col-md-6">
                                        <h6 className="fw-bold text-primary mb-3">
                                          {isPrivate
                                            ? "Người nhận voucher"
                                            : "Áp dụng cho tất cả khách hàng"}
                                        </h6>
                                        {isPrivate && v.userId ? (
                                          <div className="d-flex align-items-center p-3 bg-white rounded shadow-sm">
                                            <img
                                              src={
                                                v.userId.avatar
                                                  ? getImageUrl(v.userId.avatar)
                                                  : "https://via.placeholder.com/50"
                                              }
                                              className="rounded-circle me-3"
                                              width={50}
                                              height={50}
                                              alt="Avatar"
                                            />
                                            <div>
                                              <div className="fw-bold">
                                                {v.userId.name ||
                                                  "Không có tên"}
                                              </div>
                                              <small className="text-muted">
                                                ID: {v.userId._id}
                                              </small>
                                            </div>
                                          </div>
                                        ) : (
                                          <div className="text-center py-5 text-muted">
                                            <i className="fas fa-users fa-3x mb-3"></i>
                                            <p>
                                              Voucher công khai – mọi khách hàng
                                              đều dùng được
                                            </p>
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div className="mt-4 text-end">
                                      <button
                                        className="btn btn-outline-primary btn-sm me-2"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleEdit(v);
                                        }}
                                      >
                                        <i className="fas fa-edit me-1"></i> Sửa
                                      </button>
                                      <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDelete(v._id);
                                        }}
                                      >
                                        <i className="fas fa-trash me-1"></i>{" "}
                                        Xóa
                                      </button>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Phân trang */}
                {totalPages > 1 && (
                  <div className="card-footer bg-white border-top py-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="text-muted">
                        Hiển thị {(currentPage - 1) * VOUCHERS_PER_PAGE + 1} -{" "}
                        {Math.min(
                          currentPage * VOUCHERS_PER_PAGE,
                          vouchers.length
                        )}{" "}
                        trong <strong>{vouchers.length}</strong> voucher
                      </div>

                      <nav>
                        <ul className="pagination pagination-md mb-0">
                          <li
                            className={`page-item ${
                              currentPage === 1 ? "disabled" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => setCurrentPage(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              Trước
                            </button>
                          </li>

                          {/* Phân trang động */}
                          {(() => {
                            const pages = [];
                            let start = Math.max(1, currentPage - 2);
                            let end = Math.min(totalPages, currentPage + 2);

                            if (currentPage <= 3) end = Math.min(totalPages, 5);
                            if (currentPage >= totalPages - 2)
                              start = Math.max(1, totalPages - 4);

                            if (start > 1) {
                              pages.push(
                                <li key={1} className="page-item">
                                  <button
                                    className="page-link"
                                    onClick={() => setCurrentPage(1)}
                                  >
                                    1
                                  </button>
                                </li>
                              );
                              if (start > 2)
                                pages.push(
                                  <li
                                    key="start-ellipsis"
                                    className="page-item disabled"
                                  >
                                    <span className="page-link">...</span>
                                  </li>
                                );
                            }

                            for (let i = start; i <= end; i++) {
                              pages.push(
                                <li
                                  key={i}
                                  className={`page-item ${
                                    i === currentPage ? "active" : ""
                                  }`}
                                >
                                  <button
                                    className="page-link"
                                    onClick={() => setCurrentPage(i)}
                                  >
                                    {i}
                                  </button>
                                </li>
                              );
                            }

                            if (end < totalPages) {
                              if (end < totalPages - 1)
                                pages.push(
                                  <li
                                    key="end-ellipsis"
                                    className="page-item disabled"
                                  >
                                    <span className="page-link">...</span>
                                  </li>
                                );
                              pages.push(
                                <li key={totalPages} className="page-item">
                                  <button
                                    className="page-link"
                                    onClick={() => setCurrentPage(totalPages)}
                                  >
                                    {totalPages}
                                  </button>
                                </li>
                              );
                            }

                            return pages;
                          })()}

                          <li
                            className={`page-item ${
                              currentPage === totalPages ? "disabled" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => setCurrentPage(currentPage + 1)}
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
            )}
          </div>
        </div>
      </div>

      {/* ==================== MODAL TẠO / SỬA VOUCHER ==================== */}
      {(showCreateModal || showEditModal) && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title font-weight-bold">
                    <i className="fas fa-plus-circle me-2"></i>
                    {showEditModal ? "Chỉnh sửa Voucher" : "Tạo Voucher Mới"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => {
                      setShowCreateModal(false);
                      setShowEditModal(false);
                      resetForm();
                    }}
                  />
                </div>

                <div className="modal-body">
                  {submitError && (
                    <div className="alert alert-danger">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      {submitError}
                    </div>
                  )}

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Mã voucher *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.code}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            code: e.target.value.toUpperCase(),
                          })
                        }
                        required
                        placeholder="VD: SALE2025"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Loại giảm giá *
                      </label>
                      <select
                        className="form-select"
                        value={formData.discountType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            discountType: e.target.value,
                          })
                        }
                      >
                        <option value="percentage">Phần trăm (%)</option>
                        <option value="fixed">Số tiền cố định (₫)</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Giá trị giảm *
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.discountValue}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            discountValue: e.target.value,
                          })
                        }
                        required
                        min="1"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Giới hạn sử dụng *
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.usageLimit}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            usageLimit: e.target.value,
                          })
                        }
                        required
                        min="1"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Ngày bắt đầu *
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        value={formData.startDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            startDate: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Ngày kết thúc *
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        value={formData.endDate}
                        onChange={(e) =>
                          setFormData({ ...formData, endDate: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">
                        Đơn tối thiểu (₫)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={formData.minOrderValue}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            minOrderValue: e.target.value,
                          })
                        }
                        min="0"
                        placeholder="0 = không yêu cầu"
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-bold">Trạng thái</label>
                      <select
                        className="form-select"
                        value={formData.isActive}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            isActive: e.target.value === "true",
                          })
                        }
                      >
                        <option value={true}>Hoạt động</option>
                        <option value={false}>Tắt</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-bold">
                        Người nhận (để trống = voucher chung)
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Tìm theo tên, email, số điện thoại..."
                        value={searchUser}
                        onChange={(e) => {
                          setSearchUser(e.target.value);
                          setFormData({ ...formData, userId: "" });
                        }}
                      />
                      {searchingUser && (
                        <small className="text-muted d-block mt-1">
                          Đang tìm...
                        </small>
                      )}
                      {userResults.length > 0 && (
                        <div
                          className="border rounded mt-2 bg-white shadow-sm"
                          style={{ maxHeight: "200px", overflowY: "auto" }}
                        >
                          {userResults.map((user) => (
                            <div
                              key={user._id}
                              className="p-3 border-bottom hover-bg-light cursor-pointer"
                              onClick={() => {
                                setFormData({ ...formData, userId: user._id });
                                setSearchUser(`${user.name} (${user.email})`);
                                setUserResults([]);
                              }}
                            >
                              <strong>{user.name}</strong>
                              <br />
                              <small className="text-muted">{user.email}</small>
                              {user.phoneNumber && (
                                <small className="text-muted">
                                  {" "}
                                  | {user.phoneNumber}
                                </small>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {formData.userId && !searchUser.includes("(") && (
                        <small className="text-success d-block mt-2">
                          <i className="fas fa-check me-1"></i>
                          Đã chọn người nhận
                        </small>
                      )}
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setShowCreateModal(false);
                      setShowEditModal(false);
                      resetForm();
                    }}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={submitLoading}
                  >
                    {submitLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Đang lưu...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save me-2"></i>
                        {showEditModal ? "Cập nhật" : "Tạo voucher"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}