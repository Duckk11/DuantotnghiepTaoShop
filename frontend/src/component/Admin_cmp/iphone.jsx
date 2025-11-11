// src/component/Admin_cmp/iphone.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

// ===== Helpers =====
const currencyVN = (n) =>
  (Number(n) || 0).toLocaleString("vi-VN", { style: "currency", currency: "VND" });

const LS_KEY = "iphoneProducts";

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function Iphone() {
  // ------- State tổng -------
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // "create" | "edit"
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    desc: "",
    priceOriginal: "",
    priceSale: "",
    status: "Còn hàng",
    qty: "",
    imageDataUrl: "",
  });

  const [products, setProducts] = useState(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {}
    }
    // Dữ liệu ảo
    return [
      {
        id: 1,
        name: "iPhone 15 Pro Max 256GB",
        desc: "Titan siêu bền, chip A17 Pro, camera tele 5x. Hàng VN/A, bảo hành 12 tháng.",
        priceOriginal: 33990000,
        priceSale: 30990000,
        status: "Còn hàng",
        qty: 25,
        imageDataUrl: "https://via.placeholder.com/80x80.png?text=15PM",
      },
      {
        id: 2,
        name: "iPhone 14 128GB",
        desc: "Màn 6.1” Super Retina XDR, chip A15 Bionic. Giá tốt, nhiều màu.",
        priceOriginal: 17990000,
        priceSale: 14990000,
        status: "Còn hàng",
        qty: 40,
        imageDataUrl: "https://via.placeholder.com/80x80.png?text=IP14",
      },
    ];
  });

  // Lưu localStorage
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
  }, [products]);

  // ------- Derived -------
  const filtered = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        String(p.id).includes(q)
    );
  }, [products, search]);

  // ====== SIDEBAR: đóng/mở "Sản phẩm" ngay trong file này ======
  const [openProducts, setOpenProducts] = useState(true);
  const toggleProducts = (e) => {
    e.preventDefault();
    setOpenProducts((v) => !v);
  };

  // Active menu theo đường dẫn hiện tại
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  // ------- Handlers mở/đóng modal -------
  const openCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setForm({
      name: "",
      desc: "",
      priceOriginal: "",
      priceSale: "",
      status: "Còn hàng",
      qty: "",
      imageDataUrl: "",
    });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setModalMode("edit");
    setEditingId(item.id);
    setForm({
      name: item.name,
      desc: item.desc,
      priceOriginal: item.priceOriginal,
      priceSale: item.priceSale,
      status: item.status,
      qty: item.qty,
      imageDataUrl: item.imageDataUrl || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setShowModal(false);
  };

  // ------- Form change -------
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onPickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Ảnh quá lớn (>2MB). Vui lòng chọn ảnh nhỏ hơn.");
      e.target.value = "";
      return;
    }
    const dataUrl = await fileToDataUrl(file);
    setForm((s) => ({ ...s, imageDataUrl: dataUrl }));
  };

  // ------- Submit create / edit -------
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Nhập tên sản phẩm");
    if (!form.priceOriginal || !form.priceSale) return alert("Nhập giá gốc & giá bán");
    if (!form.qty) return alert("Nhập số lượng");

    setSubmitting(true);

    if (modalMode === "create") {
      const newItem = {
        id: Date.now(),
        name: form.name.trim(),
        desc: form.desc.trim(),
        priceOriginal: Number(form.priceOriginal),
        priceSale: Number(form.priceSale),
        status: form.status,
        qty: Number(form.qty),
        imageDataUrl:
          form.imageDataUrl || "https://via.placeholder.com/80x80.png?text=IMG",
      };
      setProducts((arr) => [newItem, ...arr]);
    } else {
      // edit
      setProducts((arr) =>
        arr.map((it) =>
          it.id === editingId
            ? {
                ...it,
                name: form.name.trim(),
                desc: form.desc.trim(),
                priceOriginal: Number(form.priceOriginal),
                priceSale: Number(form.priceSale),
                status: form.status,
                qty: Number(form.qty),
                imageDataUrl:
                  form.imageDataUrl ||
                  it.imageDataUrl ||
                  "https://via.placeholder.com/80x80.png?text=IMG",
              }
            : it
        )
      );
    }

    setSubmitting(false);
    setShowModal(false);
  };

  const remove = (id) => {
    if (!confirm("Xóa sản phẩm này?")) return;
    setProducts((arr) => arr.filter((x) => x.id !== id));
  };

  // ------- UI -------
  return (
    <div id="page-top">
      <div id="wrapper">
        {/* SIDEBAR */}
        <ul
          className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion"
          id="accordionSidebar"
        >
          <Link
            className="sidebar-brand d-flex align-items-center justify-content-center"
            to="/admin"
          >
            <div className="sidebar-brand-icon rotate-n-15">
              <i className="fas fa-laugh-wink"></i>
            </div>
            <div className="sidebar-brand-text mx-3">TÁOSHOP</div>
          </Link>

          <hr className="sidebar-divider my-0" />
          <li className="nav-item">
            <Link className="nav-link" to="/admin">
              <i className="fas fa-fw fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
          </li>

          <hr className="sidebar-divider" />
          <div className="sidebar-heading">THÔNG TIN</div>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-user"></i>
              <span> Cá Nhân</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-cog"></i>
              <span> Cài Đặt Cá Nhân</span>
            </a>
          </li>

          <hr className="sidebar-divider" />
          <div className="sidebar-heading">QUẢN LÝ</div>

          {/* ---- Nhóm Sản phẩm: tự toggle bằng state openProducts ---- */}
          <li className={`nav-item ${openProducts ? "active" : ""}`}>
            <a
              className="nav-link"
              href="#"
              onClick={toggleProducts}
              aria-expanded={openProducts}
              aria-controls="collapseProducts"
            >
              <i className="fas fa-box-open"></i>
              <span> Sản phẩm</span>
              <i
                className={`ml-2 fas fa-chevron-${openProducts ? "up" : "down"}`}
                style={{ fontSize: 10, opacity: 0.8 }}
              />
            </a>

            <div
              id="collapseProducts"
              className={`collapse ${openProducts ? "show" : ""}`}
              data-parent="#accordionSidebar"
            >
              <div className="bg-white py-2 collapse-inner rounded">
                <h6 className="collapse-header">Danh mục:</h6>
                <Link
                  className={`collapse-item ${isActive("/admin/iphone") ? "active" : ""}`}
                  to="/admin/iphone"
                >
                  iPhone
                </Link>
                <Link
                  className={`collapse-item ${isActive("/admin/macbook") ? "active" : ""}`}
                  to="/admin/macbook"
                >
                  MacBook
                </Link>
                <Link
                  className={`collapse-item ${isActive("/admin/phukien") ? "active" : ""}`}
                  to="/admin/phukien"
                >
                  Phụ kiện
                </Link>
              </div>
            </div>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-users"></i>
              <span> Nhân Viên</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-newspaper"></i>
              <span> Tin Tức</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-user"></i>
              <span> Khách Hàng</span>
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              <i className="fas fa-shopping-cart"></i>
              <span> Đơn Hàng</span>
            </a>
          </li>

          <hr className="sidebar-divider d-none d-md-block" />
        </ul>

        {/* CONTENT */}
        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            {/* Topbar */}
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <form className="d-none d-sm-inline-block form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control bg-light border-0 small"
                    placeholder="Search for..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button">
                      <i className="fas fa-search fa-sm"></i>
                    </button>
                  </div>
                </div>
              </form>

              <ul className="navbar-nav ml-auto">
                <li className="nav-item dropdown no-arrow">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="userDropdown"
                    role="button"
                    data-toggle="dropdown"
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                      Chu Minh Nam
                    </span>
                    <img
                      className="img-profile rounded-circle"
                      src="img/undraw_profile.svg"
                      alt="profile"
                    />
                  </a>
                </li>
              </ul>
            </nav>

            {/* Main */}
            <div className="container-fluid">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <h4 className="mb-1 font-weight-bold">iPhone</h4>
                  <div className="text-muted small">
                    Dữ liệu được lấy trong bảng sản phẩm, bao gồm các thông tin liên quan đến danh mục iPhone.
                  </div>
                </div>

                <button className="btn btn-warning font-weight-bold" onClick={openCreate}>
                  Thêm Sản Phẩm
                </button>
              </div>

              {/* Bảng */}
              <div className="card shadow-sm mb-4" style={{ borderRadius: 16 }}>
                <div className="card-header py-3 d-flex align-items-center justify-content-between">
                  <h6 className="m-0 font-weight-bold text-primary">Tất cả: iPhone</h6>
                </div>

                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead className="bg-light">
                        <tr className="text-nowrap">
                          <th className="px-3">ID</th>
                          <th>Ảnh</th>
                          <th style={{ minWidth: 240 }}>Tên Sản Phẩm</th>
                          <th style={{ minWidth: 280 }}>Mô Tả</th>
                          <th>Giá Gốc</th>
                          <th>Giá Bán</th>
                          <th>Trạng Thái</th>
                          <th>Số Lượng</th>
                          <th className="text-right pr-3">Hành Động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.length === 0 ? (
                          <tr>
                            <td colSpan={9} className="text-center text-muted py-4">
                              Chưa có dữ liệu — bấm <b>Thêm Sản Phẩm</b> để nhập thông tin (chưa kết nối API).
                            </td>
                          </tr>
                        ) : (
                          filtered.map((p) => (
                            <tr key={p.id} className="align-middle">
                              <td className="px-3">{p.id}</td>
                              <td>
                                <img
                                  src={p.imageDataUrl}
                                  alt={p.name}
                                  style={{
                                    width: 50,
                                    height: 50,
                                    objectFit: "cover",
                                    borderRadius: 8,
                                  }}
                                />
                              </td>
                              <td className="font-weight-600">{p.name}</td>
                              <td className="text-muted small">{p.desc}</td>
                              <td className="text-muted">{currencyVN(p.priceOriginal)}</td>
                              <td className="text-success font-weight-bold">
                                {currencyVN(p.priceSale)}
                              </td>
                              <td>
                                <span
                                  className={`badge ${
                                    p.status === "Còn hàng"
                                      ? "badge-success"
                                      : "badge-secondary"
                                  }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                              <td>{p.qty}</td>
                              <td className="text-right pr-3">
                                <button
                                  className="btn btn-sm btn-info"
                                  onClick={() => openEdit(p)}
                                >
                                  Sửa
                                </button>
                                <button
                                  className="btn btn-sm btn-danger ml-2"
                                  onClick={() => remove(p.id)}
                                >
                                  Xóa
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="text-center small text-muted mt-4">
                Copyright © TáoShop 2025
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Modal Thêm/Sửa ===== */}
      {showModal && (
        <div className="custom-modal-backdrop" onClick={closeModal}>
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header">
              <h5 className="m-0 font-weight-bold">
                {modalMode === "create"
                  ? "Thêm Sản Phẩm iPhone"
                  : `Sửa Sản Phẩm #${editingId}`}
              </h5>
              <button className="close" onClick={closeModal}>
                <span>&times;</span>
              </button>
            </div>

            <form onSubmit={submit}>
              <div className="custom-modal-body">
                <div className="form-row">
                  <div className="form-group col-md-8">
                    <label className="small font-weight-600">Tên sản phẩm</label>
                    <input
                      name="name"
                      className="form-control"
                      placeholder="VD: iPhone 15 Pro Max 256GB"
                      value={form.name}
                      onChange={onChange}
                      required
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Trạng thái</label>
                    <select
                      name="status"
                      className="form-control"
                      value={form.status}
                      onChange={onChange}
                    >
                      <option>Còn hàng</option>
                      <option>Hết hàng</option>
                      <option>Ngừng kinh doanh</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="small font-weight-600">Mô tả</label>
                  <textarea
                    name="desc"
                    className="form-control"
                    rows="3"
                    placeholder="Mô tả ngắn gọn cho sản phẩm…"
                    value={form.desc}
                    onChange={onChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Giá gốc</label>
                    <input
                      name="priceOriginal"
                      type="number"
                      min="0"
                      className="form-control"
                      placeholder="VD: 33990000"
                      value={form.priceOriginal}
                      onChange={onChange}
                      required
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Giá bán</label>
                    <input
                      name="priceSale"
                      type="number"
                      min="0"
                      className="form-control"
                      placeholder="VD: 30990000"
                      value={form.priceSale}
                      onChange={onChange}
                      required
                    />
                  </div>
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Số lượng</label>
                    <input
                      name="qty"
                      type="number"
                      min="0"
                      className="form-control"
                      placeholder="VD: 20"
                      value={form.qty}
                      onChange={onChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-8">
                    <label className="small font-weight-600">Ảnh sản phẩm</label>
                    <div className="custom-file">
                      <input
                        type="file"
                        accept="image/*"
                        className="custom-file-input"
                        id="iphoneImage"
                        onChange={onPickImage}
                      />
                      <label className="custom-file-label" htmlFor="iphoneImage">
                        {form.imageDataUrl ? "Đổi ảnh…" : "Chọn ảnh…"}
                      </label>
                    </div>
                    <small className="form-text text-muted">
                      Dung lượng ≤ 2MB. Ảnh lưu tạm bằng base64.
                    </small>
                  </div>
                  <div className="form-group col-md-4 d-flex align-items-end">
                    <div className="border rounded p-2 w-100 text-center">
                      <div className="small text-muted mb-1">Xem trước</div>
                      <img
                        src={
                          form.imageDataUrl ||
                          "https://via.placeholder.com/120x120.png?text=Preview"
                        }
                        alt="preview"
                        style={{
                          width: 120,
                          height: 120,
                          objectFit: "cover",
                          borderRadius: 8,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="custom-modal-footer">
                <button
                  type="button"
                  className="btn btn-light"
                  disabled={submitting}
                  onClick={closeModal}
                >
                  Hủy
                </button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting
                    ? "Đang lưu..."
                    : modalMode === "create"
                    ? "Lưu sản phẩm"
                    : "Cập nhật"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSS nhỏ */}
      <style>{`
        .font-weight-600 { font-weight: 600; }
        .custom-modal-backdrop{
          position: fixed; inset:0; background: rgba(0,0,0,.35);
          display:flex; align-items:center; justify-content:center; z-index: 1050;
        }
        .custom-modal{
          width: 980px; max-width: 95vw; background:#fff; border-radius: 14px; overflow:hidden;
          box-shadow: 0 1.25rem 2.5rem rgba(0,0,0,.18);
          animation: pop .15s ease-out;
        }
        @keyframes pop { from { transform: scale(.98); opacity:.6 } to { transform: scale(1); opacity:1 } }
        .custom-modal-header, .custom-modal-footer{
          padding: .75rem 1rem; background:#f8f9fc;
          border-bottom:1px solid rgba(0,0,0,.05);
        }
        .custom-modal-footer{
          display:flex; align-items:center; justify-content:flex-end; gap:.5rem;
          border-top:1px solid rgba(0,0,0,.05); border-bottom:0;
        }
        .custom-modal-body{ padding: 1rem; }
        .table td, .table th{ vertical-align: middle; }
        .badge-success{ background:#1cc88a; }
      `}</style>
    </div>
  );
}
