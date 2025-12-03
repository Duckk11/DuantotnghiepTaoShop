/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";
import AdminSidebar from "./sidebar";

function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      // eslint-disable-next-line no-empty
    } catch { }
  }, [key, state]);
  return [state, setState];
}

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

const WATCH_COLORS = [
  { name: "Đen", hex: "#1a1a1a" },
  { name: "Trắng", hex: "#f5f5f5" },
  { name: "Xanh Midnight", hex: "#004d40" },
  { name: "Starlight", hex: "#faf7f0" },
  { name: "Đỏ (PRODUCT)RED", hex: "#c41e3a" },
  { name: "Tím", hex: "#6f42c1" },
  { name: "Vàng Gold", hex: "#ffd700" },
  { name: "Bạc", hex: "#c0c0c0" },
  { name: "Titan tự nhiên", hex: "#8B8B8D" },
  { name: "Titan đen", hex: "#333333" },
];

const MONITOR_SIZES = [
  '24"',
  '27"',
  '32"',
  '34"',
  "Studio Display",
  "Pro Display XDR",
];

const getSpecType = (slug = "") => {
  const s = (slug || "").toLowerCase();
  if (s.includes("watch") || s.includes("dong-ho")) return "watch";
  if (s.includes("man-hinh") || s.includes("monitor") || s.includes("display"))
    return "monitor";
  if (s.includes("airpods") || s.includes("tai-nghe")) return "airpods";
  if (
    s.includes("macmini") ||
    s.includes("mac-mini") ||
    s.includes("macstudio")
  )
    return "macmini";
  if (s.includes("pencil") || s.includes("but")) return "pencil";
  return "phone";
};

