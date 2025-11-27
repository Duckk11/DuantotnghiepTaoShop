/* eslint-disable no-unused-vars */
// // frontend/src/component/Admin_cmp/User.jsx
// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import AdminSidebar from "./sidebar.jsx";
// import "../../assets/css/sb-admin-2.css";
// import "../../assets/css/sb-admin-2.min.css";

// const API_BASE = "http://localhost:5000/api/users";

// function Avatar({ url, name, size = 56 }) {
//   if (url) {
//     return (
//       <img
//         src={url}
//         alt={name}
//         style={{
//           width: size,
//           height: size,
//           borderRadius: 8,
//           objectFit: "cover",
//         }}
//       />
//     );
//   }
//   const initials = (name || "U")
//     .split(" ")
//     .map((n) => n[0])
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();
//   return (
//     <div
//       style={{
//         width: size,
//         height: size,
//         borderRadius: 8,
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         background: "linear-gradient(135deg,#667eea,#764ba2)",
//         color: "#fff",
//         fontWeight: 700,
//         fontSize: 16,
//       }}
//     >
//       {initials}
//     </div>
//   );
// }

// export default function AdminUserPage() {
//   const location = useLocation();
//   const isActive = (path) => location.pathname.startsWith(path);

//   // UI state
//   const [openProducts, setOpenProducts] = useState(true);
//   const [users, setUsers] = useState([]);
//   const [loadingUsers, setLoadingUsers] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // Form state
//   const emptyForm = {
//     id: "",
//     name: "",
//     email: "",
//     role: "User",
//     avatarUrl: "",
//   };
//   const [form, setForm] = useState(emptyForm);
//   const [isEditing, setIsEditing] = useState(false);
//   const [avatarFile, setAvatarFile] = useState(null);
//   const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

//   // Normalize server user to UI user
//   const normalizeUser = (u, fallbackId) => ({
//     id: u._id || u.id || fallbackId,
//     name: u.name || u.fullname || u.username || "Người dùng",
//     email: u.email || "",
//     role: u.role || "User",
//     avatarUrl: u.avatar || u.avatarUrl || "",
//   });

//   // Load users on mount
//   useEffect(() => {
//     const load = async () => {
//       setLoadingUsers(true);
//       try {
//         const res = await fetch(API_BASE);
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         const json = await res.json();
//         const list = Array.isArray(json?.data)
//           ? json.data
//           : Array.isArray(json)
//           ? json
//           : json?.users || [];
//         setUsers(list.map((u, idx) => normalizeUser(u, `u-${idx}`)));
//         setErrorMsg("");
//       } catch (err) {
//         console.error("Load users error:", err);
//         setErrorMsg("Không tải được dữ liệu từ API — hiển thị dữ liệu mẫu.");
//         setUsers([
//           {
//             id: "U001",
//             name: "Cao Đức Quý",
//             email: "quy@example.com",
//             role: "Admin",
//             avatarUrl: "https://i.pravatar.cc/80?img=12",
//           },
//           {
//             id: "U002",
//             name: "Nguyễn Văn A",
//             email: "a@example.com",
//             role: "User",
//             avatarUrl: "https://i.pravatar.cc/80?img=5",
//           },
//         ]);
//       } finally {
//         setLoadingUsers(false);
//       }
//     };
//     load();
//   }, []);

//   // File input preview
//   const onFileChange = (e) => {
//     const f = e.target.files?.[0] || null;
//     setAvatarFile(f);
//     if (!f) return;
//     const reader = new FileReader();
//     reader.onload = () =>
//       setForm((prev) => ({ ...prev, avatarUrl: reader.result }));
//     reader.readAsDataURL(f);
//   };

//   // ---------- Helper functions for CRUD with fallbacks ----------
//   const tryFetchJSON = async (url, options) => {
//     const res = await fetch(url, options);
//     if (!res.ok) {
//       const txt = await res.text().catch(() => "");
//       throw new Error(`HTTP ${res.status} ${txt}`);
//     }
//     // try parse json, fallback null
//     const json = await res.json().catch(() => null);
//     return json;
//   };

