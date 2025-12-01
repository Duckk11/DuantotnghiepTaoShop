
// /* eslint-disable no-unused-vars */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AdminSidebar from "../../component/Admin_cmp/sidebar.jsx";
// import "../../assets/css/sb-admin-2.min.css";
// import "../../assets/css/sb-admin-2.css";

// export default function PostManager() {
//   const [mode, setMode] = useState("list"); // "list", "create", "edit"
//   const [editId, setEditId] = useState(null);
//   const [posts, setPosts] = useState([]);
//   const [filteredPosts, setFilteredPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");

//   // PHÂN TRANG: 10 BÀI MỖI TRANG
//   const [currentPage, setCurrentPage] = useState(1);
//   const postsPerPage = 6;

//   const [form, setForm] = useState({
//     title: "",
//     slug: "",
//     content: "",
//     thumbnail: null,
//     images: [],
//     category: "",
//     status: "draft",
//     author: "",
//     currentThumbnail: "", // ảnh đại diện hiện tại
//     currentImages: [],    // ảnh mô tả hiện tại
//   });

//   const [categories, setCategories] = useState([]);
//   const [users, setUsers] = useState([]);

//   // Load dữ liệu lần đầu
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [postRes, catRes, userRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/baiviet"),
//           axios.get("http://localhost:5000/api/categories"),
//           axios.get("http://localhost:5000/api/users"),
//         ]);

//         const postData = postRes.data?.data || postRes.data || [];
//         setPosts(postData);
//         setFilteredPosts(postData);
//         setCategories(catRes.data?.data || catRes.data || []);
//         setUsers(userRes.data?.data || userRes.data || []);
//       } catch (err) {
//         console.error("Lỗi tải dữ liệu:", err);
//         alert("Không thể tải dữ liệu từ server!");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   // Tìm kiếm real-time
//   useEffect(() => {
//     if (!searchTerm.trim()) {
//       setFilteredPosts(posts);
//     } else {
//       const term = searchTerm.toLowerCase();
//       const filtered = posts.filter((post) =>
//         (post.title || "").toLowerCase().includes(term) ||
//         (post.slug || "").toLowerCase().includes(term) ||
//         (post.category?.category_name || "").toLowerCase().includes(term)
//       );
//       setFilteredPosts(filtered);
//     }
//     setCurrentPage(1); // Reset về trang 1 khi tìm kiếm
//   }, [searchTerm, posts]);

//   // Phân trang
//   const indexOfLastPost = currentPage * postsPerPage;
//   const indexOfFirstPost = indexOfLastPost - postsPerPage;
//   const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
//   const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Thêm mới
//   const handleAddNew = () => {
//     setForm({
//       title: "", slug: "", content: "", thumbnail: null, images: [], category: "", status: "draft", author: "",
//       currentThumbnail: "", currentImages: []
//     });
//     setEditId(null);
//     setMode("create");
//   };

//   // Sửa bài viết
//   const handleEdit = (post) => {
//     setForm({
//       title: post.title || "",
//       slug: post.slug || "",
//       content: post.content || "",
//       thumbnail: null,
//       images: [],
//       category: post.category?._id || "",
//       status: post.status || "draft",
//       author: post.author?._id || "",
//       currentThumbnail: post.thumbnail || "",
//       currentImages: post.images || [],
//     });
//     setEditId(post._id);
//     setMode("edit");
//   };

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleThumbnail = (e) => {
//     if (e.target.files[0]) setForm({ ...form, thumbnail: e.target.files[0] });
//   };

//   const handleImages = (e) => {
//     const files = Array.from(e.target.files);
//     setForm({ ...form, images: files });
//   };

//   // Submit tạo hoặc sửa
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.title || !form.content || !form.category) {
//       return alert("Vui lòng nhập tiêu đề, nội dung và chọn danh mục!");
//     }

//     const data = new FormData();
//     data.append("title", form.title);
//     data.append("slug", form.slug || form.title.toLowerCase().replace(/\s+/g, "-"));
//     data.append("content", form.content);
//     data.append("category", form.category);
//     data.append("status", form.status);
//     data.append("author", form.author || "");

//     if (form.thumbnail) data.append("thumbnail", form.thumbnail);
//     form.images.forEach((img) => data.append("images", img));

//     try {
//       let res;
//       if (mode === "create") {
//         res = await axios.post("http://localhost:5000/api/baiviet", data);
//         alert("Tạo bài viết thành công!");
//       } else {
//         res = await axios.put(`http://localhost:5000/api/baiviet/${editId}`, data);
//         alert("Cập nhật bài viết thành công!");
//       }

//       const updatedPost = res.data.data || res.data;
//       const newList = mode === "create"
//         ? [updatedPost, ...posts]
//         : posts.map((p) => (p._id === updatedPost._id ? updatedPost : p));

//       setPosts(newList);
//       setFilteredPosts(newList);
//       setMode("list");
//       setCurrentPage(1);
//     } catch (err) {
//       alert("Lỗi: " + (err.response?.data?.message || err.message));
//     }
//   };

//   // Xóa bài viết
//   const handleDelete = async (id) => {
//     if (!confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/baiviet/${id}`);
//       const updated = posts.filter((p) => p._id !== id);
//       setPosts(updated);
//       setFilteredPosts(updated);
//       alert("Xóa thành công!");
//     } catch (err) {
//       alert("Xóa thất bại!");
//     }
//   };

//   // Badge trạng thái
//   const StatusBadge = ({ status }) => {
//     const s = (status || "").toString().toLowerCase().trim();
//     if (s === "published") return <span className="badge badge-success px-3 py-2">Đã đăng</span>;
//     if (s === "draft") return <span className="badge badge-warning px-3 py-2">Bản nháp</span>;
//     return <span className="badge badge-secondary px-3 py-2">Không xác định</span>;
//   };

//   // Hiển thị ảnh
//   const Thumbnail = ({ url, title }) => {
//     const imageUrl = url ? `http://localhost:5000${url}` : null;
//     if (!imageUrl) {
//       return (
//         <div style={{ width: 90, height: 65, background: "#e9ecef", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#6c757d" }}>
//           Không có ảnh
//         </div>
//       );
//     }
//     return (
//       <img
//         src={imageUrl}
//         alt={title}
//         style={{ width: 90, height: 65, objectFit: "cover", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
//         onError={(e) => (e.target.src = "https://via.placeholder.com/90x65?text=No+Image")}
//       />
//     );
//   };

//   return (
//     <div id="page-top">
//       <div id="wrapper">
//         <AdminSidebar />

//         <div id="content-wrapper" className="d-flex flex-column">
//           <div id="content">
//             {/* TOPBAR */}
//             <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
//               <button id="sidebarToggleTop" className="btn btn-link d-md-none rounded-circle mr-3">
//                 <i className="fa fa-bars"></i>
//               </button>
//               <ul className="navbar-nav ml-auto">
//                 <li className="nav-item dropdown no-arrow">
//                   <a className="nav-link dropdown-toggle" href="#">
//                     <span className="mr-2 d-none d-lg-inline text-gray-600 small">Admin Táo Shop</span>
//                     <img className="img-profile rounded-circle" src="https://via.placeholder.com/40" alt="admin" />
//                   </a>
//                 </li>
//               </ul>
//             </nav>

//             <div className="container-fluid">

//               {/* DANH SÁCH BÀI VIẾT + PHÂN TRANG 10 */}
//               {mode === "list" && (
//                 <>
//                   <div className="d-sm-flex align-items-center justify-content-between mb-4">
//                     <h1 className="h3 mb-0 text-gray-800">Quản lý Bài Viết</h1>
//                     <button onClick={handleAddNew} className="btn btn-success btn-icon-split">
//                       <span className="icon text-white-50"><i className="fas fa-plus"></i></span>
//                       <span className="text">Thêm bài viết mới</span>
//                     </button>
//                   </div>

//                   {/* TÌM KIẾM */}
//                   <div className="card shadow mb-4">
//                     <div className="card-body">
//                       <div className="row align-items-center">
//                         <div className="col-md-8">
//                           <div className="input-group">
//                             <input
//                               type="text"
//                               className="form-control bg-light border-0 small"
//                               placeholder="Tìm kiếm theo tiêu đề, slug hoặc danh mục..."
//                               value={searchTerm}
//                               onChange={(e) => setSearchTerm(e.target.value)}
//                             />
//                             <div className="input-group-append">
//                               <button className="btn btn-primary" type="button">
//                                 <i className="fas fa-search fa-sm"></i>
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="col-md-4 text-md-right mt-3 mt-md-0">
//                           <small className="text-muted">
//                             Trang <strong>{currentPage}</strong>/{totalPages} • Hiển thị <strong>{currentPosts.length}</strong>/{filteredPosts.length} bài
//                           </small>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* BẢNG + LOADING */}
//                   {loading ? (
//                     <div className="text-center py-5">
//                       <div className="spinner-border text-primary" role="status"></div>
//                       <p className="mt-3">Đang tải danh sách bài viết...</p>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="card shadow">
//                         <div className="card-body">
//                           <div className="table-responsive">
//                             <table className="table table-bordered table-hover align-middle">
//                               <thead className="thead-light">
//                                 <tr>
//                                   <th style={{ width: "110px" }}>Ảnh</th>
//                                   <th>Tiêu đề</th>
//                                   <th>Danh mục</th>
//                                   <th>Tác giả</th>
//                                   <th>Trạng thái</th>
//                                   <th>Ngày tạo</th>
//                                   <th style={{ width: "150px" }}>Hành động</th>
//                                 </tr>
//                               </thead>
//                               <tbody>
//                                 {currentPosts.length === 0 ? (
//                                   <tr>
//                                     <td colSpan="7" className="text-center py-5 text-muted">
//                                       {searchTerm ? `Không tìm thấy kết quả cho "${searchTerm}"` : "Chưa có bài viết nào"}
//                                     </td>
//                                   </tr>
//                                 ) : (
//                                   currentPosts.map((post) => (
//                                     <tr key={post._id}>
//                                       <td><Thumbnail url={post.thumbnail} title={post.title} /></td>
//                                       <td>
//                                         <strong>{post.title || "Không có tiêu đề"}</strong>
//                                         {post.slug && <div className="small text-muted mt-1">/{post.slug}</div>}
//                                       </td>
//                                       <td>{post.category?.category_name || "Chưa có"}</td>
//                                       <td>{post.author?.name || post.author?.username || "Admin"}</td>
//                                       <td><StatusBadge status={post.status} /></td>
//                                       <td>{new Date(post.createdAt).toLocaleDateString("vi-VN")}</td>
//                                       <td>
//                                         <button className="btn btn-sm btn-info mr-1">Xem</button>
//                                         <button onClick={() => handleEdit(post)} className="btn btn-sm btn-warning mr-1">Sửa</button>
//                                         <button onClick={() => handleDelete(post._id)} className="btn btn-sm btn-danger">Xóa</button>
//                                       </td>
//                                     </tr>
//                                   ))
//                                 )}
//                               </tbody>
//                             </table>
//                           </div>
//                         </div>
//                       </div>

//                       {/* PHÂN TRANG ĐẸP */}
//                       {totalPages > 1 && (
//                         <nav aria-label="Page navigation">
//                           <ul className="pagination justify-content-center">
//                             <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//                               <button className="page-link" onClick={() => paginate(currentPage - 1)}>Trước</button>
//                             </li>
//                             {[...Array(totalPages)].map((_, i) => (
//                               <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
//                                 <button className="page-link" onClick={() => paginate(i + 1)}>{i + 1}</button>
//                               </li>
//                             ))}
//                             <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//                               <button className="page-link" onClick={() => paginate(currentPage + 1)}>Sau</button>
//                             </li>
//                           </ul>
//                         </nav>
//                       )}
//                     </>
//                   )}
//                 </>
//               )}

//               {/* FORM TẠO HOẶC SỬA BÀI VIẾT */}
//               {(mode === "create" || mode === "edit") && (
//                 <>
//                   <div className="d-sm-flex align-items-center justify-content-between mb-4">
//                     <h1 className="h3 mb-0 text-gray-800">
//                       {mode === "create" ? "Tạo Bài Viết Mới" : "Chỉnh Sửa Bài Viết"}
//                     </h1>
//                     <button onClick={() => setMode("list")} className="btn btn-secondary">
//                       Quay lại danh sách
//                     </button>
//                   </div>

//                   <div className="card shadow">
//                     <div className="card-header py-3 bg-primary">
//                       <h6 className="m-0 font-weight-bold text-white">Thông tin bài viết</h6>
//                     </div>
//                     <div className="card-body">
//                       <form onSubmit={handleSubmit}>
//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Tiêu đề <span className="text-danger">*</span></label>
//                           <input type="text" className="form-control" name="title" value={form.title} onChange={handleChange} required />
//                         </div>

//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Slug (tùy chọn)</label>
//                           <input type="text" className="form-control" name="slug" value={form.slug} onChange={handleChange} placeholder="Tự động tạo nếu để trống" />
//                         </div>

//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Nội dung <span className="text-danger">*</span></label>
//                           <textarea className="form-control" name="content" rows="12" value={form.content} onChange={handleChange} required />
//                         </div>

//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Ảnh đại diện {form.thumbnail && "(đã chọn mới)"}</label>
//                           <input type="file" accept="image/*" className="form-control" onChange={handleThumbnail} />
//                           {(form.thumbnail || form.currentThumbnail) && (
//                             <div className="mt-3">
//                               <img
//                                 src={form.thumbnail ? URL.createObjectURL(form.thumbnail) : `http://localhost:5000${form.currentThumbnail}`}
//                                 alt="Thumbnail"
//                                 className="img-thumbnail"
//                                 style={{ maxWidth: "350px", borderRadius: "8px" }}
//                               />
//                             </div>
//                           )}
//                         </div>

//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Ảnh mô tả (thêm mới)</label>
//                           <input type="file" multiple accept="image/*" className="form-control" onChange={handleImages} />
//                           {form.images.length > 0 && (
//                             <div className="row mt-3">
//                               {form.images.map((img, i) => (
//                                 <div key={i} className="col-md-3 mb-3">
//                                   <img src={URL.createObjectURL(img)} alt="" className="img-thumbnail" style={{ width: "100%", height: "140px", objectFit: "cover" }} />
//                                 </div>
//                               ))}
//                             </div>
//                           )}
//                           {form.currentImages.length > 0 && (
//                             <div className="mt-3">
//                               <p className="font-weight-bold">Ảnh hiện tại ({form.currentImages.length} ảnh):</p>
//                               <div className="row">
//                                 {form.currentImages.map((img, i) => (
//                                   <div key={i} className="col-md-3 mb-3">
//                                     <img src={`http://localhost:5000${img}`} alt="" className="img-thumbnail" style={{ width: "100%", height: "140px", objectFit: "cover" }} />
//                                   </div>
//                                 ))}
//                               </div>
//                             </div>
//                           )}
//                         </div>

//                         <div className="mb-3">
//                           <label className="form-label font-weight-bold">Danh mục <span className="text-danger">*</span></label>
//                           <select className="form-select" name="category" value={form.category} onChange={handleChange} required>
//                             <option value="">-- Chọn danh mục --</option>
//                             {categories.map((c) => (
//                               <option key={c._id} value={c._id}>{c.category_name}</option>
//                             ))}
//                           </select>
//                         </div>

//                         <div className="row">
//                           <div className="col-md-6 mb-3">
//                             <label className="form-label font-weight-bold">Trạng thái</label>
//                             <select className="form-select" name="status" value={form.status} onChange={handleChange}>
//                               <option value="draft">Bản nháp</option>
//                               <option value="published">Đã đăng</option>
//                             </select>
//                           </div>
//                           <div className="col-md-6 mb-3">
//                             <label className="form-label font-weight-bold">Tác giả</label>
//                             <select className="form-select" name="author" value={form.author} onChange={handleChange}>
//                               <option value="">-- Chọn tác giả --</option>
//                               {users.map((u) => (
//                                 <option key={u._id} value={u._id}>
//                                   {u.name || u.username || u.email}
//                                 </option>
//                               ))}
//                             </select>
//                           </div>
//                         </div>

//                         <div className="d-flex gap-3 mt-4">
//                           <button type="submit" className="btn btn-success btn-lg px-5">
//                             {mode === "create" ? "Tạo bài viết" : "Cập nhật bài viết"}
//                           </button>
//                           <button type="button" onClick={() => setMode("list")} className="btn btn-secondary btn-lg px-5">
//                             Hủy
//                           </button>
//                         </div>
//                       </form>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>

//           {/* FOOTER */}
//           <footer className="sticky-footer bg-white">
//             <div className="container my-auto">
//               <div className="copyright text-center my-auto">
//                 <span>Copyright © Táo Shop Admin {new Date().getFullYear()}</span>
//               </div>
//             </div>
//           </footer>
//         </div>
//       </div>
//     </div>
//   );
// }

/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../../component/Admin_cmp/sidebar.jsx";
import "../../assets/css/sb-admin-2.min.css";
import "../../assets/css/sb-admin-2.css";

export default function PostManager() {
  // ==================== STATE ====================
  const [mode, setMode] = useState("list"); // list | create | edit
  const [editId, setEditId] = useState(null);
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 7;

  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    thumbnail: null,
    images: [],
    category: "",
    status: "draft",
    author: "",
    currentThumbnail: "",   // URL ảnh đại diện hiện tại
    currentImages: [],      // Mảng URL ảnh mô tả hiện tại
  });

  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);

  // ==================== LOAD DATA ====================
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

  // ==================== TÌM KIẾM ====================
  useEffect(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter(
        (post) =>
          (post.title || "").toLowerCase().includes(term) ||
          (post.slug || "").toLowerCase().includes(term) ||
          (post.category?.category_name || "").toLowerCase().includes(term)
      );
      setFilteredPosts(filtered);
    }
    setCurrentPage(1);
  }, [searchTerm, posts]);

  // ==================== PHÂN TRANG ====================
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const paginate = (page) => setCurrentPage(page);

  // ==================== HÀNH ĐỘNG ====================
  const handleAddNew = () => {
    setForm({
      title: "", slug: "", content: "", thumbnail: null, images: [], category: "", status: "draft", author: "",
      currentThumbnail: "", currentImages: []
    });
    setEditId(null);
    setMode("create");
  };

  const handleEdit = (post) => {
    setForm({
      title: post.title || "",
      slug: post.slug || "",
      content: post.content || "",
      thumbnail: null,
      images: [],
      category: post.category?._id || "",
      status: post.status || "draft",
      author: post.author?._id || "",
      currentThumbnail: post.thumbnail || "",
      currentImages: post.images || [],
    });
    setEditId(post._id);
    setMode("edit");
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleThumbnail = (e) => {
    if (e.target.files[0]) setForm({ ...form, thumbnail: e.target.files[0] });
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, images: files });
  };

  // ==================== SUBMIT (TẠO / SỬA) ====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim() || !form.category) {
      return alert("Vui lòng nhập đầy đủ tiêu đề, nội dung và chọn danh mục!");
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("slug", form.slug || form.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""));
    data.append("content", form.content);
    data.append("category", form.category);
    data.append("status", form.status);
    if (form.author) data.append("author", form.author);

    if (form.thumbnail) data.append("thumbnail", form.thumbnail);
    form.images.forEach((img) => data.append("images", img));

    try {
      let res;
      if (mode === "create") {
        res = await axios.post("http://localhost:5000/api/baiviet", data);
        alert("Tạo bài viết thành công!");
      } else {
        res = await axios.put(`http://localhost:5000/api/baiviet/${editId}`, data);
        alert("Cập nhật bài viết thành công!");
      }

      const updatedPost = res.data.data || res.data;
      const newList =
        mode === "create"
          ? [updatedPost, ...posts]
          : posts.map((p) => (p._id === updatedPost._id ? updatedPost : p));

      setPosts(newList);
      setFilteredPosts(newList);
      setMode("list");
      setCurrentPage(1);
    } catch (err) {
      console.error(err);
      alert("Lỗi: " + (err.response?.data?.message || err.message));
    }
  };

  // ==================== XÓA ====================
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) return;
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

  // ==================== HELPER COMPONENTS ====================
  const StatusBadge = ({ status }) => {
    const s = (status || "").toString().toLowerCase();
    if (s === "published") return <span className="badge badge-success px-3 py-2">Đã đăng</span>;
    if (s === "draft") return <span className="badge badge-warning px-3 py-2">Bản nháp</span>;
    return <span className="badge badge-secondary px-3 py-2">Không xác định</span>;
  };

  const Thumbnail = ({ url, title }) => {
    const imageUrl = url ? `http://localhost:5000${url}` : null;
    if (!imageUrl)
      return (
        <div style={{ width: 90, height: 65, background: "#e9ecef", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#6c757d" }}>
          Không có ảnh
        </div>
      );
    return (
      <img
        src={imageUrl}
        alt={title}
        style={{ width: 90, height: 65, objectFit: "cover", borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        onError={(e) => (e.target.src = "https://via.placeholder.com/90x65?text=No+Image")}
      />
    );
  };

  // ==================== RENDER ====================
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
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">Admin Táo Shop</span>
                    <img className="img-profile rounded-circle" src="https://via.placeholder.com/40" alt="admin" />
                  </a>
                </li>
              </ul>
            </nav>

            <div className="container-fluid">

              {/* ==================== DANH SÁCH ==================== */}
              {mode === "list" && (
                <>
                  <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800">Quản lý Bài Viết</h1>
                    <button onClick={handleAddNew} className=" btn-success btn-icon-split">
                      <span className="icon text-white-50"><i className="fas fa-plus"></i></span>
                      <span className="text">Thêm bài viết mới</span>
                    </button>
                  </div>

                  {/* Tìm kiếm */}
                  <div className="card shadow mb-4">
                    <div className="card-body">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control bg-light border-0 small"
                          placeholder="Tìm kiếm theo tiêu đề, slug hoặc danh mục..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="input-group-append">
                          <button className="btn btn-primary" type="button"><i className="fas fa-search fa-sm"></i></button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bảng */}
                  {loading ? (
                    <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
                  ) : (
                    <>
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
                                {currentPosts.length === 0 ? (
                                  <tr><td colSpan="7" className="text-center py-5 text-muted">
                                    {searchTerm ? `Không tìm thấy kết quả cho "${searchTerm}"` : "Chưa có bài viết nào"}
                                  </td></tr>
                                ) : (
                                  currentPosts.map((post) => (
                                    <tr key={post._id}>
                                      <td><Thumbnail url={post.thumbnail} title={post.title} /></td>
                                      <td>
                                        <strong>{post.title || "Không có tiêu đề"}</strong>
                                        {post.slug && <div className="small text-muted mt-1">/{post.slug}</div>}
                                      </td>
                                      <td>{post.category?.category_name || "Chưa có"}</td>
                                      <td>{post.author?.name || post.author?.username || "Admin"}</td>
                                      <td><StatusBadge status={post.status} /></td>
                                      <td>{new Date(post.createdAt).toLocaleDateString("vi-VN")}</td>
                                      <td>
                                        <button onClick={() => handleEdit(post)} className="btn btn-sm btn-warning mr-1">Sửa</button>
                                        <button onClick={() => handleDelete(post._id)} className="btn btn-sm btn-danger">Xóa</button>
                                      </td>
                                    </tr>
                                  ))
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Phân trang */}
                      {totalPages > 1 && (
                        <nav>
                          <ul className="pagination justify-content-center">
                            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                              <button className="page-link" onClick={() => paginate(currentPage - 1)}>Trước</button>
                            </li>
                            {[...Array(totalPages)].map((_, i) => (
                              <li key={i + 1} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                                <button className="page-link" onClick={() => paginate(i + 1)}>{i + 1}</button>
                              </li>
                            ))}
                            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                              <button className="page-link" onClick={() => paginate(currentPage + 1)}>Sau</button>
                            </li>
                          </ul>
                        </nav>
                      )}
                    </>
                  )}
                </>
              )}

              {/* ==================== FORM TẠO / SỬA ==================== */}
              {(mode === "create" || mode === "edit") && (
                <>
                  <div className="d-sm-flex align-items-center justify-content-between mb-4">
                    <h1 className="h3 mb-0 text-gray-800">
                      {mode === "create" ? "Tạo Bài Viết Mới" : "Chỉnh Sửa Bài Viết"}
                    </h1>
                    <button onClick={() => setMode("list")} className="btn btn-secondary">Quay lại danh sách</button>
                  </div>

                  <div className="card shadow">
                    <div className="card-header py-3 bg-primary">
                      <h6 className="m-0 font-weight-bold text-white">Thông tin bài viết</h6>
                    </div>
                    <div className="card-body">
                      <form onSubmit={handleSubmit}>
                        <div className="row">
                          <div className="col-lg-8">
                            <div className="mb-3">
                              <label className="form-label font-weight-bold">Tiêu đề <span className="text-danger">*</span></label>
                              <input type="text" className="form-control" name="title" value={form.title} onChange={handleChange} required />
                            </div>

                            <div className="mb-3">
                              <label className="form-label font-weight-bold">Slug (tùy chọn)</label>
                              <input type="text" className="form-control" name="slug" value={form.slug} onChange={handleChange} placeholder="Tự động tạo nếu để trống" />
                            </div>

                            <div className="mb-3">
                              <label className="form-label font-weight-bold">Nội dung <span className="text-danger">*</span></label>
                              <textarea className="form-control" name="content" rows="12" value={form.content} onChange={handleChange} required />
                            </div>
                          </div>

                          <div className="col-lg-4">
                            {/* Ảnh đại diện */}
                            <div className="mb-3">
                              <label className="form-label font-weight-bold">
                                Ảnh đại diện {form.thumbnail && "(đã chọn file mới)"}
                              </label>
                              <input type="file" accept="image/*" className="form-control" onChange={handleThumbnail} />
                              {(form.currentThumbnail || form.thumbnail) && (
                                <div className="mt-3">
                                  <img
                                    src={form.thumbnail ? URL.createObjectURL(form.thumbnail) : `http://localhost:5000${form.currentThumbnail}`}
                                    alt="Thumbnail"
                                    className="img-thumbnail"
                                    style={{ width: "100%", maxHeight: "220px", objectFit: "cover", borderRadius: "8px" }}
                                  />
                                </div>
                              )}
                            </div>

                            {/* Ảnh mô tả */}
                            <div className="mb-3">
                              <label className="form-label font-weight-bold">Thêm ảnh mô tả (nhiều ảnh)</label>
                              <input type="file" multiple accept="image/*" className="form-control" onChange={handleImages} />
                            </div>

                            {/* Ảnh hiện tại */}
                            {form.currentImages.length > 0 && (
                              <div className="mb-3">
                                <p className="font-weight-bold text-success">Ảnh hiện tại (sẽ giữ nguyên nếu không thay):</p>
                                <div className="row g-2">
                                  {form.currentImages.map((img, i) => (
                                    <div key={i} className="col-4">
                                      <img src={`http://localhost:5000${img}`} alt="" className="img-thumbnail" style={{ width: "100%", height: "90px", objectFit: "cover" }} />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Ảnh mới chọn */}
                            {form.images.length > 0 && (
                              <div className="mt-3">
                                <p className="font-weight-bold text-primary">Ảnh mới sẽ được thêm:</p>
                                <div className="row g-2">
                                  {form.images.map((img, i) => (
                                    <div key={i} className="col-4">
                                      <img src={URL.createObjectURL(img)} alt="" className="img-thumbnail" style={{ width: "100%", height: "90px", objectFit: "cover" }} />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <hr />

                        <div className="row">
                          <div className="col-md-4 mb-3">
                            <label className="form-label font-weight-bold">Danh mục <span className="text-danger">*</span></label>
                            <select className="form-select" name="category" value={form.category} onChange={handleChange} required>
                              <option value="">-- Chọn danh mục --</option>
                              {categories.map((c) => (
                                <option key={c._id} value={c._id}>{c.category_name}</option>
                              ))}
                            </select>
                          </div>

                          <div className="col-md-4 mb-3">
                            <label className="form-label font-weight-bold">Trạng thái</label>
                            <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                              <option value="draft">Bản nháp</option>
                              <option value="published">Đã đăng</option>
                            </select>
                          </div>

                          <div className="col-md-4 mb-3">
                            <label className="form-label font-weight-bold">Tác giả</label>
                            <select className="form-select" name="author" value={form.author} onChange={handleChange}>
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
                            {mode === "create" ? "Tạo bài viết" : "Cập nhật bài viết"}
                          </button>
                          <button type="button" onClick={() => setMode("list")} className="btn btn-secondary btn-lg px-5">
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