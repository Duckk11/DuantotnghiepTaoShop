

// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import "../../assets/css/sb-admin-2.css";
// import "../../assets/css/sb-admin-2.min.css";

// // ==================== usePersistedState ====================
// function usePersistedState(key, defaultValue) {
//   const [state, setState] = useState(() => {
//     try {
//       const raw = localStorage.getItem(key);
//       return raw !== null ? JSON.parse(raw) : defaultValue;
//     } catch (err) {
//       console.warn(`[usePersistedState] Không thể đọc "${key}":`, err);
//       return defaultValue;
//     }
//   });
//   useEffect(() => {
//     try {
//       localStorage.setItem(key, JSON.stringify(state));
//     } catch (err) {
//       console.warn(`[usePersistedState] Không thể lưu "${key}":`, err);
//     }
//   }, [key, state]);
//   return [state, setState];
// }

// // ==================== Helper ====================
// const currencyVN = (n) =>
//   (Number(n) || 0).toLocaleString("vi-VN", {
//     style: "currency",
//     currency: "VND",
//   });

// const generateSlug = (str) =>
//   str
//     .toLowerCase()
//     .normalize("NFD")
//     .replace(/[\u0300-\u036f]/g, "")
//     .replace(/đ/g, "d")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

// const PREDEFINED_COLORS = [
//   { name: "Đen", hex: "#1a1a1a" },
//   { name: "Trắng", hex: "#f8f8f8" },
//   { name: "Xanh dương", hex: "#007aff" },
//   { name: "Vàng", hex: "#fad5a5" },
//   { name: "Tím", hex: "#c7a0ff" },
//   { name: "Xanh lá", hex: "#34c759" },
//   { name: "Đỏ", hex: "#ff3b30" },
//   { name: "Bạc", hex: "#e5e5e5" },
//   { name: "Hồng", hex: "#ff6bcb" },
//   { name: "Titan tự nhiên", hex: "#a89f94" },
//   { name: "Titan đen", hex: "#3c3c44" },
//   { name: "Titan trắng", hex: "#d9d6d1" },
// ];

// const STORAGE_OPTIONS = ["128GB", "256GB", "512GB", "1TB", "2TB"];

// const emptyForm = {
//   name: "",
//   slug: "",
//   shortDescription: "",
//   description: "",
//   basePrice: 0,
//   images: [],
//   specifications: {
//     screen: "",
//     chipset: "",
//     battery: "",
//     camera: "",
//     charging: "",
//     os: "",
//   },
//   variants: [],
//   metaTitle: "",
//   metaDescription: "",
//   flashSale: { isActive: false, discountPercent: 0, endTime: "" },
// };

// export default function ProductCategoryAdmin({
//   categoryMatches = ["phukien"],
//   title = "Sản phẩm",
// }) {
//   const [openProducts, setOpenProducts] = usePersistedState("tc_openProducts", true);
//   const [showModal, setShowModal] = useState(false);
//   const [modalMode, setModalMode] = useState("create");
//   const [editingId, setEditingId] = useState(null);
//   const [search, setSearch] = usePersistedState("tc_search", "");
//   const [submitting, setSubmitting] = useState(false);
//   const [form, setForm] = useState(emptyForm);
//   const [products, setProducts] = usePersistedState("tc_products", []);
//   const [categoryId, setCategoryId] = usePersistedState("tc_categoryId", null);
//   const [allCategories, setAllCategories] = usePersistedState("tc_allCategories", []);
//   const [mainImageFiles, setMainImageFiles] = useState([]);
//   const [variantImageFiles, setVariantImageFiles] = useState({});
//   const location = useLocation();

//   // ==================== FETCH DATA ====================
//   useEffect(() => {
//     const fetchAll = async () => {
//       try {
//         const catRes = await fetch("http://localhost:5000/api/categories");
//         const catJson = await catRes.json();
//         const cats = Array.isArray(catJson?.data) ? catJson.data : [];
//         setAllCategories(cats);

//         const found = cats.find((c) =>
//           categoryMatches.some(
//             (m) =>
//               (c.category_name || "").toLowerCase().includes(m) ||
//               (c.slug || "").toLowerCase().includes(m)
//           )
//         );
//         if (found) setCategoryId(found._id);

//         const res = await fetch("http://localhost:5000/api/products");
//         const json = await res.json();
//         const mapped = (json.data || []).map((p) => ({
//           id: p._id,
//           name: p.name || "Không tên",
//           imageDataUrl: p.images?.[0]
//             ? `http://localhost:5000${p.images[0]}`
//             : "https://via.placeholder.com/80",
//           _raw: p,
//         }));

//         const filtered = categoryId
//           ? mapped.filter(
//               (p) =>
//                 String(p._raw.category?._id || p._raw.category) === String(categoryId)
//             )
//           : mapped;
//         setProducts(filtered);
//       } catch (err) {
//         console.error("Lỗi tải dữ liệu:", err);
//         alert("Không thể tải dữ liệu từ server!");
//       }
//     };
//     fetchAll();
//   }, [categoryMatches]);

//   const filtered = useMemo(
//     () =>
//       !search.trim()
//         ? products
//         : products.filter((p) =>
//             p.name.toLowerCase().includes(search.toLowerCase())
//           ),
//     [products, search]
//   );

//   // ==================== MODAL CONTROL ====================
//   const openCreate = () => {
//     setModalMode("create");
//     setEditingId(null);
//     setForm(emptyForm);
//     setMainImageFiles([]);
//     setVariantImageFiles({});
//     setShowModal(true);
//   };

//   const openEdit = (item) => {
//     const p = item._raw;
//     setModalMode("edit");
//     setEditingId(item.id);
//     const safeSlug = p.slug?.trim() || generateSlug(p.name || "");