//   // create user (POST /api/users) - supports file (FormData) or JSON
//   const createUser = async (payload) => {
//     setSubmitting(true);
//     try {
//       let options;
//       if (avatarFile) {
//         const fd = new FormData();
//         fd.append("name", payload.name);
//         fd.append("email", payload.email);
//         fd.append("role", payload.role);
//         fd.append("avatar", avatarFile); // server should accept field 'avatar'
//         options = { method: "POST", body: fd };
//       } else {
//         options = {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         };
//       }
//       const json = await tryFetchJSON(API_BASE, options);
//       const created = json?.data || json?.user || json || null;
//       if (!created)
//         throw new Error("Invalid response from server when creating user");
//       return normalizeUser(created, `u-${Date.now()}`);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // update user with fallback attempts (PUT / PATCH / update endpoints / singular / etc.)
//   const updateUser = async (id, payload) => {
//     setSubmitting(true);
//     const base = API_BASE.replace(/\/$/, "");
//     const jsonOptions = (method) => ({
//       method,
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });
//     const formOptions = (method) => {
//       const fd = new FormData();
//       fd.append("name", payload.name);
//       fd.append("email", payload.email);
//       fd.append("role", payload.role);
//       if (avatarFile) fd.append("avatar", avatarFile);
//       return { method, body: fd };
//     };

//     const attempts = [
//       {
//         url: `${base}/${id}`,
//         options: avatarFile ? formOptions("PUT") : jsonOptions("PUT"),
//       },
//       {
//         url: `${base}/${id}`,
//         options: avatarFile ? formOptions("PATCH") : jsonOptions("PATCH"),
//       },
//       {
//         url: `${base}/update/${id}`,
//         options: avatarFile ? formOptions("PUT") : jsonOptions("PUT"),
//       },
//       {
//         url: `${base}/update`,
//         options: avatarFile
//           ? formOptions("POST")
//           : {
//               method: "POST",
//               headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({ id, ...payload }),
//             },
//       },
//       {
//         url: `${base.replace("/users", "/user")}/${id}`,
//         options: avatarFile ? formOptions("PUT") : jsonOptions("PUT"),
//       },
//     ];

//     try {
//       for (const at of attempts) {
//         try {
//           const json = await tryFetchJSON(at.url, at.options);
//           const result = json?.data || json?.user || json || null;
//           if (result) return normalizeUser(result, id);
//         } catch (err) {
//           console.warn("update attempt failed:", at.url, err.message);
//         }
//       }
//       throw new Error(
//         "Không tìm thấy endpoint update phù hợp trên server (thử PUT/PATCH/update)."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // delete user with fallback attempts
//   const deleteUser = async (id) => {
//     setSubmitting(true);
//     const base = API_BASE.replace(/\/$/, "");
//     const attempts = [
//       { url: `${base}/${id}`, options: { method: "DELETE" } },
//       {
//         url: `${base}/delete`,
//         options: {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ id }),
//         },
//       },
//       {
//         url: `${base.replace("/users", "/user")}/${id}`,
//         options: { method: "DELETE" },
//       },
//     ];

//     try {
//       for (const at of attempts) {
//         try {
//           const res = await fetch(at.url, at.options);
//           if (!res.ok) {
//             const txt = await res.text().catch(() => "");
//             throw new Error(`HTTP ${res.status} ${txt}`);
//           }
//           return true;
//         } catch (err) {
//           console.warn("delete attempt failed:", at.url, err.message);
//         }
//       }
//       throw new Error("Không tìm thấy endpoint delete phù hợp trên server.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ---------- UI handlers ----------
//   const handleAdd = async (e) => {
//     e.preventDefault();
//     if (!form.name.trim() || !form.email.trim())
//       return alert("Vui lòng nhập tên và email.");
//     const payload = {
//       name: form.name.trim(),
//       email: form.email.trim(),
//       role: form.role,
//       avatarUrl: form.avatarUrl || "",
//     };

//     const tempId = `tmp-${Date.now()}`;
//     const optimistic = { ...payload, id: tempId };
//     setUsers((prev) => [optimistic, ...prev]);

//     try {
//       const created = await createUser(payload);
//       setUsers((prev) => [created, ...prev.filter((u) => u.id !== tempId)]);
//       setForm(emptyForm);
//       setAvatarFile(null);
//       alert("Thêm người dùng thành công");
//     } catch (err) {
//       setUsers((prev) => prev.filter((u) => u.id !== tempId));
//       console.error("Create error:", err);
//       alert("Thêm thất bại: " + (err.message || err));
//     }
//   };

