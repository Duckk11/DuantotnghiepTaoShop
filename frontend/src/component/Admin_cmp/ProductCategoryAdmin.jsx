import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);

  return [state, setState];
}

const currencyVN = (n) =>
  (Number(n) || 0).toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });

const parsePrice = (price) => {
  if (typeof price === "number") return price;
  if (!price) return 0;
  const digits = String(price).replace(/\D/g, "");
  return Number(digits) || 0;
};

const resizeImage = (file, maxWidth = 400, maxHeight = 400, quality = 0.6) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;

        if (width > height && width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        } else if (height >= width && height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        if (width < 200) width = 200;
        if (height < 200) height = 200;

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            const reader2 = new FileReader();
            reader2.onload = () => resolve(reader2.result);
            reader2.onerror = reject;
            reader2.readAsDataURL(blob);
          },
          "image/jpeg",
          quality
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const fileToDataUrl = async (file) => resizeImage(file, 400, 400, 0.6);

const dataUrlToBlob = (dataurl) => {
  const arr = dataurl.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) u8arr[n] = bstr.charCodeAt(n);
  return new Blob([u8arr], { type: mime });
};

const emptyForm = {
  name: "",
  desc: "",
  priceOriginal: "",
  priceSale: "",
  status: "Còn hàng",
  qty: "",
  color: "",
  chip: "",
  screen: "",
  camera: "",
  battery: "",
  os: "",
  ram: "",
  warranty: "",
  imageFile: null,
  imagePreview: "",
};