//     setForm({
//       name: p.name || "",
//       slug: safeSlug,
//       shortDescription: p.shortDescription || "",
//       description: p.description || "",
//       basePrice: p.basePrice || 0,
//       images: p.images?.map((img) => `http://localhost:5000${img}`) || [],
//       specifications: p.specifications || {
//         screen: "", chipset: "", battery: "", camera: "", charging: "", os: "",
//       },
//       variants: (p.variants || []).map((v) => ({
//         color: v.attributes?.color || "",
//         storage: v.attributes?.storage || "",
//         sku: v.sku || "",
//         price: v.price || 0,
//         stock: v.stock || 0,
//         discountPercent: v.discountPercent || 0,
//         images: v.images?.map((img) => `http://localhost:5000${img}`) || [],
//       })),
//       metaTitle: p.metaTitle || "",
//       metaDescription: p.metaDescription || "",
//       flashSale: p.flashSale || { isActive: false, discountPercent: 0, endTime: "" },
//     });
//     setMainImageFiles([]);
//     setVariantImageFiles({});
//     setShowModal(true);
//   };

//   const closeModal = () => !submitting && setShowModal(false);

//   // ==================== XỬ LÝ ẢNH ====================
//   const handleMainImages = (e) => {
//     const files = Array.from(e.target.files);
//     setMainImageFiles(files);
//     const previews = files.map((f) => URL.createObjectURL(f));
//     setForm((p) => ({ ...p, images: previews }));
//   };

//   const handleVariantImages = (idx, e) => {
//     const files = Array.from(e.target.files);
//     setVariantImageFiles((prev) => ({ ...prev, [idx]: files }));
//     const previews = files.map((f) => URL.createObjectURL(f));
//     setForm((p) => {
//       const v = [...p.variants];
//       v[idx].images = previews;
//       return { ...p, variants: v };
//     });
//   };

//   const addVariant = () =>
//     setForm((p) => ({
//       ...p,
//       variants: [
//         ...p.variants,
//         {
//           color: "",
//           storage: "",
//           price: "",
//           stock: 0,
//           discountPercent: 0,
//           images: [],
//           sku: "",
//         },
//       ],
//     }));

//   const updateVariant = (idx, field, value) => {
//     setForm((p) => {
//       const variants = [...p.variants];
//       if (field === "price") {
//         variants[idx].price = value === "" ? "" : Number(value) || 0;
//       } else {
//         variants[idx][field] = value;
//       }
//       // Tạo SKU tự động để hiển thị
//       if (variants[idx].color && variants[idx].storage && p.slug) {
//         const colorSlug = variants[idx].color.toLowerCase().replace(/\s+/g, "-");
//         const storageSlug = variants[idx].storage.toLowerCase().replace(/\s+/g, "-");
//         variants[idx].sku = `${p.slug}-${colorSlug}-${storageSlug}`.toUpperCase();
//       }
//       return { ...p, variants };
//     });
//   };

//   const deleteVariant = (idx) =>
//     setForm((p) => ({
//       ...p,
//       variants: p.variants.filter((_, i) => i !== idx),
//     }));

//   // ==================== SUBMIT - ĐÃ FIX HOÀN TOÀN (CHỈ GỬI JSON + ẢNH) ====================
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.name.trim()) return alert("Vui lòng nhập tên sản phẩm");
//     if (form.variants.length === 0) return alert("Phải có ít nhất 1 phiên bản");

//     for (const v of form.variants) {
//       if (!v.color?.trim()) return alert("Vui lòng nhập màu sắc cho tất cả phiên bản");
//       if (!v.storage) return alert("Vui lòng chọn dung lượng cho tất cả phiên bản");
//       if (!v.price || Number(v.price) <= 0) return alert("Giá phải lớn hơn 0");
//     }

//     setSubmitting(true);
//     const formData = new FormData();

//     formData.append("name", form.name.trim());
//     formData.append("slug", form.slug.trim());
//     formData.append("basePrice", form.basePrice || 0);
//     formData.append("category", categoryId);
//     formData.append("shortDescription", form.shortDescription || "");
//     formData.append("description", form.description || "");
//     formData.append("metaTitle", form.metaTitle || form.name);
//     formData.append("metaDescription", form.metaDescription || form.shortDescription);
//     formData.append("specifications", JSON.stringify(form.specifications));

//     // Flash Sale
//     if (form.flashSale?.isActive) {
//       formData.append("flashSale[isActive]", "true");
//       formData.append("flashSale[discountPercent]", form.flashSale.discountPercent || 0);
//       formData.append("flashSale[endTime]", form.flashSale.endTime || "");
//     }

//     // Ảnh chính
//     mainImageFiles.forEach((file) => formData.append("images", file));

//     // GỬI VARIANT DƯỚI DẠNG JSON STRING → backend tự sinh SKU
//     formData.append("variants", JSON.stringify(
//       form.variants.map(v => ({
//         attributes: {
//           color: v.color.trim(),
//           storage: v.storage.trim(),
//         },
//         price: Number(v.price),
//         stock: Number(v.stock || 0),
//         discountPercent: Number(v.discountPercent || 0),
//       }))
//     ));

//     // Ảnh variant theo index
//     Object.keys(variantImageFiles).forEach((idx) => {
//       const files = variantImageFiles[idx] || [];
//       files.forEach((file) => formData.append(`variantImages[${idx}]`, file));
//     });

//     try {
//       const method = modalMode === "create" ? "POST" : "PUT";
//       const url = modalMode === "create"
//         ? "http://localhost:5000/api/products"
//         : `http://localhost:5000/api/products/${editingId}`;

//       const res = await fetch(url, { method, body: formData });

//       let json;
//       const contentType = res.headers.get("content-type");
//       if (contentType && contentType.includes("application/json")) {
//         json = await res.json();
//       } else {
//         throw new Error("Server trả về lỗi không phải JSON");
//       }

//       if (!res.ok) throw new Error(json.message || "Lỗi server");