//   const startEdit = (u) => {
//     setForm({
//       id: u.id,
//       name: u.name,
//       email: u.email,
//       role: u.role,
//       avatarUrl: u.avatarUrl || "",
//     });
//     setAvatarFile(null);
//     setIsEditing(true);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleEdit = async (e) => {
//     e.preventDefault();
//     if (!form.id) return alert("Không có id để cập nhật");
//     if (!form.name.trim() || !form.email.trim())
//       return alert("Vui lòng nhập tên và email.");
//     const payload = {
//       name: form.name.trim(),
//       email: form.email.trim(),
//       role: form.role,
//       avatarUrl: form.avatarUrl || "",
//     };

//     const prev = users.slice();
//     setUsers((u) =>
//       u.map((x) => (x.id === form.id ? { ...x, ...payload } : x))
//     );

//     try {
//       const updated = await updateUser(form.id, payload);
//       setUsers((u) => u.map((x) => (x.id === form.id ? updated : x)));
//       setForm(emptyForm);
//       setAvatarFile(null);
//       setIsEditing(false);
//       alert("Cập nhật thành công");
//     } catch (err) {
//       setUsers(prev);
//       console.error("Update error:", err);
//       alert("Cập nhật thất bại: " + (err.message || err));
//     }
//   };

//   const askDelete = (id) => setConfirmDelete({ show: true, id });

//   const doDelete = async () => {
//     const id = confirmDelete.id;
//     setConfirmDelete({ show: false, id: null });
//     const prev = users.slice();
//     setUsers((u) => u.filter((x) => x.id !== id));
//     try {
//       await deleteUser(id);
//       alert("Xóa thành công");
//     } catch (err) {
//       setUsers(prev);
//       console.error("Delete error:", err);
//       alert("Xóa thất bại: " + (err.message || err));
//     }
//   };

//   const toggleLock = async (id) => {
//     const prev = users.slice();
//     setUsers((u) =>
//       u.map((x) => (x.id === id ? { ...x, locked: !x.locked } : x))
//     );
//     try {
//       const p = await fetch(`${API_BASE}/${id}/toggle-lock`, {
//         method: "PATCH",
//       });
//       if (p.ok) return;
//       const target = users.find((x) => x.id === id) || {};
//       const payload = { ...target, locked: !target.locked };
//       await fetch(`${API_BASE}/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//     } catch (err) {
//       setUsers(prev);
//       console.error("toggleLock error:", err);
//       alert("Không thể thay đổi trạng thái: " + (err.message || err));
//     }
//   };

//   // ---------- Render ----------
//   return (
//     <div id="page-top">
//       <div id="wrapper" style={{ display: "flex", alignItems: "stretch" }}>
//         {/* Sidebar (styled to match your admin look) */}
//         {/* <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar" style={{ width: 260 }}>
//           <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
//             <div className="sidebar-brand-icon rotate-n-15"><i className="fas fa-laugh-wink" /></div>
//             <div className="sidebar-brand-text mx-3">TÁOSHOP</div>
//           </Link>

//           <hr className="sidebar-divider my-0" />

//           <li className={`nav-item ${isActive("/admin") && !isActive("/admin/user") ? "active" : ""}`}>
//             <Link className="nav-link" to="/admin"><i className="fas fa-fw fa-tachometer-alt" /><span> Dashboard</span></Link>
//           </li>

//           <hr className="sidebar-divider" />
//           <div className="sidebar-heading">THÔNG TIN</div>

//           <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
//             <Link className="nav-link" to="/admin/user"><i className="fas fa-user" /><span> Cá Nhân</span></Link>
//           </li>

//           <li className="nav-item">
//             <a className="nav-link" href="#"><i className="fas fa-cog" /><span> Cài Đặt Cá Nhân</span></a>
//           </li>

//           <hr className="sidebar-divider" />
//           <div className="sidebar-heading">QUẢN LÝ</div>