export default function ProductCategoryAdmin({
  categoryMatches = ["phukien"],
  title = "Sản phẩm",
}) {
  const [openProducts, setOpenProducts] = usePersistedState(
    "tc_openProducts",
    true
  );
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = usePersistedState("tc_search", "");
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [priceFocus, setPriceFocus] = useState({
    priceOriginal: false,
    priceSale: false,
  });

  const [products, setProducts] = usePersistedState("tc_products", []);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const [categoryId, setCategoryId] = usePersistedState(
    "tc_categoryId",
    null
  );
  const [allCategories, setAllCategories] = usePersistedState(
    "tc_allCategories",
    []
  );

  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  const getCategoryRoute = (category) => {
    const slug = (category.slug || "").toLowerCase();
    const name = (category.category_name || "").toLowerCase();

    if (slug.includes("iphone") || name.includes("iphone"))
      return "/admin/iphone";
    if (slug.includes("macbook") || name.includes("macbook"))
      return "/admin/macbook";
    if (
      slug.includes("phukien") ||
      slug.includes("phu-kien") ||
      name.includes("phụ kiện") ||
      name.includes("phukien")
    )
      return "/admin/phukien";
    if (slug.includes("ipad") || name.includes("ipad")) return "/admin/ipad";
    if (
      slug.includes("applewatch") ||
      slug.includes("apple-watch") ||
      name.includes("apple watch")
    )
      return "/admin/applewatch";
    if (
      slug.includes("airpods") ||
      slug.includes("air-pods") ||
      name.includes("airpods")
    )
      return "/admin/airpods";
    if (
      slug.includes("manhinh") ||
      slug.includes("man-hinh") ||
      name.includes("màn hình") ||
      name.includes("manhinh")
    )
      return "/admin/manhinh";

    return `/admin/${slug}`;
  };

  const isObjectId = (s) =>
    typeof s === "string" && /^[0-9a-fA-F]{24}$/.test(s);
  const buildImageArray = (img) => {
    const base = img || "https://via.placeholder.com/180";
    return [base, base, base, base, base];
  };

  const apiCreate = async (payload) => {
    const options = {};
    if (payload instanceof FormData) {
      options.method = "POST";
      options.body = payload;
    } else {
      options.method = "POST";
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(payload);
    }
    const res = await fetch("http://localhost:5000/api/products", options);
    const ct = res.headers.get("content-type");
    if (!ct || !ct.includes("application/json")) {
      await res.text();
      throw new Error(
        `Backend trả về HTML thay vì JSON. Status: ${res.status}`
      );
    }
    const json = await res.json();
    if (!res.ok || !json.success)
      throw new Error(json?.message || `HTTP ${res.status}`);
    return json.data;
  };

  const apiEdit = async (id, payload) => {
    const options = {};
    if (payload instanceof FormData) {
      options.method = "PUT";
      options.body = payload;
    } else {
      options.method = "PUT";
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(payload);
    }
    const res = await fetch(
      `http://localhost:5000/api/products/${id}`,
      options
    );
    const ct = res.headers.get("content-type");
    if (!ct || !ct.includes("application/json")) {
      await res.text();
      throw new Error(
        `Backend trả về HTML thay vì JSON. Status: ${res.status}`
      );
    }
    const json = await res.json();
    if (!res.ok || !json.success)
      throw new Error(json?.message || `HTTP ${res.status}`);
    return json.data;
  };

  const apiDelete = async (id) => {
    const res = await fetch(
      `http://localhost:5000/api/products/${id}`,
      { method: "DELETE" }
    );
    const ct = res.headers.get("content-type");
    if (!ct || !ct.includes("application/json")) {
      await res.text();
      throw new Error(
        `Backend trả về HTML thay vì JSON. Status: ${res.status}`
      );
    }
    const json = await res.json();
    if (!res.ok || !json.success)
      throw new Error(json?.message || `HTTP ${res.status}`);
    return json.data;
  };

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setFetchError(null);
      try {
        const catRes = await fetch("http://localhost:5000/api/categories");
        if (!catRes.ok)
          throw new Error(`HTTP ${catRes.status} (categories)`);
        const catJson = await catRes.json();
        const cats = Array.isArray(catJson?.data)
          ? catJson.data
          : catJson || [];
        setAllCategories(cats);

        const lowerMatches = categoryMatches.map((m) =>
          (m || "").toLowerCase()
        );
        const found = cats.find((c) => {
          const name = (c.category_name || "").toLowerCase();
          const slug = (c.slug || "").toLowerCase();
          return lowerMatches.some(
            (m) => name.includes(m) || slug.includes(m)
          );
        });
        const currCatId = found ? found._id || found.id || null : null;
        if (currCatId) setCategoryId(currCatId);

        const res = await fetch("http://localhost:5000/api/products");
        if (!res.ok)
          throw new Error(`HTTP ${res.status} (products)`);
        const json = await res.json();
        if (!json || !json.success)
          throw new Error(
            json?.message || "Lỗi khi lấy dữ liệu sản phẩm"
          );

        const mapped = (json.data || []).map((p) => ({
          id: p._id || p.sku || Date.now(),
          name: p.name || "(No name)",
          desc: p.description || "",
          priceOriginal: parsePrice(p.price),
          priceSale: p.flashSalePrice
            ? Number(p.flashSalePrice)
            : parsePrice(p.price),
          status: (p.stock || 0) > 0 ? "Còn hàng" : "Hết hàng",
          qty: p.stock || 0,
          imageDataUrl:
            Array.isArray(p.imageUrl) && p.imageUrl.length > 0
              ? p.imageUrl[0]
              : "https://via.placeholder.com/80x80.png?text=IMG",
          color: p.color || "",
          specs: p.specs || {},
          _raw: p,
        }));

        const filteredByCategory = currCatId
          ? mapped.filter((m) => {
              const cat = m._raw?.category;
              if (!cat) return false;
              if (typeof cat === "string") return cat === currCatId;
              if (cat._id) return String(cat._id) === String(currCatId);
              return false;
            })
          : mapped;

        setProducts(filteredByCategory);
      } catch (err) {
        console.error(err);
        setFetchError(String(err.message || err));
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryMatches]);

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

  const openCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (item) => {
    const specs = item._raw?.specs || {};
    setModalMode("edit");
    setEditingId(item.id);
    setForm({
      ...emptyForm,
      name: item.name,
      desc: item.desc,
      priceOriginal: item.priceOriginal,
      priceSale: item.priceSale,
      status: item.status,
      qty: item.qty,
      color: item.color || specs.color || "",
      chip: specs.chip || "",
      screen: specs.screen || "",
      camera: specs.camera || "",
      battery: specs.battery || "",
      os: specs.os || "",
      ram: specs.ram || "",
      warranty: specs.warranty || "",
      imagePreview: item.imageDataUrl || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (!submitting) setShowModal(false);
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onPickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Ảnh gốc quá lớn (>5MB). Vui lòng chọn ảnh nhỏ hơn.");
      e.target.value = "";
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      setForm((s) => ({ ...s, imageFile: file, imagePreview: dataUrl }));
    } catch (err) {
      console.error("Resize error", err);
      const url = URL.createObjectURL(file);
      setForm((s) => ({ ...s, imageFile: file, imagePreview: url }));
    }
  };

  const formatCurrencyForInput = (val) => {
    if (val === null || val === undefined || val === "") return "";
    const digits = String(val).replace(/\D/g, "");
    const n = Number(digits) || 0;
    return n.toLocaleString("vi-VN");
  };

  const handlePriceChange = (field, rawValue) => {
    const digits = String(rawValue).replace(/\D/g, "");
    setForm((s) => ({ ...s, [field]: digits }));
  };

  const buildSpecs = () => ({
    chip: form.chip,
    screen: form.screen,
    camera: form.camera,
    battery: form.battery,
    color: form.color,
    os: form.os,
    ram: form.ram,
    warranty: form.warranty,
  });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Nhập tên sản phẩm");
    if (!form.priceOriginal || !form.priceSale)
      return alert("Nhập giá gốc & giá bán");
    if (!form.qty) return alert("Nhập số lượng");

    setSubmitting(true);
    try {
      const specs = buildSpecs();

      if (modalMode === "create") {
        let created;
        if (form.imageFile) {
          const resizedDataUrl =
            form.imagePreview || (await fileToDataUrl(form.imageFile));
          const blob = dataUrlToBlob(resizedDataUrl);
          const approxSize = blob.size + 2000;
          if (approxSize > 1 * 1024 * 1024) {
            alert(
              `Payload quá lớn (${(approxSize / 1024).toFixed(
                2
              )}KB). Vui lòng chọn ảnh nhỏ hơn.`
            );
            setSubmitting(false);
            return;
          }

          const fd = new FormData();
          fd.append("name", form.name.trim());
          fd.append(
            "sku",
            `${title.slice(0, 2).toUpperCase()}-${Date.now()}`
          );
          fd.append("price", String(Number(form.priceOriginal)));
          if (categoryId) fd.append("category", String(categoryId));
          fd.append("stock", String(Number(form.qty)));
          fd.append("description", form.desc.trim());
          fd.append("color", form.color.trim());
          fd.append("specs", JSON.stringify(specs));
          fd.append("images", blob, "image.jpg");

          created = await apiCreate(fd);
        } else {
          const payload = {
            name: form.name.trim(),
            sku: `${title.slice(0, 2).toUpperCase()}-${Date.now()}`,
            price: Number(form.priceOriginal),
            category: categoryId,
            stock: Number(form.qty),
            imageUrl: buildImageArray("https://via.placeholder.com/180"),
            description: form.desc.trim(),
            color: form.color.trim(),
            specs,
          };

          const payloadSize = JSON.stringify(payload).length;
          if (payloadSize > 1 * 1024 * 1024) {
            alert(
              `Payload quá lớn (${(payloadSize / 1024).toFixed(
                2
              )}KB). Vui lòng giảm dữ liệu.`
            );
            setSubmitting(false);
            return;
          }

          if (!payload.category) {
            if (
              !window.confirm(
                `Không tìm thấy category ${title} trên backend. Tiếp tục tạo?`
              )
            ) {
              setSubmitting(false);
              return;
            }
          }

          created = await apiCreate(payload);
        }

        const newItem = {
          id: created._id || created.sku || Date.now(),
          name: created.name,
          desc: created.description || "",
          priceOriginal:
            parsePrice(created.price) || Number(form.priceOriginal),
          priceSale: created.flashSalePrice
            ? Number(created.flashSalePrice)
            : parsePrice(created.price) || Number(form.priceSale),
          status: (created.stock || 0) > 0 ? "Còn hàng" : "Hết hàng",
          qty: created.stock || 0,
          imageDataUrl:
            Array.isArray(created.imageUrl) && created.imageUrl.length > 0
              ? created.imageUrl[0]
              : form.imagePreview ||
                "https://via.placeholder.com/80x80.png?text=IMG",
          color: created.color || form.color,
          specs: created.specs || specs,
          _raw: created,
        };
        setProducts((arr) => [newItem, ...arr]);
        alert("Tạo sản phẩm thành công");
      } else {
        const target = products.find((it) => it.id === editingId);
        const backendId =
          target?._raw?._id || (isObjectId(editingId) ? editingId : null);

        if (!backendId) {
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
                    imageDataUrl: form.imagePreview || it.imageDataUrl,
                    color: form.color,
                    specs,
                  }
                : it
            )
          );
          alert("Cập nhật (local) thành công");
        } else {
          let updated;
          if (form.imageFile) {
            const resizedDataUrl =
              form.imagePreview || (await fileToDataUrl(form.imageFile));
            const blob = dataUrlToBlob(resizedDataUrl);
            const approxSize = blob.size + 2000;
            if (approxSize > 1 * 1024 * 1024) {
              alert(
                `Payload quá lớn (${(approxSize / 1024).toFixed(
                  2
                )}KB). Vui lòng chọn ảnh nhỏ hơn.`
              );
              setSubmitting(false);
              return;
            }

            const fd = new FormData();
            fd.append("name", form.name.trim());
            fd.append("price", String(Number(form.priceOriginal)));
            fd.append("stock", String(Number(form.qty)));
            fd.append("description", form.desc.trim());
            if (categoryId) fd.append("category", String(categoryId));
            fd.append("color", form.color.trim());
            fd.append("specs", JSON.stringify(specs));
            fd.append("images", blob, "image.jpg");

            updated = await apiEdit(backendId, fd);
          } else {
            const payload = {
              name: form.name.trim(),
              price: Number(form.priceOriginal),
              stock: Number(form.qty),
              imageUrl: buildImageArray(
                form.imagePreview || target.imageDataUrl
              ),
              description: form.desc.trim(),
              color: form.color.trim(),
              specs,
            };
            updated = await apiEdit(backendId, payload);
          }

          setProducts((arr) =>
            arr.map((it) =>
              it.id === editingId
                ? {
                    id: updated._id || it.id,
                    name: updated.name,
                    desc: updated.description || "",
                    priceOriginal:
                      parsePrice(updated.price) ||
                      Number(form.priceOriginal),
                    priceSale: updated.flashSalePrice
                      ? Number(updated.flashSalePrice)
                      : parsePrice(updated.price) ||
                        Number(form.priceSale),
                    status: (updated.stock || 0) > 0 ? "Còn hàng" : "Hết hàng",
                    qty: updated.stock || 0,
                    imageDataUrl:
                      Array.isArray(updated.imageUrl) &&
                      updated.imageUrl.length > 0
                        ? updated.imageUrl[0]
                        : it.imageDataUrl,
                    color: updated.color || form.color,
                    specs: updated.specs || specs,
                    _raw: updated,
                  }
                : it
            )
          );
          alert("Cập nhật sản phẩm thành công");
        }
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Lỗi khi lưu sản phẩm: " + (err.message || err));
    } finally {
      setSubmitting(false);
      setShowModal(false);
    }
  };

  const remove = (id) => {
    if (!window.confirm("Xóa sản phẩm này?")) return;
    (async () => {
      try {
        if (isObjectId(id)) await apiDelete(id);
        setProducts((arr) => arr.filter((x) => x.id !== id));
        alert("Xóa sản phẩm thành công");
      } catch (err) {
        console.error("Delete error:", err);
        alert("Lỗi khi xóa sản phẩm: " + (err.message || err));
      }
    })();
  };

  return (
    <div id="page-top">
      <div id="wrapper">
        {/* SIDEBAR */}
        <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
          <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
            <div className="sidebar-brand-icon rotate-n-15"><i className="fas fa-laugh-wink"></i></div>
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
            <Link className="nav-link" to="/admin/user">
              <i className="fas fa-user"></i>
              <span> Cá Nhân</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/admin/user">
              <i className="fas fa-cog"></i>
              <span> Cài Đặt Cá Nhân</span>
            </Link>
          </li>

          <hr className="sidebar-divider" />
          <div className="sidebar-heading">QUẢN LÝ</div>

          <li className={`nav-item ${openProducts ? "active" : ""}`}>
            <a
              className={`nav-link ${openProducts ? "" : "collapsed"}`}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setOpenProducts((v) => !v);
              }}
              data-toggle="collapse"
              data-target="#collapseProducts"
              aria-expanded={openProducts ? "true" : "false"}
              aria-controls="collapseProducts"
            >
              <i className="fas fa-box-open"></i>
              <span> Sản phẩm</span>
            </a>
            <div
              id="collapseProducts"
              className={`collapse ${openProducts ? "show" : ""}`}
              data-parent="#accordionSidebar"
            >
              <div className="bg-white py-2 collapse-inner rounded">
                <h6 className="collapse-header">Danh mục:</h6>
                {allCategories.length > 0 ? (
                  allCategories.map((cat) => {
                    const route = getCategoryRoute(cat);
                    return (
                      <Link
                        key={cat._id || cat.id || cat.slug}
                        className={`collapse-item ${isActive(route) ? "active" : ""}`}
                        to={route}
                      >
                        {cat.category_name || cat.slug || "Unnamed"}
                      </Link>
                    );
                  })
                ) : (
                  <div className="collapse-item text-muted small">Đang tải danh mục...</div>
                )}
              </div>
            </div>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/admin/user">
              <i className="fas fa-users"></i>
              <span> Nhân Viên</span>
            </Link>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#"><i className="fas fa-newspaper"></i><span> Tin Tức</span></a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#"><i className="fas fa-user"></i><span> Khách Hàng</span></a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#"><i className="fas fa-shopping-cart"></i><span> Đơn Hàng</span></a>
          </li>

          <hr className="sidebar-divider d-none d-md-block" />
        </ul>

        {/* CONTENT */}
        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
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
                  <button
                    className="nav-link dropdown-toggle btn btn-link"
                    onClick={() => setShowUserMenu((s) => !s)}
                    id="userDropdown"
                    style={{ textDecoration: "none" }}
                  >
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">
                      Cao Đức Quý
                    </span>
                    <img
                      className="img-profile rounded-circle"
                      src="img/undraw_profile.svg"
                      alt="profile"
                    />
                  </button>
                  {showUserMenu && (
                    <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in show">
                      <a className="dropdown-item" href="#">
                        <i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i> Cá Nhân
                      </a>
                      <a className="dropdown-item" href="#">
                        <i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i> Cài Đặt Cá Nhân
                      </a>
                      <div className="dropdown-divider"></div>
                      <a className="dropdown-item text-danger" href="#">
                        <i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i> Đăng Xuất
                      </a>
                    </div>
                  )}
                </li>
              </ul>
            </nav>

            <div className="container-fluid">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <h4 className="mb-1 font-weight-bold">{title}</h4>
                  <div className="text-muted small">
                    Quản lý sản phẩm thuộc danh mục {title}.
                  </div>
                </div>
                <button className="btn btn-warning font-weight-bold" onClick={openCreate}>
                  Thêm Sản Phẩm
                </button>
              </div>

              <div className="card shadow-sm mb-4" style={{ borderRadius: 16 }}>
                <div className="card-header py-3 d-flex align-items-center justify-content-between">
                  <h6 className="m-0 font-weight-bold text-primary">Tất cả: {title}</h6>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead className="bg-light">
                        <tr className="text-nowrap">
                          <th>Ảnh</th>
                          <th style={{ minWidth: 240 }}>Tên</th>
                          <th style={{ minWidth: 220 }}>Mô tả</th>
                          <th>Giá Gốc</th>
                          <th>Giá Bán</th>
                          <th className="text-center" style={{ width: 140 }}>
                            Trạng Thái
                          </th>
                          <th>Số Lượng</th>
                          <th className="text-right pr-3">Hành Động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {loading ? (
                          <tr>
                            <td colSpan={8} className="text-center text-muted py-4">
                              Đang tải dữ liệu sản phẩm...
                            </td>
                          </tr>
                        ) : filtered.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="text-center text-muted py-4">
                              {fetchError ? (
                                <>
                                  Lỗi tải dữ liệu: <b>{fetchError}</b>
                                </>
                              ) : (
                                <>
                                  Chưa có dữ liệu — bấm <b>Thêm Sản Phẩm</b> để
                                  nhập thông tin.
                                </>
                              )}
                            </td>
                          </tr>
                        ) : (
                          filtered.map((p) => (
                            <tr key={p.id} className="align-middle">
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
                              <td className="text-muted">
                                {currencyVN(p.priceOriginal)}
                              </td>
                              <td className="text-success font-weight-bold">
                                {currencyVN(p.priceSale)}
                              </td>
                              <td className="text-center">
                                <span
                                  className={`status-badge ${
                                    p.status === "Còn hàng"
                                      ? "status-available"
                                      : p.status === "Ngừng kinh doanh"
                                      ? "status-stop"
                                      : "status-out"
                                  }`}
                                >
                                  {p.status}
                                </span>
                              </td>
                              <td>{p.qty}</td>
                              <td className="text-right pr-3">
  <div className="action-buttons">
    <button
      type="button"
      className="btn btn-sm btn-outline-primary btn-action"
      onClick={() => openEdit(p)}
    >
      Sửa
    </button>
    <button
      type="button"
      className="btn btn-sm btn-outline-danger btn-action"
      onClick={() => remove(p.id)}
    >
      Xóa
    </button>
  </div>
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

      {/* MODAL */}
      {showModal && (
        <div className="custom-modal-backdrop" onClick={closeModal}>
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header d-flex align-items-center justify-content-between">
              <h5 className="m-0 font-weight-bold">
                {modalMode === "create"
                  ? `Thêm ${title}`
                  : `Sửa ${title} #${editingId}`}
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
                    rows="2"
                    value={form.desc}
                    onChange={onChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Giá Gốc</label>
                    <div className="input-group">
                      <input
                        name="priceOriginal"
                        type="text"
                        className="form-control"
                        value={
                          priceFocus.priceOriginal
                            ? form.priceOriginal
                            : formatCurrencyForInput(form.priceOriginal)
                        }
                        onChange={(e) =>
                          handlePriceChange("priceOriginal", e.target.value)
                        }
                        onFocus={() =>
                          setPriceFocus((f) => ({ ...f, priceOriginal: true }))
                        }
                        onBlur={() =>
                          setPriceFocus((f) => ({ ...f, priceOriginal: false }))
                        }
                        required
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">đ</span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Giá bán</label>
                    <div className="input-group">
                      <input
                        name="priceSale"
                        type="text"
                        className="form-control"
                        value={
                          priceFocus.priceSale
                            ? form.priceSale
                            : formatCurrencyForInput(form.priceSale)
                        }
                        onChange={(e) =>
                          handlePriceChange("priceSale", e.target.value)
                        }
                        onFocus={() =>
                          setPriceFocus((f) => ({ ...f, priceSale: true }))
                        }
                        onBlur={() =>
                          setPriceFocus((f) => ({ ...f, priceSale: false }))
                        }
                        required
                      />
                      <div className="input-group-append">
                        <span className="input-group-text">đ</span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Số lượng</label>
                    <input
                      name="qty"
                      type="number"
                      min="0"
                      className="form-control"
                      value={form.qty}
                      onChange={onChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group col-md-4">
                    <label className="small font-weight-600">Màu sắc</label>
                    <input
                      name="color"
                      className="form-control"
                      value={form.color}
                      onChange={onChange}
                    />
                  </div>
                </div>

                <div className="border rounded p-2 mb-3">
                  <div className="small font-weight-600 mb-2">
                    Thông số kỹ thuật
                  </div>
                  <div className="form-row">
                    <div className="form-group col-md-6">
                      <label className="small">Chip xử lý</label>
                      <input
                        name="chip"
                        className="form-control"
                        value={form.chip}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">Màn hình</label>
                      <input
                        name="screen"
                        className="form-control"
                        value={form.screen}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">Camera</label>
                      <input
                        name="camera"
                        className="form-control"
                        value={form.camera}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">Pin</label>
                      <input
                        name="battery"
                        className="form-control"
                        value={form.battery}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">Hệ điều hành</label>
                      <input
                        name="os"
                        className="form-control"
                        value={form.os}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">RAM</label>
                      <input
                        name="ram"
                        className="form-control"
                        value={form.ram}
                        onChange={onChange}
                      />
                    </div>
                    <div className="form-group col-md-6">
                      <label className="small">Bảo hành</label>
                      <input
                        name="warranty"
                        className="form-control"
                        value={form.warranty}
                        onChange={onChange}
                        placeholder="VD: 12 tháng"
                      />
                    </div>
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
                        onChange={onPickImage}
                      />
                      <label className="custom-file-label">
                        {form.imagePreview ? "Đổi ảnh…" : "Chọn ảnh…"}
                      </label>
                    </div>
                    <small className="form-text text-muted">
                      Ảnh lưu tạm cho xem trước; khi lưu sẽ gửi file tới backend.
                    </small>
                  </div>
                  <div className="form-group col-md-4 d-flex align-items-end">
                    <div className="border rounded p-2 w-100 text-center">
                      <div className="small text-muted mb-1">Xem trước</div>
                      <img
                        src={
                          form.imagePreview ||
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
                  onClick={() => setShowModal(false)}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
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

      {/* CSS nhỏ gọn cho component này */}
      <style>{`
.font-weight-600{font-weight:600}
.img-profile{width:36px;height:36px;object-fit:cover;border-radius:50%}
.table td,.table th{vertical-align:middle}
.table-hover tbody tr:hover{background:#f8f9ff}

/* Badge trạng thái */
.status-badge{
  display:inline-block;
  padding:4px 10px;
  min-width:90px;
  border-radius:999px;
  font-size:12px;
  font-weight:600;
  text-align:center;
  white-space:nowrap;
}
.status-available{background:#1cc88a!important;color:#fff!important}
.status-out{background:#e74a3b!important;color:#fff!important}
.status-stop{background:#f6c23e!important;color:#fff!important}

/* Modal */
.custom-modal-backdrop{
  position:fixed;inset:0;
  background:rgba(0,0,0,.35);
  display:flex;align-items:center;justify-content:center;
  z-index:1050;padding:20px;
}
.custom-modal{
  width:100%;max-width:980px;background:#fff;border-radius:12px;
  box-shadow:0 20px 40px rgba(0,0,0,.18);
  max-height:80vh;display:flex;flex-direction:column;
}
.custom-modal-header,.custom-modal-footer{
  padding:.75rem 1rem;background:#f8f9fc;
  border-bottom:1px solid rgba(0,0,0,.05);
}
.custom-modal-footer{
  border-top:1px solid rgba(0,0,0,.05);
  border-bottom:0;
  display:flex;justify-content:flex-end;gap:.5rem;
}
.custom-modal-body{
  padding:1rem;
  overflow-y:auto;
  max-height:calc(80vh - 110px);
}

/* Custom file input */
.custom-file{position:relative}
.custom-file-input{cursor:pointer}
.custom-file-label{
  display:block;padding:.45rem .75rem;background:#fff;
  border:1px solid #ced4da;border-radius:6px;margin-top:.25rem;
}

/* Responsive */
@media (max-width:992px){
  #accordionSidebar{display:none}
  .navbar-search{display:none}
  .custom-modal{max-width:95vw}
}
@media (max-width:576px){
  .table-responsive{font-size:.92rem}
}
      `}</style>
    </div>
  );
}