export default function ProductCategoryAdmin({
  categoryMatches = ["phukien"],
  title = "Sản phẩm",
}) {
  const { categorySlug } = useParams();

  const [openProducts, setOpenProducts] = usePersistedState(
    "tc_openProducts",
    true
  );
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = usePersistedState("tc_search", "");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    basePrice: "",
    shortDescription: "",
    description: "",
    images: [],
    specifications: {},
    variants: [],
    metaTitle: "",
    metaDescription: "",
    flashSale: { isActive: false, discountPercent: 0, endTime: "" },
  });

  const [mainImageFile, setMainImageFile] = useState(null);
  const [variantNewImages, setVariantNewImages] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [expandedProductId, setExpandedProductId] = useState(null);

  const currentCategory = useMemo(() => {
    if (!allCategories.length) return null;
    return allCategories.find(
      (c) =>
        c.slug === categorySlug ||
        String(c._id) === categorySlug ||
        categoryMatches.some(
          (m) =>
            (c.slug || "").toLowerCase().includes(m) ||
            (c.category_name || "").toLowerCase().includes(m)
        )
    );
  }, [allCategories, categorySlug, categoryMatches]);

  // FIX HOÀN HẢO: specType giờ thông minh 100% – ưu tiên phụ kiện trước!
  const specType = useMemo(() => {
    if (!currentCategory) return "phone";

    const slug = (currentCategory.slug || "").toLowerCase();
    const name = (currentCategory.category_name || "").toLowerCase();

    // 1. Ưu tiên cao nhất: nếu là phụ kiện → luôn dùng form phụ kiện (không quan tâm slug)
    if (
      categoryMatches.some(m =>
        slug.includes(m) || name.includes(m)
      )
    ) {
      return "accessory"; // <-- MỚI: dành riêng cho phụ kiện
    }

    // 2. Các danh mục khác giữ nguyên logic cũ
    if (slug.includes("watch") || name.includes("đồng hồ") || name.includes("watch")) return "watch";
    if (slug.includes("man-hinh") || slug.includes("monitor") || slug.includes("display") || name.includes("màn hình")) return "monitor";
    if (slug.includes("airpods") || slug.includes("tai-nghe") || name.includes("airpods") || name.includes("tai nghe")) return "airpods";
    if (slug.includes("macmini") || slug.includes("mac-mini") || slug.includes("macstudio") || name.includes("mac mini")) return "macmini";
    if (slug.includes("pencil") || slug.includes("bút") || name.includes("pencil") || name.includes("bút")) return "pencil";

    return "phone"; // mặc định
  }, [currentCategory, categoryMatches]);
  const isWatch = specType === "watch";
  const isMonitor = specType === "monitor";

  // FIX: 2 HÀM CẬP NHẬT THÔNG SỐ
  const updateSpec = (field, value) => {
    setForm((p) => ({
      ...p,
      specifications: { ...p.specifications, [field]: value?.trim() || "" },
    }));
  };

  const updateSpecArray = (field, value) => {
    const arr = value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setForm((p) => ({
      ...p,
      specifications: { ...p.specifications, [field]: arr },
    }));
  };

  const parsePrice = (value) =>
    Number(String(value || 0).replace(/\D/g, "")) || 0;

  const filteredProducts = useMemo(() => {
    if (!currentCategory || !allProducts.length) return [];
    const catId = currentCategory._id;
    let res = allProducts.filter(
      (p) => String(p._raw.category?._id || p._raw.category) === String(catId)
    );
    if (search)
      res = res.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    return res;
  }, [allProducts, currentCategory, search]);

  const getPriceDisplay = (product) => {
    const variants = product.variants || [];
    const flashActive =
      product.flashSale?.isActive &&
      product.flashSale.endTime &&
      new Date(product.flashSale.endTime) > new Date();
    const flashDiscount = flashActive
      ? parsePrice(product.flashSale.discountPercent)
      : 0;

    if (variants.length === 0) {
      const price = parsePrice(product.basePrice);
      return currencyVN(Math.round(price * (1 - flashDiscount / 100)));
    }

    const prices = variants
      .map((v) => {
        const price = parsePrice(v.price);
        const vDiscount = parsePrice(v.discountPercent);
        return Math.round(price * (1 - (vDiscount + flashDiscount) / 100));
      })
      .filter((p) => p > 0);

    if (prices.length === 0) return currencyVN(parsePrice(product.basePrice));
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? currencyVN(min)
      : `${currencyVN(min)} → ${currencyVN(max)}`;
  };

  const renderVariantLabel = (variant) => {
    const a = variant.attributes || {};
    const parts = [];
    const color = a.color || a.airpodsColor || a.watchColor || "";
    if (color) parts.push(color);
    if (a.storage) parts.push(a.storage);
    if (a.monitorSize) parts.push(a.monitorSize);
    if (a.watchCaseSize) parts.push(a.watchCaseSize);
    if (a.watchBandMaterial) {
      if (a.watchBandMaterial === "other" && a.customBandMaterial)
        parts.push(a.customBandMaterial);
      else parts.push(a.watchBandMaterial || "");
    }
    return parts.length > 0 ? parts.join(" • ") : "Phiên bản mặc định";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("http://localhost:5000/api/categories"),
          fetch("http://localhost:5000/api/products?populate=category"),
        ]);
        const catJson = await catRes.json();
        const prodJson = await prodRes.json();
        setAllCategories(Array.isArray(catJson?.data) ? catJson.data : []);
        const products = Array.isArray(prodJson?.data) ? prodJson.data : [];
        const mapped = products.map((p) => ({
          id: p._id,
          name: p.name || "Không tên",
          imageDataUrl: p.images?.[0]
            ? `http://localhost:5000${p.images[0]}`
            : "https://via.placeholder.com/80",
          _raw: p,
        }));
        setAllProducts(mapped);
      } catch (err) {
        alert("Không thể tải dữ liệu!");
      }
    };
    fetchData();
  }, []);

  const openEdit = (item) => {
    const p = item._raw;
    setModalMode("edit");
    setEditingId(item.id);

    const formattedVariants = (p.variants || []).map((v) => {
      const a = v.attributes || {};
      let color = a.color || a.airpodsColor || a.watchColor || "";
      let customColor = "";
      if (color && !WATCH_COLORS.some((c) => c.name === color)) {
        customColor = color;
        color = "other";
      }
      return {
        color,
        customColor,
        storage: a.storage || "",
        monitorSize: a.monitorSize || "",
        customMonitorSize:
          a.monitorSize && !MONITOR_SIZES.includes(a.monitorSize)
            ? a.monitorSize
            : "",
        watchCaseSize: a.watchCaseSize || "",
        watchBandMaterial: a.watchBandMaterial || "",
        customBandMaterial:
          a.watchBandMaterial === "other" ? a.customBandMaterial || "" : "",
        price: parsePrice(v.price),
        discountPercent: parsePrice(v.discountPercent),
        images: (v.images || [])
          .slice(0, 4)
          .map((img) => `http://localhost:5000${img}`),
      };
    });

    const flashEndTime = p.flashSale?.endTime
      ? new Date(p.flashSale.endTime).toISOString().slice(0, 16)
      : "";

    setForm({
      name: p.name || "",
      slug: p.slug || generateSlug(p.name || ""),
      basePrice: parsePrice(p.basePrice),
      shortDescription: p.shortDescription || "",
      description: p.description || "",
      images: p.images?.[0] ? [`http://localhost:5000${p.images[0]}`] : [],
      specifications: p.specifications || {},
      variants:
        formattedVariants.length > 0
          ? formattedVariants
          : [
            {
              price: "",
              discountPercent: 0,
              images: [],
              color: "",
              customColor: "",
              storage: "",
              monitorSize: "",
              customMonitorSize: "",
              watchCaseSize: "",
              watchBandMaterial: "",
              customBandMaterial: "",
            },
          ],
      metaTitle: p.metaTitle || p.name || "",
      metaDescription: p.metaDescription || p.shortDescription || "",
      flashSale: {
        isActive: !!p.flashSale?.isActive,
        discountPercent: parsePrice(p.flashSale?.discountPercent),
        endTime: flashEndTime,
      },
    });

    setMainImageFile(null);
    setVariantNewImages({});
    setShowModal(true);
  };

  const openCreate = () => {
    setModalMode("create");
    setEditingId(null);
    setForm({
      name: "",
      slug: "",
      basePrice: "",
      shortDescription: "",
      description: "",
      images: [],
      specifications: {},
      variants: [
        {
          price: "",
          discountPercent: 0,
          images: [],
          color: "",
          customColor: "",
          storage: "",
          monitorSize: "",
          customMonitorSize: "",
          watchCaseSize: "",
          watchBandMaterial: "",
          customBandMaterial: "",
        },
      ],
      metaTitle: "",
      metaDescription: "",
      flashSale: { isActive: false, discountPercent: 0, endTime: "" },
    });
    setMainImageFile(null);
    setVariantNewImages({});
    setShowModal(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setShowModal(false);
  };

  const handleMainImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (form.images.length > 0 && mainImageFile)
      URL.revokeObjectURL(form.images[0]);
    const preview = URL.createObjectURL(file);
    setMainImageFile(file);
    setForm((p) => ({ ...p, images: [preview] }));
    e.target.value = "";
  };

  const removeMainImage = () => {
    if (form.images.length > 0 && mainImageFile)
      URL.revokeObjectURL(form.images[0]);
    setMainImageFile(null);
    setForm((p) => ({ ...p, images: [] }));
  };

  const handleVariantImages = (idx, e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    const current = form.variants[idx]?.images?.length || 0;
    if (current >= 4) return alert("Chỉ được 4 ảnh!");
    const toAdd = files.slice(0, 4 - current);
    const previews = toAdd.map((f) => URL.createObjectURL(f));
    setVariantNewImages((p) => ({
      ...p,
      [idx]: {
        files: [...(p[idx]?.files || []), ...toAdd],
        previews: [...(p[idx]?.previews || []), ...previews],
      },
    }));
    setForm((p) => {
      const v = [...p.variants];
      v[idx].images = [...(v[idx].images || []), ...previews].slice(0, 4);
      return { ...p, variants: v };
    });
    e.target.value = "";
  };

  const removeVariantImage = (variantIdx, imgIdx) => {
    setForm((p) => {
      const v = [...p.variants];
      v[variantIdx].images = v[variantIdx].images.filter(
        (_, i) => i !== imgIdx
      );
      return { ...p, variants: v };
    });
  };

  const addVariant = () =>
    setForm((p) => ({
      ...p,
      variants: [
        ...p.variants,
        {
          price: "",
          discountPercent: 0,
          images: [],
          color: "",
          customColor: "",
          storage: "",
          monitorSize: "",
          customMonitorSize: "",
          watchCaseSize: "",
          watchBandMaterial: "",
          customBandMaterial: "",
        },
      ],
    }));

  const updateVariant = (idx, field, value) => {
    setForm((p) => {
      const v = [...p.variants];
      v[idx][field] = value;
      return { ...p, variants: v };
    });
  };

  const deleteVariant = (idx) => {
    if (form.variants.length <= 1) return alert("Phải có ít nhất 1 phiên bản!");
    setForm((p) => ({
      ...p,
      variants: p.variants.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Vui lòng nhập tên sản phẩm!");
    if (form.variants.some((v) => !v.price || v.price <= 0))
      return alert("Tất cả phiên bản phải có giá hợp lệ!");

    setSubmitting(true);
    const formData = new FormData();
    formData.append("name", form.name.trim());
    formData.append("slug", form.slug.trim() || generateSlug(form.name));
    formData.append("basePrice", form.variants[0]?.price || 0);
    formData.append("shortDescription", form.shortDescription || "");
    formData.append("description", form.description || "");
    formData.append("category", currentCategory._id);
    formData.append("specifications", JSON.stringify(form.specifications));
    formData.append("metaTitle", form.metaTitle || form.name);
    formData.append(
      "metaDescription",
      form.metaDescription || form.shortDescription
    );

    if (mainImageFile) formData.append("images", mainImageFile);

    if (form.flashSale?.isActive) {
      formData.append("flashSale[isActive]", "true");
      formData.append(
        "flashSale[discountPercent]",
        form.flashSale.discountPercent || 0
      );
      formData.append("flashSale[endTime]", form.flashSale.endTime || "");
    }

    formData.append(
      "variants",
      JSON.stringify(
        form.variants.map((v) => ({
          attributes: {
            color:
              v.color === "other"
                ? v.customColor?.trim() || "Màu khác"
                : v.color || "",
            storage: v.storage || "",
            airpodsColor:
              v.color === "other"
                ? v.customColor?.trim() || "Màu khác"
                : v.color || "",
            monitorSize: v.monitorSize || "",
            watchCaseSize: v.watchCaseSize || "",
            watchBandMaterial:
              v.watchBandMaterial === "other"
                ? v.customBandMaterial?.trim()
                : v.watchBandMaterial || "",
          },
          price: v.price,
          discountPercent: v.discountPercent || 0,
        }))
      )
    );

    Object.keys(variantNewImages).forEach((idx) => {
      const files = variantNewImages[idx]?.files || [];
      files.forEach((file) => formData.append(`variantImages[${idx}]`, file));
    });

    try {
      const method = modalMode === "create" ? "POST" : "PUT";
      const url =
        modalMode === "create"
          ? "http://localhost:5000/api/products"
          : `http://localhost:5000/api/products/${editingId}`;
      const res = await fetch(url, { method, body: formData });
      if (!res.ok) throw new Error("Lỗi server");
      alert(
        modalMode === "create" ? "Tạo thành công!" : "Cập nhật thành công!"
      );
      setShowModal(false);
      window.location.reload();
    } catch (err) {
      alert("Lỗi: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const removeProduct = async (id) => {
    if (!confirm("Xóa sản phẩm này?")) return;
    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      setAllProducts((p) => p.filter((x) => x.id !== id));
      alert("Xóa thành công!");
    } catch {
      alert("Xóa thất bại");
    }
  };

  const toggleExpand = (id) =>
    setExpandedProductId((prev) => (prev === id ? null : id));

  return (
    <div id="page-top">
      <div id="wrapper">
        <AdminSidebar
          openProducts={openProducts}
          setOpenProducts={setOpenProducts}
          allCategories={allCategories}
          categorySlug={categorySlug}
        />

        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <form className="form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control bg-light border-0 small"
                    placeholder="Tìm sản phẩm..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button">
                      Tìm
                    </button>
                  </div>
                </div>
              </form>
            </nav>

            <div className="container-fluid">
              <div className="d-sm-flex align-items-center justify-content-between mb-4">
                <h1 className="h3 mb-0 text-gray-800">
                  Quản lý {title}{" "}
                  {currentCategory && `- ${currentCategory.category_name}`}
                </h1>
                <button className=" btn-primary btn-lg" onClick={openCreate}>
                  + Thêm sản phẩm
                </button>
              </div>

              {/* BẢNG DANH SÁCH SẢN PHẨM – ĐÃ THÊM CỘT MÔ TẢ + CHI TIẾT ĐẸP LẮM */}
              <div className="card shadow mb-4">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th width="80" className="text-center">
                            Ảnh
                          </th>
                          <th width="300">Sản phẩm</th>
                          <th width="180">Mô tả ngắn</th>
                          <th>Mô tả chi tiết</th>
                          <th width="150" className="text-center">
                            Giá niêm yết
                          </th>

                          <th width="180" className="text-center">
                            Giá phiên bản
                          </th>
                          <th width="140" className="text-center">
                            Hành động
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.length === 0 ? (
                          <tr>
                            <td
                              colSpan="8"
                              className="text-center py-5 text-muted"
                            >
                              Không có sản phẩm nào
                            </td>
                          </tr>
                        ) : (
                          filteredProducts.map((p) => {
                            const hasVariants = p._raw.variants?.length > 0;
                            const isExpanded = expandedProductId === p.id;
                            const shortDesc =
                              p._raw.shortDescription || "Không có mô tả ngắn";
                            const fullDesc =
                              p._raw.description || "Không có mô tả chi tiết";

                            return (
                              <React.Fragment key={p.id}>
                                <tr
                                  className={isExpanded ? "table-primary" : ""}
                                >
                                  <td className="text-center">
                                    <img
                                      src={p.imageDataUrl}
                                      alt={p.name}
                                      className="rounded shadow-sm"
                                      style={{
                                        width: 60,
                                        height: 60,
                                        objectFit: "cover",
                                      }}
                                    />
                                  </td>
                                  <td>
                                    <div className="d-flex flex-column">
                                      <strong className="text-dark">
                                        {p.name}
                                      </strong>
                                      {p._raw.flashSale?.isActive &&
                                        new Date(p._raw.flashSale.endTime) >
                                          new Date() && (
                                          <span className="badge bg-danger text-white mt-1">
                                            Flash Sale
                                          </span>
                                        )}
                                    </div>
                                  </td>
                                  <td>
                                    <div
                                      className="text-muted small"
                                      style={{
                                        maxWidth: 180,
                                        lineHeight: "1.5",
                                      }}
                                    >
                                      {shortDesc.length > 80
                                        ? shortDesc.substring(0, 80) + "..."
                                        : shortDesc}
                                    </div>
                                  </td>
                                  <td>
                                    <div
                                      className="text-secondary small"
                                      style={{
                                        maxHeight: "4.5em",
                                        overflow: "hidden",
                                        position: "relative",
                                        lineHeight: "1.5",
                                      }}
                                      dangerouslySetInnerHTML={{
                                        __html:
                                          fullDesc.length > 200
                                            ? fullDesc.substring(0, 200) + "..."
                                            : fullDesc.replace(/\n/g, "<br>"),
                                      }}
                                    />
                                  </td>
                                  <td className="text-center text-muted">
                                    <small>
                                      {currencyVN(parsePrice(p._raw.basePrice))}
                                    </small>
                                  </td>
                                  <td className="text-center">
                                    {hasVariants ? (
                                      <button
                                        type="button"
                                        className="btn btn-link text-primary p-0"
                                        onClick={() => toggleExpand(p.id)}
                                      >
                                        <i
                                          className={`fas fa-chevron-down ${
                                            isExpanded ? "fa-rotate-180" : ""
                                          }`}
                                          style={{
                                            fontSize: "1.5rem",
                                            transition: "0.3s",
                                          }}
                                        ></i>
                                      </button>
                                    ) : (
                                      <small className="text-muted">—</small>
                                    )}
                                  </td>
                                  <td className="text-center">
                                    <div className="btn-group btn-group-sm">
                                      <button
                                        className="btn btn-outline-primary"
                                        onClick={() => openEdit(p)}
                                      >
                                        Sửa
                                      </button>
                                      <button
                                        className="btn btn-outline-danger"
                                        onClick={() => removeProduct(p.id)}
                                      >
                                        Xóa
                                      </button>
                                    </div>
                                  </td>
                                </tr>

                                {/* CHI TIẾT PHIÊN BẢN KHI MỞ RỘNG */}
                                {isExpanded && hasVariants && (
                                  <tr>
                                    <td
                                      colSpan="8"
                                      className="p-0 bg-light border-top"
                                    >
                                      <div className="p-4">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                          <h6 className="text-primary fw-bold m-0">
                                            {p._raw.variants.length} phiên bản
                                          </h6>
                                          <button
                                            className="btn btn-sm btn-outline-secondary"
                                            onClick={() => toggleExpand(p.id)}
                                          >
                                            Thu gọn
                                          </button>
                                        </div>
                                        <div className="row g-3">
                                          {p._raw.variants.map((v, i) => {
                                            const price = parsePrice(v.price);
                                            const discount =
                                              parsePrice(v.discountPercent) +
                                              (p._raw.flashSale?.isActive
                                                ? parsePrice(
                                                    p._raw.flashSale
                                                      .discountPercent
                                                  )
                                                : 0);
                                            const finalPrice = Math.round(
                                              price * (1 - discount / 100)
                                            );
                                            return (
                                              <div
                                                key={i}
                                                className="col-lg-3 col-md-4 col-sm-6"
                                              >
                                                <div className="border rounded-3 p-3 bg-white shadow-sm h-100">
                                                  <div className="d-flex align-items-start gap-3">
                                                    {v.images?.[0] && (
                                                      <img
                                                        src={`http://localhost:5000${v.images[0]}`}
                                                        alt=""
                                                        className="rounded flex-shrink-0"
                                                        style={{
                                                          width: 70,
                                                          height: 70,
                                                          objectFit: "cover",
                                                        }}
                                                      />
                                                    )}
                                                    <div className="flex-grow-1">
                                                      <div className="fw-bold text-dark small">
                                                        {renderVariantLabel(v)}
                                                      </div>
                                                      <div className="mt-2">
                                                        <del className="text-muted small">
                                                          {currencyVN(price)}
                                                        </del>
                                                        <div className="text-danger fw-bold">
                                                          {currencyVN(
                                                            finalPrice
                                                          )}
                                                        </div>
                                                        {discount > 0 && (
                                                          <span
                                                            className="badge bg-success small"
                                                            style={{
                                                              marginRight:
                                                                "10px",
                                                              width:
                                                                "fit-content",
                                                              height: "24px",
                                                              marginTop: "5px",
                                                            }}
                                                          >
                                                            -{discount}%
                                                          </span>
                                                        )}
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MODAL HOÀN CHỈNH */}
        {showModal && (
          <div className="custom-modal-backdrop" onClick={closeModal}>
            <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
              <div className="custom-modal-header">
                <h5 className="m-0 font-weight-bold text-white">
                  {modalMode === "create"
                    ? "Thêm sản phẩm mới"
                    : "Chỉnh sửa sản phẩm"}
                </h5>
                <button
                  type="button"
                  className="text-white btn-close"
                  onClick={closeModal}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="custom-modal-body">
                  {/* TÊN + GIÁ + SLUG */}
                  <div className="row mb-4">
                    <div className="col-md-5">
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
                    <div className="col-md-4">
                      <label className="font-weight-bold">
                        Giá cơ bản (VND) *
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        value={form.basePrice}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            basePrice:
                              e.target.value === ""
                                ? ""
                                : Number(e.target.value),
                          }))
                        }
                        required
                        min="1"
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="font-weight-bold">Slug (tự động)</label>
                      <input
                        className="form-control"
                        value={form.slug}
                        disabled
                        style={{ backgroundColor: "#f8f9fa" }}
                      />
                    </div>
                  </div>

                  {/* ẢNH ĐẠI DIỆN */}
                  <div className="mb-5">
                    <label className="font-weight-bold d-block mb-3">
                      Ảnh đại diện
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={handleMainImage}
                    />
                    {form.images.length > 0 && (
                      <div className="mt-3 position-relative d-inline-block">
                        <img
                          src={form.images[0]}
                          alt="Main"
                          style={{
                            width: 220,
                            height: 220,
                            objectFit: "cover",
                            borderRadius: 12,
                            border: "3px solid #007bff",
                          }}
                        />
                        <button
                          type="button"
                          className="btn btn-danger btn-sm position-absolute"
                          style={{ top: 10, right: 10 }}
                          onClick={removeMainImage}
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>

                  {/* MÔ TẢ */}
                  <div className="mb-4">
                    <label className="font-weight-bold">Mô tả ngắn</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={form.shortDescription}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          shortDescription: e.target.value,
                        }))
                      }
                    ></textarea>
                  </div>
                  <div className="mb-4">
                    <label className="font-weight-bold">Mô tả chi tiết</label>
                    <textarea
                      className="form-control"
                      rows="8"
                      value={form.description}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, description: e.target.value }))
                      }
                    ></textarea>
                  </div>
                  {/* THÔNG SỐ KỸ THUẬT – TỰ ĐỘNG THEO DANH MỤC (ĐÃ CÓ RIÊNG CHO PHỤ KIỆN) */}
                  <div className="mt-5">
                    <h5 className="text-primary fw-bold border-bottom pb-3 mb-4">
                      Thông số kỹ thuật
                    </h5>

                    {/* DANH MỤC PHỤ KIỆN – HIỆN RIÊNG */}
                    {categoryMatches.some(
                      (m) =>
                        (currentCategory?.slug || "")
                          .toLowerCase()
                          .includes(m) ||
                        (currentCategory?.category_name || "")
                          .toLowerCase()
                          .includes(m)
                    ) ? (
                      <div className="row g-4">
                        <div className="col-md-6">
                          <label>Chất liệu</label>
                          <input
                            type="text"
                            className="form-control"
                            value={form.specifications.material || ""}
                            onChange={(e) =>
                              updateSpec("material", e.target.value)
                            }
                            placeholder="Silicone, Da thật, Nhựa TPU, Kính cường lực..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Màu sắc</label>
                          <input
                            type="text"
                            className="form-control"
                            value={(
                              form.specifications.accessoryColors || []
                            ).join(", ")}
                            onChange={(e) =>
                              updateSpecArray("accessoryColors", e.target.value)
                            }
                            placeholder="Đen, Trắng, Xanh lá, Hồng..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Loại sản phẩm</label>
                          <input
                            type="text"
                            className="form-control"
                            value={form.specifications.accessoryType || ""}
                            onChange={(e) =>
                              updateSpec("accessoryType", e.target.value)
                            }
                            placeholder="Ốp lưng, Cáp sạc, Sạc dự phòng, Tai nghe..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Thương hiệu tương thích</label>
                          <input
                            type="text"
                            className="form-control"
                            value={form.specifications.compatibleWith || ""}
                            onChange={(e) =>
                              updateSpec("compatibleWith", e.target.value)
                            }
                            placeholder="iPhone 15, iPhone 14 Pro, AirPods Pro..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Chống sốc / Chống nước</label>
                          <input
                            type="text"
                            className="form-control"
                            value={form.specifications.protection || ""}
                            onChange={(e) =>
                              updateSpec("protection", e.target.value)
                            }
                            placeholder="Chống rơi 2m, IP68, Military Grade..."
                          />
                        </div>
                        <div className="col-md-6">
                          <label>Công suất (nếu có)</label>
                          <input
                            type="text"
                            className="form-control"
                            value={form.specifications.power || ""}
                            onChange={(e) =>
                              updateSpec("power", e.target.value)
                            }
                            placeholder="20W, 30W, 10000mAh, 20000mAh..."
                          />
                        </div>
                        <div className="col-12">
                          <label>Ghi chú đặc biệt</label>
                          <textarea
                            className="form-control"
                            rows="2"
                            value={form.specifications.note || ""}
                            onChange={(e) => updateSpec("note", e.target.value)}
                            placeholder="Hỗ trợ sạc nhanh PD, MagSafe, chống trầy xước, vân tay..."
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* iPHONE / MAC MINI / MAC STUDIO */}
                        {(specType === "phone" || specType === "macmini") && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Màn hình</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.screen || ""}
                                onChange={(e) =>
                                  updateSpec("screen", e.target.value)
                                }
                                placeholder="6.7 inch, Super Retina XDR OLED"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chip</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.chipset || ""}
                                onChange={(e) =>
                                  updateSpec("chipset", e.target.value)
                                }
                                placeholder="Apple A18 Pro / M2 Ultra"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>RAM</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.ram || ""}
                                onChange={(e) =>
                                  updateSpec("ram", e.target.value)
                                }
                                placeholder="8GB / 16GB / 24GB"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Pin</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.battery || ""}
                                onChange={(e) =>
                                  updateSpec("battery", e.target.value)
                                }
                                placeholder="4700 mAh"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Camera</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.camera || ""}
                                onChange={(e) =>
                                  updateSpec("camera", e.target.value)
                                }
                                placeholder="48MP + 12MP + 12MP"
                              />
                            </div>
                            <div className="col-12">
                              <label>Màu sắc có sẵn</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(form.specifications.Colors || []).join(
                                  ", "
                                )}
                                onChange={(e) =>
                                  updateSpecArray("Colors", e.target.value)
                                }
                                placeholder="Đen Titan, Trắng Titan..."
                              />
                            </div>
                            <div className="col-12">
                              <label>Dung lượng</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.Storages || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray("Storages", e.target.value)
                                }
                                placeholder="128GB, 256GB, 512GB, 1TB"
                              />
                            </div>
                          </div>
                        )}

                        {/* APPLE WATCH */}
                        {specType === "watch" && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Kích thước vỏ</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.watchCaseSize || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray(
                                    "watchCaseSize",
                                    e.target.value
                                  )
                                }
                                placeholder="41mm, 45mm, 49mm"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chip</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.watchChipset || ""}
                                onChange={(e) =>
                                  updateSpec("watchChipset", e.target.value)
                                }
                                placeholder="S9 / S10"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Màn hình</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.watchDisplay || ""}
                                onChange={(e) =>
                                  updateSpec("watchDisplay", e.target.value)
                                }
                                placeholder="Always-On Retina LTPO OLED"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chống nước</label>
                              <input
                                type="text"
                                className="form-control"
                                value={
                                  form.specifications.watchWaterResistance || ""
                                }
                                onChange={(e) =>
                                  updateSpec(
                                    "watchWaterResistance",
                                    e.target.value
                                  )
                                }
                                placeholder="50m, IP6X"
                              />
                            </div>
                            <div className="col-12">
                              <label>Chất liệu dây</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.watchBandMaterial || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray(
                                    "watchBandMaterial",
                                    e.target.value
                                  )
                                }
                                placeholder="Fluoroelastomer, Leather..."
                              />
                            </div>
                            <div className="col-12">
                              <label>Màu sắc</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.watchColors || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray("watchColors", e.target.value)
                                }
                                placeholder="Midnight, Starlight..."
                              />
                            </div>
                          </div>
                        )}

                        {/* MÀN HÌNH / MONITOR */}
                        {specType === "monitor" && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Kích thước</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.monitorSize || ""}
                                onChange={(e) =>
                                  updateSpec("monitorSize", e.target.value)
                                }
                                placeholder="27 inch, Studio Display"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Độ phân giải</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.resolution || ""}
                                onChange={(e) =>
                                  updateSpec("resolution", e.target.value)
                                }
                                placeholder="5K, 6K"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Tấm nền</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.panelType || ""}
                                onChange={(e) =>
                                  updateSpec("panelType", e.target.value)
                                }
                                placeholder="Retina, mini-LED"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Tần số quét</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.refreshRate || ""}
                                onChange={(e) =>
                                  updateSpec("refreshRate", e.target.value)
                                }
                                placeholder="60Hz, 120Hz"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Độ sáng</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.brightness || ""}
                                onChange={(e) =>
                                  updateSpec("brightness", e.target.value)
                                }
                                placeholder="1000 nits"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Cổng kết nối</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.ports || ""}
                                onChange={(e) =>
                                  updateSpec("ports", e.target.value)
                                }
                                placeholder="Thunderbolt 4, USB-C"
                              />
                            </div>
                          </div>
                        )}

                        {/* AIRPODS */}
                        {specType === "airpods" && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Chip</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.airpodsChip || ""}
                                onChange={(e) =>
                                  updateSpec("airpodsChip", e.target.value)
                                }
                                placeholder="H2"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chống nước</label>
                              <input
                                type="text"
                                className="form-control"
                                value={
                                  form.specifications.waterResistance || ""
                                }
                                onChange={(e) =>
                                  updateSpec("waterResistance", e.target.value)
                                }
                                placeholder="IP54"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Thời lượng pin</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.batteryLife || ""}
                                onChange={(e) =>
                                  updateSpec("batteryLife", e.target.value)
                                }
                                placeholder="6 giờ (30 giờ với hộp)"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Âm thanh không gian</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.spatialAudio || ""}
                                onChange={(e) =>
                                  updateSpec("spatialAudio", e.target.value)
                                }
                                placeholder="Có"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chống ồn chủ động</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.anc || ""}
                                onChange={(e) =>
                                  updateSpec("anc", e.target.value)
                                }
                                placeholder="Có"
                              />
                            </div>
                            <div className="col-12">
                              <label>Màu sắc</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.airpodsColors || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray(
                                    "airpodsColors",
                                    e.target.value
                                  )
                                }
                                placeholder="Trắng"
                              />
                            </div>
                          </div>
                        )}

                        {/* APPLE PENCIL */}
                        {specType === "pencil" && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Thế hệ</label>
                              <input
                                type="text"
                                className="form-control"
                                value={
                                  form.specifications.pencilGeneration || ""
                                }
                                onChange={(e) =>
                                  updateSpec("pencilGeneration", e.target.value)
                                }
                                placeholder="2nd Generation, USB-C"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Sạc</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.charging || ""}
                                onChange={(e) =>
                                  updateSpec("charging", e.target.value)
                                }
                                placeholder="Không dây, USB-C"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Tính năng</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.pencilFeatures || ""}
                                onChange={(e) =>
                                  updateSpec("pencilFeatures", e.target.value)
                                }
                                placeholder="Tilt, Pressure, Hover"
                              />
                            </div>
                            <div className="col-12">
                              <label>Tương thích</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.compatibility || ""}
                                onChange={(e) =>
                                  updateSpec("compatibility", e.target.value)
                                }
                                placeholder="iPad Pro, iPad Air..."
                              />
                            </div>
                          </div>
                        )}
                        {/* Phụ kiện */}
                        {specType === "phukien" && (
                          <div className="row g-4">
                            <div className="col-md-6">
                              <label>Chip</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.airpodsChip || ""}
                                onChange={(e) =>
                                  updateSpec("airpodsChip", e.target.value)
                                }
                                placeholder="H2"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chống nước</label>
                              <input
                                type="text"
                                className="form-control"
                                value={
                                  form.specifications.waterResistance || ""
                                }
                                onChange={(e) =>
                                  updateSpec("waterResistance", e.target.value)
                                }
                                placeholder="IP54"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Thời lượng pin</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.batteryLife || ""}
                                onChange={(e) =>
                                  updateSpec("batteryLife", e.target.value)
                                }
                                placeholder="6 giờ (30 giờ với hộp)"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Âm thanh không gian</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.spatialAudio || ""}
                                onChange={(e) =>
                                  updateSpec("spatialAudio", e.target.value)
                                }
                                placeholder="Có"
                              />
                            </div>
                            <div className="col-md-6">
                              <label>Chống ồn chủ động</label>
                              <input
                                type="text"
                                className="form-control"
                                value={form.specifications.anc || ""}
                                onChange={(e) =>
                                  updateSpec("anc", e.target.value)
                                }
                                placeholder="Có"
                              />
                            </div>
                            <div className="col-12">
                              <label>Màu sắc</label>
                              <input
                                type="text"
                                className="form-control"
                                value={(
                                  form.specifications.airpodsColors || []
                                ).join(", ")}
                                onChange={(e) =>
                                  updateSpecArray(
                                    "airpodsColors",
                                    e.target.value
                                  )
                                }
                                placeholder="Trắng"
                              />
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  <hr className="my-5" />

                  {/* CÁC PHIÊN BẢN */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="text-primary mb-0">
                      Các phiên bản ({form.variants.length})
                    </h5>
                    <button
                      type="button"
                      className="btn btn-success btn-lg"
                      onClick={addVariant}
                    >
                      + Thêm phiên bản
                    </button>
                  </div>

                  {form.variants.map((v, idx) => (
                    <div
                      key={idx}
                      className="border rounded-3 p-4 mb-4 bg-light position-relative shadow-sm"
                    >
                      {form.variants.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-danger position-absolute"
                          style={{ top: 15, right: 15 }}
                          onClick={() => deleteVariant(idx)}
                        >
                          Xóa
                        </button>
                      )}
                      <div className="row">
                        {/* MÀU SẮC */}
                        <div className="col-md-4">
                          <label className="font-weight-bold">Màu sắc</label>
                          <div className="d-flex flex-wrap gap-2 mb-3">
                            {WATCH_COLORS.map((c) => (
                              <div
                                key={c.name}
                                onClick={() =>
                                  updateVariant(idx, "color", c.name)
                                }
                                className={`border rounded px-3 py-2 text-center cursor-pointer small transition-all ${
                                  v.color === c.name
                                    ? "ring-3 ring-primary bg-primary text-white shadow-lg"
                                    : "hover:shadow-md"
                                }`}
                                style={{ minWidth: 100 }}
                              >
                                <div
                                  className="rounded-circle mx-auto mb-1 border"
                                  style={{
                                    width: 28,
                                    height: 28,
                                    backgroundColor: c.hex,
                                  }}
                                />
                                <div className="font-medium">{c.name}</div>
                              </div>
                            ))}
                            <div
                              onClick={() =>
                                updateVariant(idx, "color", "other")
                              }
                              className={`border rounded px-4 py-2 d-flex align-items-center justify-content-center cursor-pointer transition-all ${
                                v.color === "other"
                                  ? "ring-3 ring-danger bg-danger text-white"
                                  : "hover:shadow-md"
                              }`}
                              style={{ minWidth: 100, height: 68 }}
                            >
                              + Khác
                            </div>
                          </div>
                          <input
                            type="text"
                            className="form-control"
                            placeholder={
                              v.color === "other"
                                ? "Nhập tên màu..."
                                : "Hoặc nhập trực tiếp..."
                            }
                            value={
                              v.color === "other"
                                ? v.customColor || ""
                                : v.color || ""
                            }
                            onChange={(e) => {
                              const val = e.target.value.trim();
                              if (!val) {
                                updateVariant(idx, "color", "");
                                updateVariant(idx, "customColor", "");
                              } else if (
                                WATCH_COLORS.some(
                                  (c) =>
                                    c.name.toLowerCase() === val.toLowerCase()
                                )
                              ) {
                                updateVariant(idx, "color", val);
                                updateVariant(idx, "customColor", "");
                              } else {
                                updateVariant(idx, "color", "other");
                                updateVariant(idx, "customColor", val);
                              }
                            }}
                          />
                        </div>

                        {/* DUNG LƯỢNG / KÍCH THƯỚC */}
                        {!isWatch && !isMonitor && (
                          <div className="col-md-3">
                            <label>Dung lượng</label>
                            <input
                              type="text"
                              className="form-control"
                              value={v.storage || ""}
                              onChange={(e) =>
                                updateVariant(idx, "storage", e.target.value)
                              }
                              placeholder="128GB, 256GB..."
                            />
                          </div>
                        )}
                        {isMonitor && (
                          <div className="col-md-3">
                            <label>Kích thước</label>
                            <select
                              className="form-control"
                              value={v.monitorSize}
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "monitorSize",
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Chọn</option>
                              {MONITOR_SIZES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                              <option value="Khác">Khác...</option>
                            </select>
                            {v.monitorSize === "Khác" && (
                              <input
                                type="text"
                                className="form-control mt-2"
                                placeholder="VD: 49 inch"
                                value={v.customMonitorSize || ""}
                                onChange={(e) =>
                                  updateVariant(
                                    idx,
                                    "customMonitorSize",
                                    e.target.value
                                  )
                                }
                              />
                            )}
                          </div>
                        )}

                        {/* GIÁ & GIẢM GIÁ */}
                        <div className="col-md-3">
                          <label>Giá *</label>
                          <input
                            type="number"
                            className="form-control"
                            value={v.price ?? ""}
                            onChange={(e) =>
                              updateVariant(
                                idx,
                                "price",
                                e.target.value === ""
                                  ? ""
                                  : Number(e.target.value)
                              )
                            }
                            required
                            min="1"
                          />
                        </div>
                        <div className="col-md-2">
                          <label>Giảm (%)</label>
                          <input
                            type="number"
                            min="0"
                            max="90"
                            className="form-control"
                            value={v.discountPercent || 0}
                            onChange={(e) =>
                              updateVariant(
                                idx,
                                "discountPercent",
                                Number(e.target.value) || 0
                              )
                            }
                          />
                        </div>
                      </div>

                      {/* ẢNH PHIÊN BẢN */}
                      <div className="mt-4">
                        <label className="font-weight-bold d-block">
                          Ảnh phiên bản (tối đa 4){" "}
                          <span className="text-danger">
                            {v.images?.length || 0}/4
                          </span>
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="form-control mt-2"
                          onChange={(e) => handleVariantImages(idx, e)}
                          disabled={(v.images?.length || 0) >= 4}
                        />
                        {v.images?.length > 0 && (
                          <div className="mt-3 d-flex flex-wrap gap-3">
                            {v.images.map((src, i) => (
                              <div key={i} className="position-relative">
                                <img
                                  src={src}
                                  alt=""
                                  style={{
                                    width: 120,
                                    height: 120,
                                    objectFit: "cover",
                                    borderRadius: 8,
                                  }}
                                />
                                <button
                                  type="button"
                                  className="btn btn-danger btn-sm position-absolute rounded-circle"
                                  style={{
                                    top: 5,
                                    right: 5,
                                    width: 30,
                                    height: 30,
                                  }}
                                  onClick={() => removeVariantImage(idx, i)}
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <hr className="my-5" />

                  {/* FLASH SALE */}
                  <h5 className="text-danger mb-4">Flash Sale</h5>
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
                              flashSale: {
                                ...p.flashSale,
                                isActive: e.target.checked,
                              },
                            }))
                          }
                        />
                        <label className="form-check-label">
                          Kích hoạt Flash Sale
                        </label>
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
                                flashSale: {
                                  ...p.flashSale,
                                  discountPercent: Number(e.target.value),
                                },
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
                                flashSale: {
                                  ...p.flashSale,
                                  endTime: e.target.value,
                                },
                              }))
                            }
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="custom-modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary px-5"
                    onClick={closeModal}
                    disabled={submitting}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="btn btn-danger px-5 font-weight-bold"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Đang lưu..."
                      : modalMode === "create"
                      ? "Tạo sản phẩm"
                      : "Cập nhật"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <style jsx>{`
          .custom-modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.75);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1050;
            padding: 20px;
          }
          .custom-modal {
            background: white;
            border-radius: 16px;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.3);
            max-height: 95vh;
            width: 95%;
            max-width: 1700px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }
          .custom-modal-header {
            padding: 1.5rem 2rem;
            background: #007bff;
            color: white;
            border-radius: 16px 16px 0 0;
            flex-shrink: 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .custom-modal-body {
            padding: 2rem;
            overflow-y: auto;
            flex: 1;
          }
          .custom-modal-footer {
            padding: 1.5rem 2rem;
            background: white;
            border-top: 1px solid #dee2e6;
            display: flex;
            justify-content: flex-end;
            gap: 1rem;
            box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.08);
          }
          .cursor-pointer {
            cursor: pointer;
          }
          .transition-all {
            transition: all 0.2s;
          }
          .ring-3 {
            box-shadow: 0 0 0 3px;
          }
          .fa-rotate-180 {
            transform: rotate(180deg);
          }
        `}</style>
      </div>
    </div>
  );
}