//           <li className={`nav-item`}>
//             <a className="nav-link collapsed" href="#" onClick={(e) => { e.preventDefault(); setOpenProducts(s => !s); }} data-toggle="collapse" data-target="#collapseProducts">
//               <i className="fas fa-box-open" /><span> Sản phẩm</span>
//             </a>
//             {openProducts && (
//               <div style={{ background: "#fff", margin: "10px 12px", padding: 10, borderRadius: 10 }}>
//                 <Link className="collapse-item" to="/admin/iphone">iPhone</Link>
//                 <Link className="collapse-item" to="/admin/macbook">Macbook</Link>
//                 <Link className="collapse-item" to="/admin/ipad">iPad</Link>
//                 <Link className="collapse-item" to="/admin/phukien">Phụ kiện</Link>
//                 <Link className="collapse-item" to="/admin/applewatch">Apple Watch</Link>
//                 <Link className="collapse-item" to="/admin/airpods">Airpods</Link>
//                 <Link className="collapse-item" to="/admin/manhinh">Màn hình</Link>
//               </div>
//             )}
//           </li>

//           <li className={`nav-item ${isActive("/admin/user") ? "active" : ""}`}>
//             <Link className="nav-link" to="/admin/user"><i className="fas fa-users" /><span> Người Dùng</span></Link>
//           </li>

//           <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-shopping-cart" /><span> Đơn Hàng</span></a></li>
//           <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-newspaper" /><span> Tin Tức</span></a></li>

//           <hr className="sidebar-divider d-none d-md-block" />
//         </ul> */}
//         <AdminSidebar />
//         {/* content area */}
//         <div
//           id="content-wrapper"
//           className="d-flex flex-column"
//           style={{ flex: 1, paddingLeft: 20, paddingRight: 20 }}
//         >
//           <div id="content">
//             <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
//               <form className="form-inline mr-auto w-100">
//                 <div
//                   className="input-group"
//                   style={{ maxWidth: 780, width: "100%" }}
//                 >
//                   <input
//                     className="form-control bg-light border-0 small"
//                     placeholder="Tìm kiếm người dùng..."
//                   />
//                   <div className="input-group-append">
//                     <button className="btn btn-danger" type="button">
//                       <i className="fas fa-search fa-sm" />
//                     </button>
//                   </div>
//                 </div>
//               </form>

//               <ul className="navbar-nav ml-auto">
//                 <li className="nav-item dropdown no-arrow">
//                   <div
//                     className="nav-link btn btn-link"
//                     style={{ textDecoration: "none" }}
//                   >
//                     <span className="mr-2 d-none d-lg-inline text-gray-600 small">
//                       Admin
//                     </span>
//                     <img
//                       className="img-profile rounded-circle"
//                       src="img/undraw_profile.svg"
//                       alt="profile"
//                       style={{ width: 36, height: 36 }}
//                     />
//                   </div>
//                 </li>
//               </ul>
//             </nav>

//             <div className="container-fluid">
//               <div className="d-flex align-items-center justify-content-between mb-3">
//                 <div>
//                   <h1 className="h3 mb-0 text-gray-800">Quản lý Người Dùng</h1>
//                   <div className="small text-muted">
//                     Thêm / Sửa / Xóa / Thay đổi trạng thái
//                   </div>
//                 </div>
//               </div>

//               {errorMsg && (
//                 <div className="alert alert-warning">{errorMsg}</div>
//               )}

//               {/* form card */}
//               <div className="card mb-4 shadow-sm" style={{ borderRadius: 12 }}>
//                 <div className="card-body">
//                   <form onSubmit={isEditing ? handleEdit : handleAdd}>
//                     <div className="row">
//                       <div className="col-lg-3 col-md-4 d-flex flex-column align-items-center">
//                         <label className="small mb-2">Ảnh đại diện</label>
//                         <div style={{ marginBottom: 8 }}>
//                           <Avatar
//                             url={form.avatarUrl}
//                             name={form.name}
//                             size={96}
//                           />
//                         </div>
//                         <input
//                           type="file"
//                           accept="image/*"
//                           className="form-control-file mb-2"
//                           onChange={onFileChange}
//                         />
//                         <small className="text-muted">Hoặc dán URL ảnh</small>
//                         <input
//                           className="form-control mt-2"
//                           placeholder="Avatar URL"
//                           value={form.avatarUrl}
//                           onChange={(e) =>
//                             setForm((prev) => ({
//                               ...prev,
//                               avatarUrl: e.target.value,
//                             }))
//                           }
//                         />
//                       </div>