//       alert(modalMode === "create" ? "Tạo sản phẩm thành công!" : "Cập nhật thành công!");
//       setShowModal(false);
//       window.location.reload();
//     } catch (err) {
//       console.error("Lỗi submit:", err);
//       alert("Lỗi: " + (err.message || "Không thể kết nối server"));
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ==================== XÓA SẢN PHẨM ====================
//   const remove = async (id, e) => {
//     if (!window.confirm("Xóa sản phẩm này? Không thể hoàn tác!")) return;
//     const btn = e.currentTarget;
//     const orig = btn.innerHTML;
//     btn.disabled = true;
//     btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xóa...';
//     try {
//       const res = await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
//       if (!res.ok) throw new Error("Xóa thất bại");
//       setProducts((p) => p.filter((x) => x.id !== id));
//       alert("Xóa thành công!");
//     } catch (err) {
//       alert("Xóa thất bại: " + err.message);
//     } finally {
//       btn.disabled = false;
//       btn.innerHTML = orig;
//     }
//   };

//   // ==================== RENDER HOÀN CHỈNH ====================
//   return (
//     <div id="page-top">
//       <div id="wrapper">
//         {/* SIDEBAR */}
//         <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
//           <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
//             <div className="sidebar-brand-text mx-3">TÁO SHOP <sup>Admin</sup></div>
//           </Link>
//           <hr className="sidebar-divider my-0" />
//           <li className="nav-item active">
//             <Link className="nav-link" to="/admin">
//               <i className="fas fa-fw fa-tachometer-alt"></i>
//               <span>Dashboard</span>
//             </Link>
//           </li>
//           <hr className="sidebar-divider" />
//           <div className="sidebar-heading">Quản lý</div>
//           <li className={`nav-item ${openProducts ? "active" : ""}`}>
//             <a className="nav-link collapsed" href="#" onClick={(e) => { e.preventDefault(); setOpenProducts(!openProducts); }}>
//               <i className="fas fa-fw fa-box-open"></i>
//               <span>Sản phẩm</span>
//             </a>
//             <div className={`collapse ${openProducts ? "show" : ""}`}>
//               <div className="bg-white py-2 collapse-inner rounded">
//                 <h6 className="collapse-header">Danh mục:</h6>
//                 {allCategories.map((cat) => (
//                   <Link key={cat._id} className={`collapse-item ${location.pathname.includes(cat.slug || cat._id) ? "active" : ""}`} to={`/admin/${cat.slug || cat._id}`}>
//                     {cat.category_name}
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           </li>
//           <hr className="sidebar-divider d-none d-md-block" />
//         </ul>

//         {/* CONTENT */}
//         <div id="content-wrapper" className="d-flex flex-column">
//           <div id="content">
//             <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
//               <form className="form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
//                 <div className="input-group">
//                   <input type="text" className="form-control bg-light border-0 small" placeholder="Tìm sản phẩm..." value={search} onChange={(e) => setSearch(e.target.value)} />
//                   <div className="input-group-append">
//                     <button className="btn btn-primary" type="button"><i className="fas fa-search fa-sm"></i></button>
//                   </div>
//                 </div>
//               </form>
//             </nav>

//             <div className="container-fluid">
//               <div className="d-sm-flex align-items-center justify-content-between mb-4">
//                 <h1 className="h3 mb-0 text-gray-800">Quản lý {title}</h1>
//                 <button className="btn btn-primary shadow-sm" onClick={openCreate}>
//                   <i className="fas fa-plus fa-sm"></i> Thêm sản phẩm
//                 </button>
//               </div>

//               <div className="card shadow mb-4">
//                 <div className="card-body">
//                   <div className="table-responsive">
//                     <table className="table table-bordered">
//                       <thead>
//                         <tr>
//                           <th>Ảnh</th>
//                           <th>Tên</th>
//                           <th>Giá thấp nhất</th>
//                           <th>Kho</th>
//                           <th>Hành động</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {filtered.map((p) => {
//                           const minPrice = p._raw.variants?.length
//                             ? Math.min(...p._raw.variants.map((v) => v.price || 0))
//                             : 0;
//                           const totalStock = p._raw.variants?.reduce((s, v) => s + (v.stock || 0), 0) || 0;
//                           return (
//                             <tr key={p.id}>
//                               <td>
//                                 <img src={p.imageDataUrl} alt="" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8 }} />
//                               </td>
//                               <td>{p.name}</td>
//                               <td>{currencyVN(minPrice)}</td>
//                               <td>{totalStock}</td>
//                               <td>
//                                 <button className="btn btn-sm btn-info mr-2" onClick={() => openEdit(p)}>Sửa</button>
//                                 <button className="btn btn-sm btn-danger" onClick={(e) => remove(p.id, e)}>Xóa</button>
//                               </td>
//                             </tr>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* MODAL  */}
//       {showModal && (
//         <div className="custom-modal-backdrop" onClick={closeModal}>
//           <div className="custom-modal modal-xl" style={{ maxWidth: "1500px" }} onClick={(e) => e.stopPropagation()}>
//             <div className="custom-modal-header bg-primary text-white">
//               <h5 className="m-0 font-weight-bold">
//                 {modalMode === "create" ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"}
//               </h5>
//               <button type="button" className="text-white btn-close" onClick={closeModal}>×</button>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div className="custom-modal-body" style={{ maxHeight: "80vh", overflowY: "auto" }}>
//                 {/* TÊN + SLUG */}
//                 <div className="row mb-4">
//                   <div className="col-md-7">
//                     <label className="font-weight-bold">Tên sản phẩm *</label>
//                     <input
//                       className="form-control"
//                       value={form.name}
//                       onChange={(e) => {
//                         const val = e.target.value;
//                         setForm((p) => ({
//                           ...p,
//                           name: val,
//                           slug: generateSlug(val),
//                         }));
//                       }}
//                       required
//                     />
//                   </div>
//                   <div className="col-md-5">
//                     <label className="font-weight-bold">Slug (tự động)</label>
//                     <input className="form-control" value={form.slug} disabled style={{ backgroundColor: "#f8f9fa", color: "#6c757d" }} />
//                     <small className="text-muted">Slug được tạo tự động từ tên sản phẩm</small>
//                   </div>
//                 </div>

