/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../../component/Admin_cmp/sidebar.jsx";
import "../../assets/css/sb-admin-2.min.css";
import "../../assets/css/sb-admin-2.css";

export default function PostManager() {
  const [mode, setMode] = useState("list"); // "list" hoặc "create"
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    thumbnail: null,
    images: [],
    category: "",
    status: "draft",
    author: "",
  });

  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  // Load dữ liệu lần đầu
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postRes, catRes, userRes] = await Promise.all([
          axios.get("http://localhost:5000/api/baiviet"),
          axios.get("http://localhost:5000/api/categories"),
          axios.get("http://localhost:5000/api/users"),
        ]);

        const postData = postRes.data?.data || postRes.data || [];
        setPosts(postData);
        setFilteredPosts(postData);
        setCategories(catRes.data?.data || catRes.data || []);
        setUsers(userRes.data?.data || userRes.data || []);
      } catch (err) {
        console.error("Lỗi tải dữ liệu:", err);
        alert("Không thể tải dữ liệu từ server!");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Tìm kiếm real-time
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredPosts(posts);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = posts.filter((post) => {
      return (
        (post.title || "").toLowerCase().includes(term) ||
        (post.slug || "").toLowerCase().includes(term) ||
        (post.category?.category_name || "").toLowerCase().includes(term)
      );
    });
    setFilteredPosts(filtered);
  }, [searchTerm, posts]);

  const handleAddNew = () => {
    setForm({
      title: "",
      slug: "",
      content: "",
      thumbnail: null,
      images: [],
      category: "",
      status: "draft",
      author: "",
    });
    setMode("create");
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleThumbnail = (e) => {
    if (e.target.files[0]) {
      setForm({ ...form, thumbnail: e.target.files[0] });
    }
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, images: files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content || !form.category) {
      return alert("Vui lòng nhập tiêu đề, nội dung và chọn danh mục!");
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("slug", form.slug || form.title.toLowerCase().replace(/\s+/g, "-"));
    data.append("content", form.content);
    data.append("category", form.category);
    data.append("status", form.status);
    data.append("author", form.author || "");

    if (form.thumbnail) data.append("thumbnail", form.thumbnail);
    form.images.forEach((img) => data.append("images", img));

    try {
      const res = await axios.post("http://localhost:5000/api/baiviet", data);
      alert("Tạo bài viết thành công!");
      const newPost = res.data.data || res.data;
      setPosts([newPost, ...posts]);
      setFilteredPosts([newPost, ...posts]);
      setMode("list");
      setSearchTerm("");
    } catch (err) {
      alert("Lỗi: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/baiviet/${id}`);
      const updated = posts.filter((p) => p._id !== id);
      setPosts(updated);
      setFilteredPosts(updated);
      alert("Xóa thành công!");
    } catch (err) {
      alert("Xóa thất bại!");
    }
  };

  // Component hiển thị trạng thái - ĐÃ SỬA 100% KHÔNG CÒN LỖI!
  const StatusBadge = ({ status }) => {
    const s = (status || "").toString().toLowerCase().trim();

    if (s === "published") {
      return <span className="badge badge-success px-3 py-2">Đã đăng</span>;
    }
    if (s === "draft") {
      return <span className="badge badge-warning px-3 py-2">Bản nháp</span>;
    }
    return <span className="badge badge-secondary px-3 py-2">Không xác định</span>;
  };

  // Component hiển thị ảnh
  const Thumbnail = ({ url, title }) => {
    const imageUrl = url ? `http://localhost:5000${url}` : null;

    if (!imageUrl) {
      return (
        <div
          style={{
            width: 90,
            height: 65,
            background: "#e9ecef",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            color: "#6c757d",
            fontWeight: 500,
          }}
        >
          Không có ảnh
        </div>
      );
    }

    return (
      <img
        src={imageUrl}
        alt={title}
        style={{
          width: 90,
          height: 65,
          objectFit: "cover",
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
        onError={(e) =>
          (e.target.src = "https://via.placeholder.com/90x65/cccccc/999999?text=No+Image")
        }
      />
    );
  };

  return (
    <div id="page-top">
      <div id="wrapper">
        <AdminSidebar />

        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            {/* TOPBAR */}
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <button id="sidebarToggleTop" className="btn btn-link d-md-none rounded-circle mr-3">
                <i className="fa fa-bars"></i>
              </button>
              <ul className="navbar-nav ml-auto">
                <li className="nav-item dropdown no-arrow">
                  <a className="nav-link dropdown-toggle" href="#">
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                      Admin Táo Shop
                    </span>
                    <img
                      className="img-profile rounded-circle"
                      src="https://via.placeholder.com/40"
                      alt="admin"
                    />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="container-fluid">

              {/* DANH SÁCH BÀI VIẾT */}
              {mode === "list" && (
                <>
                  <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800">Quản lý Bài Viết</h1>
                    <button onClick={handleAddNew} className="btn btn-success btn-icon-split">
                      <span className="icon text-white-50">
                        <i className="fas fa-plus"></i>
                      </span>
                      <span className="text">Thêm bài viết mới</span>
                    </button>
                  </div>

                  {/* Ô TÌM KIẾM */}
                  <div className="card shadow mb-4">
                    <div className="card-body">
                      <div className="row align-items-center">
                        <div className="col-md-8">
                          <div className="input-group">
                            <input
                              type="text"
                              className="form-control bg-light border-0 small"
                              placeholder="Tìm kiếm theo tiêu đề, slug hoặc danh mục..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              autoFocus
                            />
                            <div className="input-group-append">
                              <button className="btn btn-primary" type="button">
                                <i className="fas fa-search fa-sm"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4 text-md-right mt-3 mt-md-0">
                          <small className="text-muted">
                            Hiển thị: <strong>{filteredPosts.length}</strong> / {posts.length} bài viết
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BẢNG DANH SÁCH */}
                  {loading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border text-primary" role="status">
                        <span className="sr-only">Đang tải...</span>
                      </div>
                      <p className="mt-3 text-muted">Đang tải danh sách bài viết...</p>
                    </div>
                  ) : (
                    <div className="card shadow">
                      <div className="card-body">
                        <div className="table-responsive">
                          <table className="table table-bordered table-hover align-middle">
                            <thead className="thead-light">
                              <tr>
                                <th style={{ width: "110px" }}>Ảnh</th>
                                <th>Tiêu đề</th>
                                <th>Danh mục</th>
                                <th>Tác giả</th>
                                <th>Trạng thái</th>
                                <th>Ngày tạo</th>
                                <th style={{ width: "150px" }}>Hành động</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredPosts.length === 0 ? (
                                <tr>
                                  <td colSpan="7" className="text-center py-5 text-muted">
                                    {searchTerm
                                      ? `Không tìm thấy bài viết nào cho "${searchTerm}"`
                                      : "Chưa có bài viết nào"}
                                  </td>
                                </tr>
                              ) : (
                                filteredPosts.map((post) => (
                                  <tr key={post._id}>
                                    <td>
                                      <Thumbnail url={post.thumbnail} title={post.title} />
                                    </td>
                                    <td>
                                      <strong>{post.title || "Không có tiêu đề"}</strong>
                                      {post.slug && (
                                        <div className="small text-muted mt-1">/{post.slug}</div>
                                      )}
                                    </td>
                                    <td>{post.category?.category_name || "Chưa có"}</td>
                                    <td>
                                      {post.author?.name || post.author?.username || "Admin"}
                                    </td>
                                    <td>
                                      <StatusBadge status={post.status} />
                                    </td>
                                    <td>
                                      {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                                    </td>
                                    <td>
                                      <button className="btn btn-sm btn-info mr-1">Xem</button>
                                      <button className="btn btn-sm btn-warning mr-1">Sửa</button>
                                      <button
                                        onClick={() => handleDelete(post._id)}
                                        className="btn btn-sm btn-danger"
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
                  )}
                </>
              )}

              {/* FORM TẠO BÀI VIẾT MỚI */}
              {mode === "create" && (
                <>
                  <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800">Tạo Bài Viết Mới</h1>
                    <button onClick={() => setMode("list")} className="btn btn-secondary">
                      Quay lại danh sách
                    </button>
                  </div>

                  <div className="card shadow">
                    <div className="card-header py-3 bg-primary">
                      <h6 className="m-0 font-weight-bold text-white">
                        Thông tin bài viết
                      </h6>
                    </div>
                    <div className="card-body">
                      <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                          <label className="form-label font-weight-bold">
                            Tiêu đề <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                            placeholder="Nhập tiêu đề bài viết..."
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label font-weight-bold">
                            Slug (tùy chọn)
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            name="slug"
                            value={form.slug}
                            onChange={handleChange}
                            placeholder="Tự động tạo nếu để trống"
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label font-weight-bold">
                            Nội dung <span className="text-danger">*</span>
                          </label>
                          <textarea
                            className="form-control"
                            name="content"
                            rows="12"
                            value={form.content}
                            onChange={handleChange}
                            required
                            placeholder="Viết nội dung bài viết..."
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label font-weight-bold">Ảnh đại diện</label>
                          <input
                            type="file"
                            accept="image/*"
                            className="form-control"
                            onChange={handleThumbnail}
                          />
                          {form.thumbnail && (
                            <div className="mt-3">
                              <img
                                src={URL.createObjectURL(form.thumbnail)}
                                alt="Preview"
                                className="img-thumbnail"
                                style={{ maxWidth: "350px", borderRadius: "8px" }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label font-weight-bold">
                            Ảnh mô tả (nhiều ảnh)
                          </label>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="form-control"
                            onChange={handleImages}
                          />
                          {form.images.length > 0 && (
                            <div className="row mt-3">
                              {form.images.map((img, i) => (
                                <div key={i} className="col-md-3 mb-3">
                                  <img
                                    src={URL.createObjectURL(img)}
                                    alt={`Preview ${i + 1}`}
                                    className="img-thumbnail"
                                    style={{
                                      width: "100%",
                                      height: "140px",
                                      objectFit: "cover",
                                      borderRadius: "8px",
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mb-3">
                          <label className="form-label font-weight-bold">
                            Danh mục <span className="text-danger">*</span>
                          </label>
                          <select
                            className="form-select"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            required
                          >
                            <option value="">-- Chọn danh mục --</option>
                            {categories.map((c) => (
                              <option key={c._id} value={c._id}>
                                {c.category_name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label className="form-label font-weight-bold">Trạng thái</label>
                            <select
                              className="form-select"
                              name="status"
                              value={form.status}
                              onChange={handleChange}
                            >
                              <option value="draft">Bản nháp</option>
                              <option value="published">Đã đăng</option>
                            </select>
                          </div>
                          <div className="col-md-6 mb-3">
                            <label className="form-label font-weight-bold">Tác giả</label>
                            <select
                              className="form-select"
                              name="author"
                              value={form.author}
                              onChange={handleChange}
                            >
                              <option value="">-- Chọn tác giả --</option>
                              {users.map((u) => (
                                <option key={u._id} value={u._id}>
                                  {u.name || u.username || u.email}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="d-flex gap-3 mt-4">
                          <button type="submit" className="btn btn-success btn-lg px-5">
                            Tạo bài viết
                          </button>
                          <button
                            type="button"
                            onClick={() => setMode("list")}
                            className="btn btn-secondary btn-lg px-5"
                          >
                            Hủy bỏ
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* FOOTER */}
          <footer className="sticky-footer bg-white">
            <div className="container my-auto">
              <div className="copyright text-center my-auto">
                <span>Copyright © Táo Shop Admin {new Date().getFullYear()}</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}