//                       <div className="col-lg-9 col-md-8">
//                         <div className="form-row">
//                           <div className="form-group col-md-6">
//                             <label className="small">Tên</label>
//                             <input
//                               required
//                               className="form-control"
//                               value={form.name}
//                               onChange={(e) =>
//                                 setForm({ ...form, name: e.target.value })
//                               }
//                             />
//                           </div>
//                           <div className="form-group col-md-6">
//                             <label className="small">Email</label>
//                             <input
//                               required
//                               type="email"
//                               className="form-control"
//                               value={form.email}
//                               onChange={(e) =>
//                                 setForm({ ...form, email: e.target.value })
//                               }
//                             />
//                           </div>
//                         </div>

//                         <div className="form-row align-items-end">
//                           <div className="form-group col-md-4">
//                             <label className="small">Vai trò</label>
//                             <select
//                               className="form-control"
//                               value={form.role}
//                               onChange={(e) =>
//                                 setForm({ ...form, role: e.target.value })
//                               }
//                             >
//                               <option>Admin</option>
//                               <option>User</option>
//                             </select>
//                           </div>

//                           <div className="form-group col-md-8 d-flex align-items-end justify-content-end">
//                             <button
//                               disabled={submitting}
//                               type="submit"
//                               className={`btn ${
//                                 isEditing ? "btn-success" : "btn-danger"
//                               } ml-2`}
//                             >
//                               {submitting
//                                 ? "Đang gửi..."
//                                 : isEditing
//                                 ? "Lưu thay đổi"
//                                 : "Thêm Người Dùng"}
//                             </button>
//                             {isEditing && (
//                               <button
//                                 type="button"
//                                 className="btn btn-secondary ml-2"
//                                 onClick={() => {
//                                   setForm(emptyForm);
//                                   setIsEditing(false);
//                                   setAvatarFile(null);
//                                 }}
//                               >
//                                 Hủy
//                               </button>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </form>
//                 </div>
//               </div>

//               {/* table */}
//               <div className="card shadow-sm" style={{ borderRadius: 12 }}>
//                 <div className="card-body p-0">
//                   {loadingUsers ? (
//                     <div className="text-center py-4 text-muted">
//                       Đang tải dữ liệu...
//                     </div>
//                   ) : (
//                     <div className="table-responsive">
//                       <table className="table mb-0 align-middle">
//                         <thead style={{ background: "#fff" }}>
//                           <tr>
//                             <th style={{ width: 120, paddingLeft: 20 }}>
//                               Avatar
//                             </th>
//                             <th style={{ minWidth: 220 }}>Tên</th>
//                             <th style={{ minWidth: 220 }}>Email</th>
//                             <th style={{ width: 120 }}>Vai trò</th>
//                             <th style={{ width: 260 }}>Hành động</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {users.length === 0 ? (
//                             <tr>
//                               <td
//                                 colSpan="5"
//                                 className="text-center text-muted py-4"
//                               >
//                                 Không có người dùng
//                               </td>
//                             </tr>
//                           ) : (
//                             users.map((u) => (
//                               <tr key={u.id}>
//                                 <td style={{ paddingLeft: 20 }}>
//                                   <Avatar url={u.avatarUrl} name={u.name} />
//                                 </td>
//                                 <td style={{ fontWeight: 700 }}>
//                                   {u.name}
//                                   <div className="text-muted small">{u.id}</div>
//                                 </td>
//                                 <td>{u.email}</td>
//                                 <td>{u.role}</td>
//                                 <td>
//                                   <div style={{ display: "flex", gap: 8 }}>
//                                     <button
//                                       className="btn btn-sm btn-light border"
//                                       onClick={() => startEdit(u)}
//                                     >
//                                       Sửa
//                                     </button>
//                                     <Link
//                                       to={`/admin/user/${u.id}`}
//                                       className="btn btn-sm btn-info text-white"
//                                     >
//                                       Xem
//                                     </Link>
//                                     <button
//                                       className="btn btn-sm btn-warning"
//                                       onClick={() => toggleLock(u.id)}
//                                     >
//                                       {u.locked ? "Mở" : "Khóa"}
//                                     </button>
//                                     <button
//                                       className="btn btn-sm btn-danger"
//                                       onClick={() => askDelete(u.id)}
//                                     >
//                                       Xóa
//                                     </button>
//                                   </div>
//                                 </td>
//                               </tr>
//                             ))
//                           )}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div className="text-center small text-muted mt-4 mb-2">
//                 © TáoShop 2025
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* delete confirm */}
//       {confirmDelete.show && (
//         <div
//           style={{
//             position: "fixed",
//             left: 0,
//             top: 0,
//             right: 0,
//             bottom: 0,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             background: "rgba(0,0,0,0.35)",
//             zIndex: 3000,
//           }}
//         >
//           <div
//             style={{
//               width: 420,
//               background: "#fff",
//               borderRadius: 8,
//               padding: 18,
//             }}
//           >
//             <h5>Xác nhận xóa</h5>
//             <p className="text-muted">
//               Bạn có chắc muốn xóa người dùng này? Hành động không thể hoàn tác.
//             </p>
//             <div className="d-flex justify-content-end">
//               <button
//                 className="btn btn-light mr-2"
//                 onClick={() => setConfirmDelete({ show: false, id: null })}
//               >
//                 Hủy
//               </button>
//               <button className="btn btn-danger" onClick={doDelete}>
//                 Xóa
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         .collapse-item { display:block; padding:8px 10px; color:#333; text-decoration:none; border-radius:6px; font-size:14px; }
//         .collapse-item:hover { background:#f3f6ff; color:#0b4ed9; }
//         .sidebar .nav-item .nav-link { padding: 0.85rem 1rem; }
//         .sidebar .sidebar-heading { padding: 1rem 1rem 0.5rem; color: rgba(255,255,255,0.85); text-transform: uppercase; font-size: 0.85rem; }
//         .card { overflow: hidden; }
//         .table th, .table td { vertical-align: middle; }
//       `}</style>
//     </div>
//   );
// }

// frontend/src/component/Admin_cmp/User.jsx
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AdminSidebar from "./sidebar.jsx";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

const API_BASE = "http://localhost:5000/api/users";

function Avatar({ url, name, size = 56 }) {
  if (url) {
    return (
      <img
        src={url}
        alt={name}
        style={{ width: size, height: size, borderRadius: 8, objectFit: "cover" }}
        onError={(e) => (e.target.src = "https://via.placeholder.com/80?text=Avatar")}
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
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        color: "#fff",
        fontWeight: 700,
        fontSize: 16,
      }}
    >
      {initials}
    </div>
  );
}