//                 {/* Ảnh chính */}
//                 <div className="mb-4">
//                   <label className="font-weight-bold d-block mb-3">Ảnh đại diện (tối đa 10)</label>
//                   <input type="file" multiple accept="image/*" className="form-control" onChange={handleMainImages} />
//                   {form.images.length > 0 && (
//                     <div className="mt-3 d-flex flex-wrap gap-3">
//                       {form.images.map((src, i) => (
//                         <img key={i} src={src} alt="" style={{ width: 120, height: 120, objectFit: "cover", borderRadius: 8 }} />
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 <hr className="my-5" />

//                 {/* Thông số kỹ thuật */}
//                 <h5 className="text-primary mb-4">Thông số kỹ thuật</h5>
//                 <div className="row">
//                   {["screen", "chipset", "battery", "camera", "charging", "os"].map((key) => (
//                     <div className="col-md-6 mb-3" key={key}>
//                       <label>
//                         {{ screen: "Màn hình", chipset: "Chip", battery: "Pin", camera: "Camera", charging: "Sạc", os: "Hệ điều hành" }[key]}
//                       </label>
//                       <input
//                         className="form-control"
//                         value={form.specifications[key] || ""}
//                         onChange={(e) =>
//                           setForm((p) => ({
//                             ...p,
//                             specifications: { ...p.specifications, [key]: e.target.value },
//                           }))
//                         }
//                       />
//                     </div>
//                   ))}
//                 </div>

//                 <hr className="my-5" />

//                 {/* Variants */}
//                 <div className="d-flex justify-content-between align-items-center mb-4">
//                   <h5 className="text-primary mb-0">Các phiên bản</h5>
//                   <button type="button" className="btn btn-success btn-lg" onClick={addVariant}>
//                     + Thêm phiên bản
//                   </button>
//                 </div>

//                 {form.variants.map((v, idx) => (
//                   <div key={idx} className="border rounded-3 p-4 mb-4 bg-light position-relative shadow-sm">
//                     <button type="button" className="btn btn-danger position-absolute" style={{ top: 15, right: 15, zIndex: 10 }} onClick={() => deleteVariant(idx)}>
//                       Xóa phiên bản
//                     </button>

//                     <div className="row align-items-end">
//                       <div className="col-md-3">
//                         <label className="font-weight-bold">Màu sắc *</label>
//                         <div className="d-flex flex-wrap gap-2 mb-2">
//                           {PREDEFINED_COLORS.map((c) => (
//                             <div
//                               key={c.name}
//                               onClick={() => updateVariant(idx, "color", c.name)}
//                               className={`border rounded px-3 py-2 text-center cursor-pointer small ${v.color === c.name ? "bg-primary text-white" : ""}`}
//                               style={{ minWidth: 90 }}
//                             >
//                               <div className="rounded-circle mx-auto mb-1" style={{
//                                 width: 26, height: 26, backgroundColor: c.hex,
//                                 border: c.name.includes("Trắng") ? "1px solid #ccc" : "none",
//                               }} />
//                               {c.name}
//                             </div>
//                           ))}
//                         </div>
//                         <input
//                           type="text"
//                           className="form-control"
//                           placeholder="Nhập màu khác"
//                           value={v.color || ""}
//                           onChange={(e) => updateVariant(idx, "color", e.target.value)}
//                           required
//                         />
//                       </div>

//                       <div className="col-md-2">
//                         <label>Dung lượng *</label>
//                         <select className="form-control" value={v.storage || ""} onChange={(e) => updateVariant(idx, "storage", e.target.value)} required>
//                           <option value="">Chọn</option>
//                           {STORAGE_OPTIONS.map((s) => (
//                             <option key={s} value={s}>{s}</option>
//                           ))}
//                         </select>
//                       </div>

//                       <div className="col-md-2">
//                         <label>Giá gốc *</label>
//                         <input type="number" className="form-control" value={v.price || ""} onChange={(e) => updateVariant(idx, "price", e.target.value)} required min="1" />
//                       </div>

//                       <div className="col-md-2">
//                         <label>Giảm (%)</label>
//                         <input type="number" min="0" max="90" className="form-control" value={v.discountPercent || 0} onChange={(e) => updateVariant(idx, "discountPercent", e.target.value)} />
//                       </div>

//                       <div className="col-md-2">
//                         <label>Kho</label>
//                         <input type="number" min="0" className="form-control" value={v.stock || 0} onChange={(e) => updateVariant(idx, "stock", e.target.value)} />
//                       </div>
//                     </div>

//                     <div className="mt-4">
//                       <label className="font-weight-bold">Ảnh màu {v.color || "này"}</label>
//                       <input type="file" multiple accept="image/*" className="form-control mt-2" onChange={(e) => handleVariantImages(idx, e)} />
//                       {v.images.length > 0 && (
//                         <div className="mt-3 d-flex flex-wrap gap-3">
//                           {v.images.map((src, i) => (
//                             <img key={i} src={src} alt="" className="rounded border shadow" style={{ width: 100, height: 100, objectFit: "cover" }} />
//                           ))}
//                         </div>
//                       )}
//                     </div>

//                     {v.sku && (
//                       <div className="mt-3 badge bg-dark text-white p-2 fs-6">SKU: {v.sku}</div>
//                     )}
//                   </div>
//                 ))}

