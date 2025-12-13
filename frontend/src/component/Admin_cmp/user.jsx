// frontend/src/component/Admin_cmp/User.jsx
import React, { useEffect, useState } from "react";
import AdminSidebar from "./sidebar.jsx";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

const API_BASE = "http://localhost:5000/api/users";
const BASE_URL = "http://localhost:5000";
const PAGE_SIZE = 6; // Số user mỗi trang

function Avatar({ url, name, size = 56 }) {
  if (url && url.startsWith("http")) {
    return (
      <img
        src={url}
        alt={name}
        style={{ width: size, height: size, borderRadius: 8, objectFit: "cover" }}
        onError={(e) => (e.target.src = "https://via.placeholder.com/80?text=No+Img")}
      />
    );
  }
  const initials = (name || "U").split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "#fff",
        fontWeight: 700,
        fontSize: size > 60 ? 22 : 16,
      }}
    >
      {initials}
    </div>
  );
}

export default function AdminUserPage() {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(users.length / PAGE_SIZE);
  const paginatedUsers = users.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    role: "User",
    avatarUrl: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null, name: "" });

  // Load danh sách người dùng
  useEffect(() => {
    const loadUsers = async () => {
      setLoadingUsers(true);
      try {
        const res = await fetch(API_BASE);
        const text = await res.text();
        let json = {};
        try { json = text ? JSON.parse(text) : {}; } catch { throw new Error("Server trả về HTML"); }

        if (!res.ok) throw new Error(json.message || "Lỗi tải dữ liệu");

        const list = (json?.data || json?.users || json || []).map((u) => ({
          id: u._id || u.id,
          name: u.name || u.fullname || "Người dùng",
          email: u.email || "",
          role: u.role || "User",
          avatarUrl: u.avatar ? `${BASE_URL}/${u.avatar.replace(/^\/+/, "")}` : "",
        }));

        setUsers(list);
      } catch (err) {
        console.error(err);
        setErrorMsg("Không kết nối được server – dùng dữ liệu mẫu");
        setUsers([
          { id: "1", name: "Cao Đức Quý", email: "quy@tao.shop", role: "Admin", avatarUrl: "https://i.pravatar.cc/150?img=12" },
          { id: "2", name: "Nguyễn Văn A", email: "a@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=5" },
          { id: "3", name: "Trần Thị B", email: "b@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=7" },
          { id: "4", name: "Lê Văn C", email: "c@gmail.com", role: "Admin", avatarUrl: "https://i.pravatar.cc/150?img=8" },
          { id: "5", name: "Phạm Thị D", email: "d@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=9" },
          { id: "6", name: "Hoàng Văn E", email: "e@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=10" },
          { id: "7", name: "Vũ Thị F", email: "f@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=11" },
          { id: "8", name: "Đặng Văn G", email: "g@gmail.com", role: "Admin", avatarUrl: "https://i.pravatar.cc/150?img=13" },
        ]);
      } finally {
        setLoadingUsers(false);
      }
    };
    loadUsers();
  }, []);

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, avatarUrl: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      return alert("Vui lòng nhập đầy đủ Tên và Email!");
    }

    const isCreate = !isEditing;
    const url = isCreate ? API_BASE : `${API_BASE}/update/${form.id}`;
    const method = isCreate ? "POST" : "PUT";

    setSubmitting(true);
    try {
      let body;
      let headers = {};

      if (avatarFile) {
        const fd = new FormData();
        fd.append("name", form.name.trim());
        fd.append("email", form.email.trim());
        fd.append("role", form.role);
        fd.append("avatar", avatarFile);
        body = fd;
      } else {
        headers = { "Content-Type": "application/json" };
        body = JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          role: form.role,
        });
      }

      const res = await fetch(url, { method, body, headers });
      const text = await res.text();
      let result = {};
      try { result = text ? JSON.parse(text) : {}; } 
      catch { throw new Error("Server trả về lỗi không hợp lệ"); }

      if (!res.ok) throw new Error(result.message || result.error || "Lỗi server");

      if (isCreate) {
        const newUser = {
          id: result.data?._id || result._id,
          name: result.data?.name || form.name,
          email: result.data?.email || form.email,
          role: result.data?.role || form.role,
          avatarUrl: result.data?.avatar ? `${BASE_URL}/${result.data.avatar.replace(/^\/+/, "")}` : form.avatarUrl,
        };
        setUsers(prev => [...prev, newUser]);
        alert("Thêm người dùng thành công!");
      } else {
        setUsers(prev => prev.map(u =>
          u.id === form.id
            ? { ...u, name: form.name.trim(), email: form.email.trim(), role: form.role, avatarUrl: avatarFile ? form.avatarUrl : u.avatarUrl }
            : u
        ));
        alert("Cập nhật thành công!");
      }

      setForm({ id: "", name: "", email: "", role: "User", avatarUrl: "" });
      setAvatarFile(null);
      setIsEditing(false);
    } catch (err) {
      alert("Lỗi: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (user) => {
    setForm({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl,
    });
    setAvatarFile(null);
    setIsEditing(true);
  };

  const askDelete = (id, name) => setConfirmDelete({ show: true, id, name: name || "người dùng này" });

  const doDelete = async () => {
    try {
      const res = await fetch(`${API_BASE}/${confirmDelete.id}`, { method: "DELETE" });
      if (!res.ok) {
        const text = await res.text();
        let msg = "Xóa thất bại";
        // eslint-disable-next-line no-empty
        try { msg = JSON.parse(text).message || msg; } catch {}
        throw new Error(msg);
      }
      setUsers(prev => prev.filter(u => u.id !== confirmDelete.id));
      alert("Xóa thành công!");
    } catch (err) {
      alert("Xóa thất bại: " + err.message);
    } finally {
      setConfirmDelete({ show: false, id: null, name: "" });
    }
  };

  // Hàm chuyển trang
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div id="page-top">
      <div id="wrapper">
        <AdminSidebar />

        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <button id="sidebarToggleTop" className="btn btn-link d-md-none rounded-circle mr-3">
                <i className="fa fa-bars"></i>
              </button>
              <form className="form-inline mr-auto w-100">
                <div className="input-group" style={{ maxWidth: 600 }}>
                  <input className="form-control bg-light border-0 small" placeholder="Tìm kiếm người dùng..." />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button">
                      <i className="fas fa-search fa-sm"></i>
                    </button>
                  </div>
                </div>
              </form>
              <ul className="navbar-nav ml-auto">
                <li className="nav-item dropdown no-arrow">
                  <a className="nav-link dropdown-toggle" href="#" id="userDropdown">
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">Admin Táo Shop</span>
                    <img className="img-profile rounded-circle" src="https://via.placeholder.com/40" alt="admin" />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="container-fluid">
              <div className="d-sm-flex align-items-center justify-content-between mb-4">
                <h1 className="h3 mb-0 text-gray-800">Quản lý Người Dùng</h1>
              </div>

              {errorMsg && <div className="alert alert-warning">{errorMsg}</div>}

              {/* Form thêm/sửa */}
              <div className="card shadow mb-4">
                <div className="card-header py-3">
                  <h6 className="m-0 font-weight-bold text-primary">
                    {isEditing ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}
                  </h6>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-3 text-center">
                        <Avatar url={form.avatarUrl} name={form.name} size={120} />
                        <div className="mt-3">
                          <input type="file" accept="image/*" className="form-control form-control-sm" onChange={onFileChange} />
                          <small className="text-muted d-block mt-2">Hoặc nhập URL ảnh</small>
                          <input
                            className="form-control form-control-sm"
                            placeholder="https://..."
                            value={form.avatarUrl}
                            onChange={e => setForm(prev => ({ ...prev, avatarUrl: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="col-md-9">
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="font-weight-bold">Tên</label>
                            <input className="form-control" value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} required />
                          </div>
                          <div className="col-md-6 mb-3">
                            <label className="font-weight-bold">Email</label>
                            <input className="form-control" type="email" value={form.email} onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))} required />
                          </div>
                          <div className="col-md-4 mb-3">
                            <label className="font-weight-bold">Vai trò</label>
                            <select className="form-control" value={form.role} onChange={e => setForm(prev => ({ ...prev, role: e.target.value }))}>
                              <option value="User">User</option>
                              <option value="Admin">Admin</option>
                            </select>
                          </div>
                          <div className="col-md-8 mb-3 d-flex align-items-end">
                            <button type="submit" className={`btn ${isEditing ? "btn-success" : "btn-primary"} mr-2`} disabled={submitting}>
                              {submitting ? "Đang lưu..." : isEditing ? "Cập nhật" : "Thêm mới"}
                            </button>
                            {isEditing && (
                              <button type="button" className="btn btn-secondary" onClick={() => {
                                setIsEditing(false);
                                setForm({ id: "", name: "", email: "", role: "User", avatarUrl: "" });
                                setAvatarFile(null);
                              }}>
                                Hủy
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Bảng danh sách + Phân trang */}
              <div className="card shadow">
                <div className="card-body">
                  {loadingUsers ? (
                    <p className="text-center py-5">Đang tải dữ liệu...</p>
                  ) : (
                    <>
                      <div className="table-responsive">
                        <table className="table table-bordered table-hover">
                          <thead className="thead-light">
                            <tr>
                              <th width="90">Avatar</th>
                              <th>Tên</th>
                              <th>Email</th>
                              <th>Vai trò</th>
                              <th width="160">Hành động</th>
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedUsers.length === 0 ? (
                              <tr><td colSpan="5" className="text-center py-4 text-muted">Chưa có người dùng</td></tr>
                            ) : (
                              paginatedUsers.map(u => (
                                <tr key={u.id}>
                                  <td className="text-center"><Avatar url={u.avatarUrl} name={u.name} size={50} /></td>
                                  <td><strong>{u.name}</strong></td>
                                  <td>{u.email}</td>
                                  <td>
                                    <span className={` badge-${u.role === "Admin" ? "danger" : "primary"} px-3 py-2`}>
                                      {u.role}
                                    </span>
                                  </td>
                                  <td>
                                    <button className="btn btn-sm btn-warning mr-1" onClick={() => startEdit(u)}>Sửa</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => askDelete(u.id, u.name)}>Xóa</button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>

                      {/* Pagination */}
                      {totalPages > 1 && (
                        <nav aria-label="Page navigation">
                          <ul className="pagination justify-content-center mt-4">
                            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                              <button className="page-link" onClick={() => goToPage(currentPage - 1)}>Trước</button>
                            </li>
                            {[...Array(totalPages)].map((_, i) => (
                              <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                                <button className="page-link" onClick={() => goToPage(i + 1)}>
                                  {i + 1}
                                </button>
                              </li>
                            ))}
                            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                              <button className="page-link" onClick={() => goToPage(currentPage + 1)}>Sau</button>
                            </li>
                          </ul>
                          <div className="text-center text-muted small">
                            Trang {currentPage} / {totalPages} · Tổng {users.length} người dùng
                          </div>
                        </nav>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <footer className="sticky-footer bg-white">
            <div className="container my-auto">
              <div className="copyright text-center my-auto">
                <span>Copyright © Táo Shop Admin 2025</span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Modal xác nhận xóa */}
      {confirmDelete.show && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
          <div className="bg-white rounded shadow p-5" style={{ maxWidth: 420, width: "90%" }}>
            <h5 className="mb-3">Xác nhận xóa</h5>
            <p>Bạn có chắc muốn <strong>xóa vĩnh viễn</strong> người dùng:<br /><strong>{confirmDelete.name}</strong>?</p>
            <div className="text-right mt-4">
              <button className="btn btn-secondary mr-2" onClick={() => setConfirmDelete({ show: false, id: null, name: "" })}>Hủy</button>
              <button className="btn btn-danger" onClick={doDelete}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}