export default function AdminUserPage() {
  const location = useLocation();

  // State
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ id: "", name: "", email: "", role: "User", avatarUrl: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

  // Load users
  useEffect(() => {
    const load = async () => {
      setLoadingUsers(true);
      try {
        const res = await fetch(API_BASE);
        if (!res.ok) throw new Error("Lỗi server");
        const json = await res.json();
        const list = (json?.data || json?.users || json || []).map((u, i) => ({
          id: u._id || u.id || `u-${i}`,
          name: u.name || u.fullname || "Người dùng",
          email: u.email || "",
          role: u.role || "User",
          avatarUrl: u.avatar || "",
        }));
        setUsers(list);
      } catch (error) {
        setErrorMsg("Không kết nối được server – hiển thị dữ liệu mẫu");
        setUsers([
          { id: "1", name: "Cao Đức Quý", email: "quy@tao.shop", role: "Admin", avatarUrl: "https://i.pravatar.cc/150?img=12" },
          { id: "2", name: "Nguyễn Văn A", email: "a@gmail.com", role: "User", avatarUrl: "https://i.pravatar.cc/150?img=5" },
        ]);
      } finally {
        setLoadingUsers(false);
      }
    };
    load();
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
    if (!form.name.trim() || !form.email.trim()) return alert("Nhập đầy đủ tên và email!");

    const payload = { name: form.name.trim(), email: form.email.trim(), role: form.role };
    const isCreate = !isEditing;

    setSubmitting(true);
    try {
      const url = isCreate ? API_BASE : `${API_BASE}/${form.id}`;
      const method = isCreate ? "POST" : "PUT";
      const body = avatarFile
        ? (() => {
            const fd = new FormData();
            fd.append("name", payload.name);
            fd.append("email", payload.email);
            fd.append("role", payload.role);
            fd.append("avatar", avatarFile);
            return fd;
          })()
        : JSON.stringify(payload);

      const res = await fetch(url, {
        method,
        body,
        headers: avatarFile ? {} : { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Lỗi server");

      if (isCreate) {
        alert("Thêm thành công!");
        setForm({ id: "", name: "", email: "", role: "User", avatarUrl: "" });
        setAvatarFile(null);
        window.location.reload();
      } else {
        alert("Cập nhật thành công!");
        setIsEditing(false);
        setForm({ id: "", name: "", email: "", role: "User", avatarUrl: "" });
        setAvatarFile(null);
      }
    } catch (err) {
      alert("Lỗi: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (u) => {
    setForm({ id: u.id, name: u.name, email: u.email, role: u.role, avatarUrl: u.avatarUrl });
    setAvatarFile(null);
    setIsEditing(true);
  };

  const askDelete = (id) => setConfirmDelete({ show: true, id });

  const doDelete = async () => {
    try {
      await fetch(`${API_BASE}/${confirmDelete.id}`, { method: "DELETE" });
      setUsers(prev => prev.filter(u => u.id !== confirmDelete.id));
      alert("Xóa thành công!");
    } catch {
      alert("Xóa thất bại");
    } finally {
      setConfirmDelete({ show: false, id: null });
    }
  };

  return (
    <div id="page-top">
      <div id="wrapper">

        {/* SIDEBAR – HIỆN ĐẸP, SÁT TRÁI, ĐẦY ĐỦ CHỨC NĂNG */}
        <AdminSidebar />

        {/* CONTENT WRAPPER */}
        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">

            {/* TOPBAR */}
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

            {/* MAIN CONTENT */}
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
                        <Avatar url={form.avatarUrl} name={form.name} size={100} />
                        <input type="file" accept="image/*" className="form-control mt-3" onChange={onFileChange} />
                        <small className="text-muted d-block mt-2">Hoặc nhập URL ảnh</small>
                        <input className="form-control" placeholder="https://..." value={form.avatarUrl} onChange={e => setForm({ ...form, avatarUrl: e.target.value })} />
                      </div>
                      <div className="col-md-9">
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <label>Tên</label>
                            <input className="form-control" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                          </div>
                          <div className="col-md-6 mb-3">
                            <label>Email</label>
                            <input className="form-control" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                          </div>
                          <div className="col-md-4 mb-3">
                            <label>Vai trò</label>
                            <select className="form-control" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                              <option value="Admin">Admin</option>
                              <option value="User">User</option>
                            </select>
                          </div>
                          <div className="col-md-8 mb-3 d-flex align-items-end">
                            <button type="submit" className={`btn ${isEditing ? "btn-success" : "btn-primary"} mr-2`} disabled={submitting}>
                              {submitting ? "Đang lưu..." : isEditing ? "Cập nhật" : "Thêm mới"}
                            </button>
                            {isEditing && (
                              <button type="button" className="btn btn-secondary" onClick={() => { setIsEditing(false); setForm({ id: "", name: "", email: "", role: "User", avatarUrl: "" }); }}>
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

              {/* Bảng danh sách */}
              <div className="card shadow">
                <div className="card-body">
                  {loadingUsers ? (
                    <p className="text-center">Đang tải...</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-bordered table-hover">
                        <thead className="thead-light">
                          <tr>
                            <th>Avatar</th>
                            <th>Tên</th>
                            <th>Email</th>
                            <th>Vai trò</th>
                            <th>Hành động</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.map(u => (
                            <tr key={u.id}>
                              <td><Avatar url={u.avatarUrl} name={u.name} size={50} /></td>
                              <td><strong>{u.name}</strong></td>
                              <td>{u.email}</td>
                              <td><span className={`badge badge-${u.role === "Admin" ? "danger" : "info"}`}>{u.role}</span></td>
                              <td>
                                <button className="btn btn-sm btn-warning mr-1" onClick={() => startEdit(u)}>Sửa</button>
                                <button className="btn btn-sm btn-danger" onClick={() => askDelete(u.id)}>Xóa</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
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
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
          <div className="bg-white p-4 rounded shadow" style={{ width: 400 }}>
            <h5>Xác nhận xóa</h5>
            <p>Bạn có chắc chắn muốn xóa người dùng này?</p>
            <div className="text-right">
              <button className="btn btn-secondary mr-2" onClick={() => setConfirmDelete({ show: false, id: null })}>Hủy</button>
              <button className="btn btn-danger" onClick={doDelete}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}