//                 {/* Flash Sale */}
//                 <hr className="my-5" />
//                 <h5 className="text-danger mb-4">Flash Sale (tùy chọn)</h5>
//                 <div className="row">
//                   <div className="col-md-3">
//                     <div className="form-check">
//                       <input
//                         className="form-check-input"
//                         type="checkbox"
//                         checked={form.flashSale?.isActive || false}
//                         onChange={(e) =>
//                           setForm((p) => ({
//                             ...p,
//                             flashSale: { ...p.flashSale, isActive: e.target.checked },
//                           }))
//                         }
//                       />
//                       <label className="form-check-label">Kích hoạt Flash Sale</label>
//                     </div>
//                   </div>
//                   {form.flashSale?.isActive && (
//                     <>
//                       <div className="col-md-3">
//                         <label>Giảm (%)</label>
//                         <input
//                           type="number"
//                           min="1"
//                           max="90"
//                           className="form-control"
//                           value={form.flashSale.discountPercent || 0}
//                           onChange={(e) =>
//                             setForm((p) => ({
//                               ...p,
//                               flashSale: { ...p.flashSale, discountPercent: Number(e.target.value) },
//                             }))
//                           }
//                         />
//                       </div>
//                       <div className="col-md-4">
//                         <label>Thời gian kết thúc</label>
//                         <input
//                           type="datetime-local"
//                           className="form-control"
//                           value={form.flashSale.endTime || ""}
//                           onChange={(e) =>
//                             setForm((p) => ({
//                               ...p,
//                               flashSale: { ...p.flashSale, endTime: e.target.value },
//                             }))
//                           }
//                         />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               </div>

//               <div className="custom-modal-footer bg-light d-flex justify-content-end gap-3 py-4 px-4">
//                 <button type="button" className="btn btn-secondary px-5" onClick={closeModal} disabled={submitting}>Hủy</button>
//                 <button type="submit" className="btn btn-primary px-5 font-weight-bold" disabled={submitting}>
//                   {submitting ? "Đang lưu..." : modalMode === "create" ? "Tạo sản phẩm" : "Cập nhật"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       <style jsx>{`
//         .custom-modal-backdrop {
//           position: fixed; inset: 0; background: rgba(0,0,0,0.7);
//           display: flex; align-items: center; justify-content: center;
//           z-index: 1050; padding: 20px;
//         }
//         .custom-modal {
//           background: white; border-radius: 16px;
//           box-shadow: 0 25px 70px rgba(0,0,0,0.3);
//           max-height: 95vh; display: flex; flex-direction: column; width: 95%;
//         }
//         .custom-modal-header { padding: 1.5rem 2rem; border-radius: 16px 16px 0 0; }
//         .custom-modal-body { padding: 2rem; overflow-y: auto; }
//         .custom-modal-footer { padding: 1.5rem 2rem; border-top: 1px solid #eee; }
//         .cursor-pointer { cursor: pointer; }
//       `}</style>
//     </div>
//   );
// }

import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

// ==================== usePersistedState ====================
function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : defaultValue;
    } catch (err) {
      console.warn(`[usePersistedState] Không thể đọc "${key}":`, err);
      return defaultValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      console.warn(`[usePersistedState] Không thể lưu "${key}":`, err);
    }
  }, [key, state]);
  return [state, setState];
}

// ==================== Helper ====================
const currencyVN = (n) =>
  (Number(n) || 0).toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });

const generateSlug = (str) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const PREDEFINED_COLORS = [
  { name: "Đen", hex: "#1a1a1a" },
  { name: "Trắng", hex: "#f8f8f8" },
  { name: "Xanh dương", hex: "#007aff" },
  { name: "Vàng", hex: "#fad5a5" },
  { name: "Tím", hex: "#c7a0ff" },
  { name: "Xanh lá", hex: "#34c759" },
  { name: "Đỏ", hex: "#ff3b30" },
  { name: "Bạc", hex: "#e5e5e5" },
  { name: "Hồng", hex: "#ff6bcb" },
  { name: "Titan tự nhiên", hex: "#a89f94" },
  { name: "Titan đen", hex: "#3c3c44" },
  { name: "Titan trắng", hex: "#d9d6d1" },
];

const STORAGE_OPTIONS = ["128GB", "256GB", "512GB", "1TB", "2TB"];

const emptyForm = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  basePrice: 0,
  images: [],
  specifications: { screen: "", chipset: "", battery: "", camera: "", charging: "", os: "" },
  variants: [],
  metaTitle: "",
  metaDescription: "",
  flashSale: { isActive: false, discountPercent: 0, endTime: "" },
};

export default function ProductCategoryAdmin({
  categoryMatches = ["phukien"],
  title = "Sản phẩm",
}) {
  const [openProducts, setOpenProducts] = usePersistedState("tc_openProducts", true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = usePersistedState("tc_search", "");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [products, setProducts] = usePersistedState("tc_products", []);
  const [categoryId, setCategoryId] = usePersistedState("tc_categoryId", null);
  const [allCategories, setAllCategories] = usePersistedState("tc_allCategories", []);
  const [mainImageFiles, setMainImageFiles] = useState([]);
  const [variantImageFiles, setVariantImageFiles] = useState({});
  const location = useLocation();

  // ==================== FETCH DATA ====================
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const catRes = await fetch("http://localhost:5000/api/categories");
        const catJson = await catRes.json();
        const cats = Array.isArray(catJson?.data) ? catJson.data : [];
        setAllCategories(cats);

        const found = cats.find((c) =>
          categoryMatches.some(
            (m) =>
              (c.category_name || "").toLowerCase().includes(m) ||
              (c.slug || "").toLowerCase().includes(m)
          )
        );
        if (found) setCategoryId(found._id);

        const res = await fetch("http://localhost:5000/api/products");
        const json = await res.json();
        const mapped = (json.data || []).map((p) => ({
          id: p._id,
          name: p.name || "Không tên",
          imageDataUrl: p.images?.[0]
            ? `http://localhost:5000${p.images[0]}`
            : "https://via.placeholder.com/80",
          _raw: p,
        }));

        const filtered = categoryId
          ? mapped.filter(
              (p) =>
                String(p._raw.category?._id || p._raw.category) === String(categoryId)
            )
          : mapped;
        setProducts(filtered);
      } catch (err) {
        console.error("Lỗi tải dữ liệu:", err);
        alert("Không thể tải dữ liệu từ server!");
      }
    };
    fetchAll();
  }, [categoryMatches]);

  const filtered = useMemo(
    () =>
      !search.trim()
        ? products
        : products.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          ),
    [products, search]
  );

  // ==================== MODAL CONTROL ====================
  const openCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setForm(emptyForm);
    setMainImageFiles([]);
    setVariantImageFiles({});
    setShowModal(true);
  };

  const openEdit = (item) => {
    const p = item._raw;
    setModalMode("edit");
    setEditingId(item.id);

    const safeSlug = p.slug?.trim() || generateSlug(p.name || "");

    // Ảnh chính cũ (preview)
    const oldMainImages = p.images?.map(img => `http://localhost:5000${img}`) || [];

    // Biến tạm để lưu ảnh variant cũ theo index
    const variantPreviews = {};

    const formattedVariants = (p.variants || []).map((v, idx) => {
      const colorImages = v.images?.map(img => `http://localhost:5000${img}`) || [];
      variantPreviews[idx] = colorImages;
      return {
        color: v.attributes?.color || "",
        storage: v.attributes?.storage || "",
        price: v.price || 0,
        stock: v.stock || 0,
        discountPercent: v.discountPercent || 0,
        images: colorImages,
        sku: v.sku || "",
      };
    });

    setForm({
      name: p.name || "",
      slug: safeSlug,
      shortDescription: p.shortDescription || "",
      description: p.description || "",
      basePrice: p.basePrice || 0,
      images: oldMainImages,
      specifications: {
        screen: p.specifications?.screen || "",
        chipset: p.specifications?.chipset || "",
        battery: p.specifications?.battery || "",
        camera: p.specifications?.camera || "",
        charging: p.specifications?.charging || "",
        os: p.specifications?.os || "",
      },
      variants: formattedVariants,
      metaTitle: p.metaTitle || "",
      metaDescription: p.metaDescription || "",
      flashSale: p.flashSale || { isActive: false, discountPercent: 0, endTime: "" },
    });

    setMainImageFiles([]);        // Không giữ file cũ, chỉ giữ preview
    setVariantImageFiles({});     // Sẽ thêm file mới khi người dùng chọn lại

    setShowModal(true);
  };

  const closeModal = () => !submitting && setShowModal(false);

  // ==================== XỬ LÝ ẢNH ====================
  const handleMainImages = (e) => {
    const files = Array.from(e.target.files);
    setMainImageFiles(files);
    const previews = files.map((f) => URL.createObjectURL(f));
    setForm((p) => ({ ...p, images: [...p.images, ...previews] })); // giữ ảnh cũ + thêm mới
  };

  const handleVariantImages = (idx, e) => {
    const files = Array.from(e.target.files);
    setVariantImageFiles((prev) => ({ ...prev, [idx]: files }));
    const previews = files.map((f) => URL.createObjectURL(f));
    setForm((p) => {
      const v = [...p.variants];
      v[idx].images = [...v[idx].images, ...previews];
      return { ...p, variants: v };
    });
  };

  const addVariant = () =>
    setForm((p) => ({
      ...p,
      variants: [
        ...p.variants,
        {
          color: "",
          storage: "",
          price: "",
          stock: 0,
          discountPercent: 0,
          images: [],
          sku: "",
        },
      ],
    }));

  const updateVariant = (idx, field, value) => {
    setForm((p) => {
      const variants = [...p.variants];
      if (field === "price") {
        variants[idx].price = value === "" ? "" : Number(value) || 0;
      } else {
        variants[idx][field] = value;
      }
      if (variants[idx].color && variants[idx].storage && p.slug) {
        const colorSlug = variants[idx].color.toLowerCase().replace(/\s+/g, "-");
        const storageSlug = variants[idx].storage.toLowerCase().replace(/\s+/g, "-");
        variants[idx].sku = `${p.slug}-${colorSlug}-${storageSlug}`.toUpperCase();
      }
      return { ...p, variants };
    });
  };

  const deleteVariant = (idx) =>
    setForm((p) => ({
      ...p,
      variants: p.variants.filter((_, i) => i !== idx),
    }));

  // ==================== SUBMIT ====================
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Vui lòng nhập tên sản phẩm");
    if (form.variants.length === 0) return alert("Phải có ít nhất 1 phiên bản");

    for (const v of form.variants) {
      if (!v.color?.trim()) return alert("Vui lòng nhập màu sắc cho tất cả phiên bản");
      if (!v.storage) return alert("Vui lòng chọn dung lượng cho tất cả phiên bản");
      if (!v.price || Number(v.price) <= 0) return alert("Giá phải lớn hơn 0");
    }

    setSubmitting(true);
    const formData = new FormData();

    formData.append("name", form.name.trim());
    formData.append("slug", form.slug.trim());
    formData.append("basePrice", form.basePrice || 0);
    formData.append("category", categoryId);
    formData.append("shortDescription", form.shortDescription || "");
    formData.append("description", form.description || "");
    formData.append("metaTitle", form.metaTitle || form.name);
    formData.append("metaDescription", form.metaDescription || form.shortDescription);
    formData.append("specifications", JSON.stringify(form.specifications));

    if (form.flashSale?.isActive) {
      formData.append("flashSale[isActive]", "true");
      formData.append("flashSale[discountPercent]", form.flashSale.discountPercent || 0);
      formData.append("flashSale[endTime]", form.flashSale.endTime || "");
    }

    mainImageFiles.forEach((file) => formData.append("images", file));

    formData.append("variants", JSON.stringify(
      form.variants.map(v => ({
        attributes: {
          color: v.color.trim(),
          storage: v.storage.trim(),
        },
        price: Number(v.price),
        stock: Number(v.stock || 0),
        discountPercent: Number(v.discountPercent || 0),
      }))
    ));

    Object.keys(variantImageFiles).forEach((idx) => {
      const files = variantImageFiles[idx] || [];
      files.forEach((file) => formData.append(`variantImages[${idx}]`, file));
    });

    try {
      const method = modalMode === "create" ? "POST" : "PUT";
      const url = modalMode === "create"
        ? "http://localhost:5000/api/products"
        : `http://localhost:5000/api/products/${editingId}`;

      const res = await fetch(url, { method, body: formData });
      const json = await res.json();

      if (!res.ok) throw new Error(json.message || "Lỗi server");

      alert(modalMode === "create" ? "Tạo sản phẩm thành công!" : "Cập nhật thành công!");
      setShowModal(false);
      window.location.reload();
    } catch (err) {
      console.error("Lỗi submit:", err);
      alert("Lỗi: " + (err.message || "Không thể kết nối server"));
    } finally {
      setSubmitting(false);
    }
  };

  // ==================== XÓA SẢN PHẨM ====================
  const remove = async (id, e) => {
    if (!window.confirm("Xóa sản phẩm này? Không thể hoàn tác!")) return;
    const btn = e.currentTarget;
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xóa...';
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Xóa thất bại");
      setProducts((p) => p.filter((x) => x.id !== id));
      alert("Xóa thành công!");
    } catch (err) {
      alert("Xóa thất bại: " + err.message);
    } finally {
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  };

  // ==================== RENDER ====================
  return (
    <div id="page-top">
      <div id="wrapper">
        {/* SIDEBAR */}
        <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
          <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
            <div className="sidebar-brand-text mx-3">TÁO SHOP <sup>Admin</sup></div>
          </Link>
          <hr className="sidebar-divider my-0" />
          <li className="nav-item active">
            <Link className="nav-link" to="/admin">
              <i className="fas fa-fw fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
          </li>
          <hr className="sidebar-divider" />
          <div className="sidebar-heading">Quản lý</div>
          <li className={`nav-item ${openProducts ? "active" : ""}`}>
            <a className="nav-link collapsed" href="#" onClick={(e) => { e.preventDefault(); setOpenProducts(!openProducts); }}>
              <i className="fas fa-fw fa-box-open"></i>
              <span>Sản phẩm</span>
            </a>
            <div className={`collapse ${openProducts ? "show" : ""}`}>
              <div className="bg-white py-2 collapse-inner rounded">
                <h6 className="collapse-header">Danh mục:</h6>
                {allCategories.map((cat) => (
                  <Link key={cat._id} className={`collapse-item ${location.pathname.includes(cat.slug || cat._id) ? "active" : ""}`} to={`/admin/${cat.slug || cat._id}`}>
                    {cat.category_name}
                  </Link>
                ))}
              </div>
            </div>
          </li>
          <hr className="sidebar-divider d-none d-md-block" />
        </ul>

        {/* CONTENT */}
        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <form className="form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                <div className="input-group">
                  <input type="text" className="form-control bg-light border-0 small" placeholder="Tìm sản phẩm..." value={search} onChange={(e) => setSearch(e.target.value)} />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button"><i className="fas fa-search fa-sm"></i></button>
                  </div>
                </div>
              </form>
            </nav>

            <div className="container-fluid">
              <div className="d-sm-flex align-items-center justify-content-between mb-4">
                <h1 className="h3 mb-0 text-gray-800">Quản lý {title}</h1>
                <button className="btn btn-primary shadow-sm" onClick={openCreate}>
                  <i className="fas fa-plus fa-sm"></i> Thêm sản phẩm
                </button>
              </div>

              <div className="card shadow mb-4">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>Ảnh</th>
                          <th>Tên</th>
                          <th>Giá thấp nhất</th>
                          <th>Kho</th>
                          <th>Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((p) => {
                          const minPrice = p._raw.variants?.length
                            ? Math.min(...p._raw.variants.map((v) => v.price || 0))
                            : 0;
                          const totalStock = p._raw.variants?.reduce((s, v) => s + (v.stock || 0), 0) || 0;
                          return (
                            <tr key={p.id}>
                              <td>
                                <img src={p.imageDataUrl} alt="" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8 }} />
                              </td>
                              <td>{p.name}</td>
                              <td>{currencyVN(minPrice)}</td>
                              <td>{totalStock}</td>
                              <td>
                                <button className="btn btn-sm btn-info mr-2" onClick={() => openEdit(p)}>Sửa</button>
                                <button className="btn btn-sm btn-danger" onClick={(e) => remove(p.id, e)}>Xóa</button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="custom-modal-backdrop" onClick={closeModal}>
          <div className="custom-modal modal-xl" style={{ maxWidth: "1500px" }} onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header bg-primary text-white">
              <h5 className="m-0 font-weight-bold">
                {modalMode === "create" ? "Thêm sản phẩm mới" : "Chỉnh sửa sản phẩm"}
              </h5>
              <button type="button" className="text-white btn-close" onClick={closeModal}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="custom-modal-body" style={{ maxHeight: "80vh", overflowY: "auto" }}>
                {/* TÊN + SLUG */}
                <div className="row mb-4">
                  <div className="col-md-7">
                    <label className="font-weight-bold">Tên sản phẩm *</label>
                    <input
                      className="form-control"
                      value={form.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm((p) => ({
                          ...p,
                          name: val,
                          slug: generateSlug(val),
                        }));
                      }}
                      required
                    />
                  </div>
                  <div className="col-md-5">
                    <label className="font-weight-bold">Slug (tự động)</label>
                    <input className="form-control" value={form.slug} disabled style={{ backgroundColor: "#f8f9fa", color: "#6c757d" }} />
                    <small className="text-muted">Slug được tạo tự động từ tên sản phẩm</small>
                  </div>
                </div>

                {/* ẢNH CHÍNH */}
                <div className="mb-4">
                  <label className="font-weight-bold d-block mb-3">Ảnh đại diện</label>
                  <input type="file" multiple accept="image/*" className="form-control" onChange={handleMainImages} />
                  {form.images.length > 0 && (
                    <div className="mt-3 d-flex flex-wrap gap-3">
                      {form.images.map((src, i) => (
                        <img key={i} src={src} alt="" style={{ width: 120, height: 120, objectFit: "cover", borderRadius: 8 }} />
                      ))}
                    </div>
                  )}
                </div>

                <hr className="my-5" />

                {/* THÔNG SỐ KỸ THUẬT */}
                <h5 className="text-primary mb-4">Thông số kỹ thuật</h5>
                <div className="row">
                  {["screen", "chipset", "battery", "camera", "battery", "os"].map((key) => (
                    <div className="col-md-6 mb-3" key={key}>
                      <label>
                        {{ screen: "Màn hình", chipset: "Chip", battery: "Pin", camera: "Camera", charging: "Sạc", os: "Hệ điều hành" }[key]}
                      </label>
                      <input
                        className="form-control"
                        value={form.specifications[key] || ""}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            specifications: { ...p.specifications, [key]: e.target.value },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>

                <hr className="my-5" />

                {/* VARIANT */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="text-primary mb-0">Các phiên bản</h5>
                  <button type="button" className="btn btn-success btn-lg" onClick={addVariant}>
                    + Thêm phiên bản
                  </button>
                </div>

                {form.variants.map((v, idx) => (
                  <div key={idx} className="border rounded-3 p-4 mb-4 bg-light position-relative shadow-sm">
                    <button type="button" className="btn btn-danger position-absolute" style={{ top: 15, right: 15, zIndex: 10 }} onClick={() => deleteVariant(idx)}>
                      Xóa phiên bản
                    </button>

                    <div className="row align-items-end">
                      <div className="col-md-3">
                        <label className="font-weight-bold">Màu sắc *</label>
                        <div className="d-flex flex-wrap gap-2 mb-2">
                          {PREDEFINED_COLORS.map((c) => (
                            <div
                              key={c.name}
                              onClick={() => updateVariant(idx, "color", c.name)}
                              className={`border rounded px-3 py-2 text-center cursor-pointer small ${v.color === c.name ? "bg-primary text-white" : ""}`}
                              style={{ minWidth: 90 }}
                            >
                              <div className="rounded-circle mx-auto mb-1" style={{
                                width: 26, height: 26, backgroundColor: c.hex,
                                border: c.name.includes("Trắng") ? "1px solid #ccc" : "none",
                              }} />
                              {c.name}
                            </div>
                          ))}
                        </div>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Nhập màu khác"
                          value={v.color || ""}
                          onChange={(e) => updateVariant(idx, "color", e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-2">
                        <label>Dung lượng *</label>
                        <select className="form-control" value={v.storage || ""} onChange={(e) => updateVariant(idx, "storage", e.target.value)} required>
                          <option value="">Chọn</option>
                          {STORAGE_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>

                      <div className="col-md-2">
                        <label>Giá gốc *</label>
                        <input type="number" className="form-control" value={v.price || ""} onChange={(e) => updateVariant(idx, "price", e.target.value)} required min="1" />
                      </div>

                      <div className="col-md-2">
                        <label>Giảm (%)</label>
                        <input type="number" min="0" max="90" className="form-control" value={v.discountPercent || 0} onChange={(e) => updateVariant(idx, "discountPercent", e.target.value)} />
                      </div>

                      <div className="col-md-2">
                        <label>Kho</label>
                        <input type="number" min="0" className="form-control" value={v.stock || 0} onChange={(e) => updateVariant(idx, "stock", e.target.value)} />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="font-weight-bold">Ảnh màu {v.color || "này"}</label>
                      <input type="file" multiple accept="image/*" className="form-control mt-2" onChange={(e) => handleVariantImages(idx, e)} />
                      {v.images.length > 0 && (
                        <div className="mt-3 d-flex flex-wrap gap-3">
                          {v.images.map((src, i) => (
                            <img key={i} src={src} alt="" className="rounded border shadow" style={{ width: 100, height: 100, objectFit: "cover" }} />
                          ))}
                        </div>
                      )}
                    </div>

                    {v.sku && (
                      <div className="mt-3 badge bg-dark text-white p-2 fs-6">SKU: {v.sku}</div>
                    )}
                  </div>
                ))}

                {/* FLASH SALE */}
                <hr className="my-5" />
                <h5 className="text-danger mb-4">Flash Sale (tùy chọn)</h5>
                <div className="row">
                  <div className="col-md-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={form.flashSale?.isActive || false}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            flashSale: { ...p.flashSale, isActive: e.target.checked },
                          }))
                        }
                      />
                      <label className="form-check-label">Kích hoạt Flash Sale</label>
                    </div>
                  </div>
                  {form.flashSale?.isActive && (
                    <>
                      <div className="col-md-3">
                        <label>Giảm (%)</label>
                        <input
                          type="number"
                          min="1"
                          max="90"
                          className="form-control"
                          value={form.flashSale.discountPercent || 0}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              flashSale: { ...p.flashSale, discountPercent: Number(e.target.value) },
                            }))
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label>Thời gian kết thúc</label>
                        <input
                          type="datetime-local"
                          className="form-control"
                          value={form.flashSale.endTime || ""}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              flashSale: { ...p.flashSale, endTime: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="custom-modal-footer bg-light d-flex justify-content-end gap-3 py-4 px-4">
                <button type="button" className="btn btn-secondary px-5" onClick={closeModal} disabled={submitting}>Hủy</button>
                <button type="submit" className="btn btn-primary px-5 font-weight-bold" disabled={submitting}>
                  {submitting ? "Đang lưu..." : modalMode === "create" ? "Tạo sản phẩm" : "Cập nhật"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-modal-backdrop {
          position: fixed; inset: 0; background: rgba(0,0,0,0.7);
          display: flex; align-items: center; justify-content: center;
          z-index: 1050; padding: 20px;
        }
        .custom-modal {
          background: white; border-radius: 16px;
          box-shadow: 0 25px 70px rgba(0,0,0,0.3);
          max-height: 95vh; display: flex; flex-direction: column; width: 95%;
        }
        .custom-modal-header { padding: 1.5rem 2rem; border-radius: 16px 16px 0 0; }
        .custom-modal-body { padding: 2rem; overflow-y: auto; }
        .custom-modal-footer { padding: 1.5rem 2rem; border-top: 1px solid #eee; }
        .cursor-pointer { cursor: pointer; }
      `}</style>
    </div>
  );
}