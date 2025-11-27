/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
    } catch {
      /* empty */
    }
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

// ==================== MÀU & DÂY APPLE WATCH ====================
const WATCH_COLORS = [
  { name: "Đen", hex: "#1a1a1a" },
  { name: "Trắng", hex: "#f8f8f8" },
  { name: "Xanh Midnight", hex: "#1c2526" },
  { name: "Starlight", hex: "#f2e8d8" },
  { name: "Đỏ (PRODUCT)RED", hex: "#c41e3a" },
  { name: "Tím", hex: "#c7a0ff" },
  { name: "Vàng Gold", hex: "#fad5a5" },
  { name: "Bạc", hex: "#e5e5e5" },
  { name: "Titan tự nhiên", hex: "#a89f94" },
  { name: "Titan đen", hex: "#3c3c44" },
];

const WATCH_BAND_MATERIALS = [
  { value: "", label: "Chọn chất liệu dây..." },
  { value: "Fluoroelastomer", label: "Fluoroelastomer (Cao su cao cấp)" },
  { value: "Milanese Loop", label: "Milanese Loop (Thép không gỉ)" },
  { value: "Leather", label: "Da thật" },
  { value: "Stainless Steel", label: "Thép không gỉ" },
  { value: "Nylon", label: "Nylon (Vải dệt)" },
  { value: "Sport Loop", label: "Sport Loop" },
  { value: "Solo Loop", label: "Solo Loop" },
  { value: "Braided Solo Loop", label: "Braided Solo Loop" },
  { value: "Hermès Leather", label: "Hermès Leather" },
  { value: "other", label: "Khác (tự nhập)" },
];

const STORAGE_OPTIONS = ["128GB", "256GB", "512GB", "1TB", "2TB", "4TB", "8TB"];
const MONITOR_SIZES = [
  '24"',
  '27"',
  '32"',
  '34"',
  "Studio Display",
  "Pro Display XDR",
];

// ==================== CẤU HÌNH SPEC ====================
const SPEC_CONFIG = {
  phone: {
    label: "Điện thoại / Tablet / Laptop",
    fields: [
      { key: "screen", label: "Màn hình" },
      { key: "chipset", label: "Chip" },
      { key: "battery", label: "Pin" },
      { key: "camera", label: "Camera" },
      { key: "charging", label: "Sạc" },
      { key: "os", label: "Hệ điều hành" },
    ],
  },
  watch: {
    label: "Apple Watch",
    fields: [
      { key: "watchChipset", label: "Chip xử lý" },
      { key: "watchDisplay", label: "Màn hình" },
      { key: "watchConnectivity", label: "Kết nối", type: "array" },
      {
        key: "watchCaseMaterial",
        label: "Chất liệu vỏ (các tùy chọn)",
        type: "array",
      },
    ],
  },
  pencil: {
    label: "Apple Pencil",
    fields: [
      { key: "pencilVersion", label: "Phiên bản" },
      { key: "pencilCompatibility", label: "Tương thích iPad", type: "array" },
      { key: "pencilFeatures", label: "Tính năng nổi bật", type: "array" },
    ],
  },
  macmini: {
    label: "Mac Mini / MacBook / iMac",
    fields: [
      { key: "macChip", label: "Chip" },
      { key: "macRAM", label: "RAM", type: "array" },
      { key: "macSSD", label: "Ổ cứng", type: "array" },
      { key: "macPorts", label: "Cổng kết nối", type: "array" },
      { key: "macGPU", label: "GPU" },
    ],
  },
  monitor: {
    label: "Màn hình (Monitor)",
    fields: [
      { key: "monitorSize", label: "Kích thước", type: "array" },
      { key: "monitorResolution", label: "Độ phân giải", type: "array" },
      { key: "monitorRefreshRate", label: "Tần số quét", type: "array" },
      { key: "monitorPanel", label: "Tấm nền", type: "array" },
      { key: "monitorBrightness", label: "Độ sáng" },
      { key: "monitorPorts", label: "Cổng kết nối", type: "array" },
    ],
  },
  airpods: {
    label: "AirPods / Tai nghe",
    fields: [
      { key: "airpodsModel", label: "Model" },
      { key: "airpodsChip", label: "Chip" },
      { key: "airpodsFeatures", label: "Tính năng", type: "array" },
      { key: "airpodsColors", label: "Màu sắc", type: "array" },
      { key: "airpodsCaseType", label: "Hộp sạc", type: "array" },
    ],
  },
};

const getSpecType = (slug = "") => {
  const s = (slug || "").toLowerCase();
  if (s.includes("watch") || s.includes("dong-ho")) return "watch";
  if (s.includes("pencil") || s.includes("but")) return "pencil";
  if (
    s.includes("mac-mini") ||
    s.includes("macmini") ||
    s.includes("macbook") ||
    s.includes("imac")
  )
    return "macmini";
  if (s.includes("man-hinh") || s.includes("monitor") || s.includes("display"))
    return "monitor";
  if (s.includes("airpods") || s.includes("tai-nghe")) return "airpods";
  return "phone";
};

const emptyForm = {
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
  const [form, setForm] = useState(emptyForm);
  const [mainImageFile, setMainImageFile] = useState(null);
  const [variantNewImages, setVariantNewImages] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);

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

  const specType = useMemo(
    () => getSpecType(currentCategory?.slug),
    [currentCategory]
  );
  const specFields = SPEC_CONFIG[specType]?.fields || SPEC_CONFIG.phone.fields;
  const isWatch = specType === "watch";
  const isPhone = specType === "phone" || specType === "macmini";
  const isMonitor = specType === "monitor";
  const isAirpods = specType === "airpods";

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
    const now = Date.now();
    const flashActive =
      product.flashSale?.isActive &&
      product.flashSale.endTime &&
      new Date(product.flashSale.endTime) > now;
    const flashDiscount = flashActive
      ? product.flashSale.discountPercent || 0
      : 0;

    if (variants.length === 0) {
      const price = Number(String(product.basePrice).replace(/\D/g, "")) || 0; // FIX parse string formatted
      const final =
        flashDiscount > 0 ? price * (1 - flashDiscount / 100) : price;
      return currencyVN(Math.round(final));
    }

    const prices = variants
      .map((v) => {
        const price = Number(String(v.price).replace(/\D/g, "")) || 0; // FIX parse string formatted
        const vDiscount = Number(v.discountPercent) || 0;
        const totalDiscount = Math.min(100, flashDiscount + vDiscount);
        return Math.round(price * (1 - totalDiscount / 100));
      })
      .filter((p) => p > 0);

    if (prices.length === 0)
      return currencyVN(
        Number(String(product.basePrice).replace(/\D/g, "")) || 0
      );
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? currencyVN(min)
      : `${currencyVN(min)} → ${currencyVN(max)}`;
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

  // ==================== OPEN EDIT – ĐÃ FIX 100% ====================
  const openEdit = (item) => {
    const p = item._raw;
    setModalMode("edit");
    setEditingId(item.id);

    const mainImg = p.images?.[0]
      ? [`http://localhost:5000${p.images[0]}`]
      : [];

    const formattedVariants = (p.variants || []).map((v) => {
      const a = v.attributes || {};

      let watchColor = "";
      let customWatchColor = "";
      if (a.watchColor && !WATCH_COLORS.some((c) => c.name === a.watchColor)) {
        watchColor = "other";
        customWatchColor = a.watchColor;
      } else {
        watchColor = a.watchColor || "";
      }

      let watchBandMaterial = a.watchBandMaterial || "";
      let customBandMaterial = "";
      if (
        watchBandMaterial &&
        !WATCH_BAND_MATERIALS.some((m) => m.value === watchBandMaterial)
      ) {
        customBandMaterial = watchBandMaterial;
        watchBandMaterial = "other";
      }

      const priceValue =
        typeof v.price === "string"
          ? Number(v.price.replace(/[^\d]/g, ""))
          : v.price;

      return {
        color: a.color || "",
        storage: a.storage || "",
        airpodsColor: a.airpodsColor || "",
        monitorSize: a.monitorSize || "",
        watchColor,
        customWatchColor,
        watchCaseSize: a.watchCaseSize || "",
        watchBandSize: a.watchBandSize || "",
        watchBandMaterial,
        customBandMaterial,
        watchCaseMaterial: a.watchCaseMaterial || "",
        price: priceValue || "",
        stock: v.stock || 0,
        discountPercent: v.discountPercent || 0,
        images: (v.images || [])
          .slice(0, 4)
          .map((img) => `http://localhost:5000${img}`),
      };
    });

    const specs = {};
    specFields.forEach((field) => {
      const key = field.key;
      const value = p.specifications?.[key];
      if (field.type === "array") {
        specs[key] = Array.isArray(value)
          ? value
          : typeof value === "string"
          ? value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
      } else {
        specs[key] = typeof value === "string" ? value : value || "";
      }
    });

    const flashEndTime = p.flashSale?.endTime
      ? new Date(p.flashSale.endTime).toISOString().slice(0, 16)
      : "";

    setForm({
      name: p.name || "",
      slug: p.slug || generateSlug(p.name || ""),
      basePrice: Number(p.basePrice.replace(/[^\d]/g, "")) || "",
      shortDescription: p.shortDescription || "",
      description: p.description || "",
      images: mainImg,
      specifications: specs,
      variants:
        formattedVariants.length > 0
          ? formattedVariants
          : [
              {
                price: "",
                stock: 0,
                discountPercent: 0,
                images: [],
                color: "",
                storage: "",
                airpodsColor: "",
                monitorSize: "",
                watchColor: "",
                customWatchColor: "",
                watchCaseSize: "",
                watchBandSize: "",
                watchBandMaterial: "",
                customBandMaterial: "",
                watchCaseMaterial: "",
              },
            ],
      metaTitle: p.metaTitle || p.name || "",
      metaDescription: p.metaDescription || p.shortDescription || "",
      flashSale: {
        isActive: !!p.flashSale?.isActive,
        discountPercent: p.flashSale?.discountPercent || 0,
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
    setForm({ ...emptyForm, specifications: {} });
    setMainImageFile(null);
    setVariantNewImages({});
    setShowModal(true);
  };

  const closeModal = () => {
    if (submitting) return;
    if (form.images.length > 0 && mainImageFile)
      URL.revokeObjectURL(form.images[0]);
    Object.values(variantNewImages).forEach((item) =>
      item?.previews?.forEach((url) => URL.revokeObjectURL(url))
    );
    setShowModal(false);
    setForm(emptyForm);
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
    const currentCount = form.variants[idx]?.images?.length || 0;
    if (currentCount >= 4) {
      alert("Đã đủ 4 ảnh!");
      e.target.value = "";
      return;
    }
    const remaining = 4 - currentCount;
    if (files.length > remaining) {
      alert(`Chỉ còn ${remaining} vị trí.`);
      e.target.value = "";
      return;
    }
    const previews = files.map((f) => URL.createObjectURL(f));
    setVariantNewImages((prev) => ({
      ...prev,
      [idx]: {
        files: [...(prev[idx]?.files || []), ...files],
        previews: [...(prev[idx]?.previews || []), ...previews],
      },
    }));
    setForm((p) => {
      const v = [...p.variants];
      v[idx].images = [...(v[idx].images || []), ...previews].slice(0, 4);
      return { ...p, variants: v };
    });
    e.target.value = "";
  };

  const removeVariantImage = (variantIdx, imageIdx) => {
    const currentImages = form.variants[variantIdx].images || [];
    const newImagesCount = variantNewImages[variantIdx]?.previews?.length || 0;
    const isNewImage = imageIdx >= currentImages.length - newImagesCount;

    if (isNewImage) {
      const realIdx = imageIdx - (currentImages.length - newImagesCount);
      const urlToRevoke = variantNewImages[variantIdx]?.previews?.[realIdx];
      if (urlToRevoke) URL.revokeObjectURL(urlToRevoke);
    }

    setForm((p) => {
      const v = [...p.variants];
      v[variantIdx].images = v[variantIdx].images.filter(
        (_, i) => i !== imageIdx
      );
      return { ...p, variants: v };
    });

    if (isNewImage) {
      setVariantNewImages((prev) => {
        const data = prev[variantIdx];
        if (!data) return prev;
        const realIdx = imageIdx - (currentImages.length - newImagesCount);
        const newFiles = data.files.filter((_, i) => i !== realIdx);
        const newPreviews = data.previews.filter((_, i) => i !== realIdx);
        if (newFiles.length === 0) {
          const copy = { ...prev };
          delete copy[variantIdx];
          return copy;
        }
        return {
          ...prev,
          [variantIdx]: { files: newFiles, previews: newPreviews },
        };
      });
    }
  };

  const addVariant = () =>
    setForm((p) => ({
      ...p,
      variants: [
        ...p.variants,
        {
          price: "",
          stock: 0,
          discountPercent: 0,
          images: [],
          color: "",
          storage: "",
          airpodsColor: "",
          monitorSize: "",
          watchColor: "",
          customWatchColor: "",
          watchCaseSize: "",
          watchBandSize: "",
          watchBandMaterial: "",
          customBandMaterial: "",
          watchCaseMaterial: "",
        },
      ],
    }));

  const updateVariant = (idx, field, value) => {
    setForm((p) => {
      const v = [...p.variants];
      if (field === "watchBandMaterial" && value === "other") {
        v[idx].watchBandMaterial = "other";
        v[idx].customBandMaterial = "";
      } else if (field === "customBandMaterial") {
        v[idx].customBandMaterial = value;
      } else if (field === "watchColor" && value === "other") {
        v[idx].watchColor = "other";
        v[idx].customWatchColor = "";
      } else if (field === "customWatchColor") {
        v[idx].customWatchColor = value;
      } else {
        v[idx][field] = value;
      }
      return { ...p, variants: v };
    });
  };

  const deleteVariant = (idx) =>
    setForm((p) => ({
      ...p,
      variants: p.variants.filter((_, i) => i !== idx),
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Nhập tên sản phẩm!");
    if (!form.basePrice || Number(form.basePrice) <= 0)
      return alert("Giá cơ bản phải > 0!");
    if (form.variants.length === 0) return alert("Cần ít nhất 1 phiên bản!");
    if (form.variants.some((v) => !v.price || Number(v.price) <= 0))
      return alert("Tất cả phiên bản phải có giá hợp lệ!");

    setSubmitting(true);
    const formData = new FormData();
    formData.append("name", form.name.trim());
    formData.append("slug", form.slug.trim() || generateSlug(form.name));
    formData.append("basePrice", Number(form.basePrice));
    formData.append("shortDescription", form.shortDescription || "");
    formData.append("description", form.description || "");
    formData.append("category", currentCategory._id);
    formData.append("metaTitle", form.metaTitle || form.name);
    formData.append(
      "metaDescription",
      form.metaDescription || form.shortDescription
    );
    formData.append("specifications", JSON.stringify(form.specifications));

    if (form.flashSale?.isActive) {
      formData.append("flashSale[isActive]", "true");
      formData.append(
        "flashSale[discountPercent]",
        form.flashSale.discountPercent || 0
      );
      formData.append("flashSale[endTime]", form.flashSale.endTime || "");
    }

    if (mainImageFile) formData.append("images", mainImageFile);

    formData.append(
      "variants",
      JSON.stringify(
        form.variants.map((v) => ({
          attributes: {
            color: v.color || "",
            storage: v.storage || "",
            airpodsColor: v.airpodsColor || "",
            monitorSize: v.monitorSize || "",
            watchColor:
              v.watchColor === "other"
                ? v.customWatchColor?.trim() || "Màu tùy chỉnh"
                : v.watchColor || "",
            watchCaseSize: v.watchCaseSize || "",
            watchBandSize: v.watchBandSize || "",
            watchBandMaterial:
              v.watchBandMaterial === "other"
                ? v.customBandMaterial?.trim() || "Dây tùy chỉnh"
                : v.watchBandMaterial || "",
            watchCaseMaterial: v.watchCaseMaterial || "",
          },
          price: Number(v.price),
          stock: Number(v.stock || 0),
          discountPercent: Number(v.discountPercent || 0),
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
      const json = await res.json();
      if (!res.ok) throw new Error(json.message || "Lỗi server");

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

  return (
    <div id="page-top">
      <div id="wrapper">
        {/* Sidebar */}
        {/* <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
          <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
            <div className="sidebar-brand-text mx-3">TÁO SHOP <sup>Admin</sup></div>
          </Link>
          <hr className="sidebar-divider my-0" />
          <li className="nav-item active"><Link className="nav-link" to="/admin">Dashboard</Link></li>
          <hr className="sidebar-divider" />
          <div className="sidebar-heading">Quản lý</div>
          <li className={`nav-item ${openProducts ? "active" : ""}`}>
            <a className="nav-link collapsed" href="#" onClick={(e) => { e.preventDefault(); setOpenProducts(!openProducts); }}>
              <span>Sản phẩm</span>
            </a>
            <div className={`collapse ${openProducts ? "show" : ""}`}>
              <div className="bg-white py-2 collapse-inner rounded">
                <h6 className="collapse-header">Danh mục:</h6>
                {allCategories.map(cat => (
                  <Link key={cat._id} to={`/admin/products/${cat.slug || cat._id}`}
                    className={`collapse-item ${categorySlug && (cat.slug === categorySlug || String(cat._id) === categorySlug) ? "active" : ""}`}>
                    {cat.category_name}
                  </Link>
                ))}
              </div>
            </div>
          </li>
        </ul> */}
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
                  Quản lý {title}
                  {currentCategory && ` - ${currentCategory.category_name}`}
                </h1>
                <button className=" btn-primary" onClick={openCreate}>
                  Thêm sản phẩm
                </button>
              </div>

              <div className="card shadow mb-4">
                <div className="card-body">
                  <div className="table-responsive">
                    <table className="table table-bordered table-hover">
                      <thead className="thead-light">
                        <tr>
                          <th width="80" className="text-center">
                            Ảnh
                          </th>
                          <th>Tên sản phẩm</th>
                          <th width="160" className="text-center">
                            Giá niêm yết{" "}
                            <small className="d-block text-muted font-weight-normal">
                              basePrice (gốc)
                            </small>
                          </th>
                          <th width="220" className="text-center">
                            Giá bán hiện tại{" "}
                            <small className="d-block text-muted font-weight-normal">
                              Sau giảm giá & Flash Sale
                            </small>
                          </th>
                          <th width="100" className="text-center">
                            Tồn kho
                          </th>
                          <th width="180" className="text-center">
                            Hành động
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.length === 0 ? (
                          <tr>
                            <td
                              colSpan="6"
                              className="text-center py-5 text-muted"
                            >
                              <i className="fas fa-inbox fa-3x mb-3"></i>
                              <br />
                              Không có sản phẩm nào trong danh mục này
                            </td>
                          </tr>
                        ) : (
                          filteredProducts.map((p) => (
                            <tr key={p.id} className="align-middle">
                              <td className="text-center">
                                <img
                                  src={p.imageDataUrl}
                                  alt={p.name}
                                  style={{
                                    width: 60,
                                    height: 60,
                                    objectFit: "cover",
                                    borderRadius: 10,
                                    border: "2px solid #eee",
                                  }}
                                />
                              </td>
                              <td>
                                <strong>{p.name}</strong>
                                {p._raw.flashSale?.isActive &&
                                  new Date(p._raw.flashSale.endTime) >
                                    new Date() && (
                                    <span className="badge badge-danger ml-2">
                                      Flash Sale
                                    </span>
                                  )}
                              </td>
                              <td className="text-center font-weight-bold text-secondary">
                                {currencyVN(
                                  Number(
                                    String(p._raw.basePrice).replace(
                                      /[^\d]/g,
                                      ""
                                    )
                                  )
                                )}
                              </td>
                              <td
                                className="text-center text-danger font-weight-bold"
                                style={{ fontSize: "1.1em" }}
                              >
                                {getPriceDisplay(p._raw)}
                              </td>
                              <td className="text-center">
                                <span
                                  className={`badge ${
                                    p._raw.totalStock > 10
                                      ? "badge-success"
                                      : p._raw.totalStock > 0
                                      ? "badge-warning"
                                      : "badge-danger"
                                  }`}
                                >
                                  {p._raw.totalStock || 0}
                                </span>
                              </td>
                              <td className="text-center">
                                <button
                                  className="btn btn-sm btn-info mr-2 shadow-sm"
                                  onClick={() => openEdit(p)}
                                >
                                  Sửa
                                </button>
                                <button
                                  className="btn btn-sm btn-danger shadow-sm"
                                  onClick={() => removeProduct(p.id)}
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
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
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
                            e.target.value === "" ? "" : Number(e.target.value),
                        }))
                      }
                      required
                      min="1"
                      placeholder="29990000"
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

                <div className="row mb-4">
                  <div className="col-md-6">
                    <label className="font-weight-bold">Mô tả ngắn</label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={form.shortDescription}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          shortDescription: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="font-weight-bold">
                      Mô tả chi tiết (HTML)
                    </label>
                    <textarea
                      className="form-control"
                      rows="4"
                      value={form.description}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, description: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="font-weight-bold d-block mb-3">
                    Ảnh đại diện (1 ảnh)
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
                        alt="Đại diện"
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
                <hr className="my-5" />

                <h5 className="text-primary mb-4">
                  Thông số kỹ thuật – {SPEC_CONFIG[specType].label}
                </h5>
                <div className="row">
                  {specFields.map((field) => (
                    <div key={field.key} className="col-md-6 mb-3">
                      <label>
                        {field.label}{" "}
                        {field.type === "array"
                          ? "(cách nhau bởi dấu phẩy)"
                          : ""}
                      </label>
                      {field.type === "array" ? (
                        <input
                          className="form-control"
                          value={
                            Array.isArray(form.specifications[field.key])
                              ? form.specifications[field.key].join(", ")
                              : ""
                          }
                          onChange={(e) => {
                            const vals = e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean);
                            setForm((p) => ({
                              ...p,
                              specifications: {
                                ...p.specifications,
                                [field.key]: vals,
                              },
                            }));
                          }}
                          placeholder="VD: WiFi, Bluetooth 5.3, GPS"
                        />
                      ) : (
                        <input
                          className="form-control"
                          value={form.specifications[field.key] || ""}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              specifications: {
                                ...p.specifications,
                                [field.key]: e.target.value,
                              },
                            }))
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
                <hr className="my-5" />

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="text-primary mb-0">Các phiên bản</h5>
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
                    <button
                      type="button"
                      className="btn btn-danger position-absolute"
                      style={{ top: 15, right: 15 }}
                      onClick={() => deleteVariant(idx)}
                    >
                      Xóa
                    </button>
                    <div className="row">
                      {(isPhone || isAirpods) && (
                        <div className="col-md-3">
                          <label className="font-weight-bold">
                            {isAirpods ? "Màu AirPods" : "Màu sắc"}
                          </label>
                          <div className="d-flex flex-wrap gap-2 mb-2">
                            {WATCH_COLORS.map((c) => (
                              <div
                                key={c.name}
                                onClick={() =>
                                  updateVariant(
                                    idx,
                                    isAirpods ? "airpodsColor" : "color",
                                    c.name
                                  )
                                }
                                className={`border rounded px-3 py-2 text-center cursor-pointer small ${
                                  v[isAirpods ? "airpodsColor" : "color"] ===
                                  c.name
                                    ? "bg-primary text-white"
                                    : ""
                                }`}
                                style={{ minWidth: 90 }}
                              >
                                <div
                                  className="rounded-circle mx-auto mb-1"
                                  style={{
                                    width: 26,
                                    height: 26,
                                    backgroundColor: c.hex,
                                  }}
                                />
                                {c.name}
                              </div>
                            ))}
                          </div>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Màu khác..."
                            value={
                              v[isAirpods ? "airpodsColor" : "color"] || ""
                            }
                            onChange={(e) =>
                              updateVariant(
                                idx,
                                isAirpods ? "airpodsColor" : "color",
                                e.target.value
                              )
                            }
                          />
                        </div>
                      )}

                      {isPhone && (
                        <div className="col-md-2">
                          <label>Dung lượng</label>
                          <select
                            className="form-control"
                            value={v.storage || ""}
                            onChange={(e) =>
                              updateVariant(idx, "storage", e.target.value)
                            }
                          >
                            <option value="">Không</option>
                            {STORAGE_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {isWatch && (
                        <>
                          <div className="col-md-3">
                            <label className="font-weight-bold">Màu sắc</label>
                            <div className="d-flex flex-wrap gap-2 mb-2">
                              {WATCH_COLORS.map((c) => (
                                <div
                                  key={c.name}
                                  onClick={() =>
                                    updateVariant(idx, "watchColor", c.name)
                                  }
                                  className={`border rounded px-3 py-2 text-center cursor-pointer small ${
                                    v.watchColor === c.name
                                      ? "bg-primary text-white"
                                      : ""
                                  }`}
                                  style={{ minWidth: 90 }}
                                >
                                  <div
                                    className="rounded-circle mx-auto mb-1"
                                    style={{
                                      width: 26,
                                      height: 26,
                                      backgroundColor: c.hex,
                                    }}
                                  />
                                  {c.name}
                                </div>
                              ))}
                              <div
                                onClick={() =>
                                  updateVariant(idx, "watchColor", "other")
                                }
                                className={`border rounded px-3 py-2 text-center cursor-pointer small ${
                                  v.watchColor === "other"
                                    ? "bg-primary text-white"
                                    : ""
                                }`}
                              >
                                Khác
                              </div>
                            </div>
                            {v.watchColor === "other" && (
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Nhập màu..."
                                value={v.customWatchColor || ""}
                                onChange={(e) =>
                                  updateVariant(
                                    idx,
                                    "customWatchColor",
                                    e.target.value
                                  )
                                }
                              />
                            )}
                          </div>

                          <div className="col-md-2">
                            <label>Kích thước vỏ</label>
                            <select
                              className="form-control"
                              value={v.watchCaseSize || ""}
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "watchCaseSize",
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Chọn</option>
                              <option value="41mm">41mm</option>
                              <option value="45mm">45mm</option>
                              <option value="49mm">49mm</option>
                            </select>
                          </div>

                          <div className="col-md-2">
                            <label>Kích thước dây</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="VD: S/M, M/L"
                              value={v.watchBandSize || ""}
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "watchBandSize",
                                  e.target.value
                                )
                              }
                            />
                          </div>

                          <div className="col-md-3">
                            <label>Chất liệu dây</label>
                            <select
                              className="form-control"
                              value={v.watchBandMaterial || ""}
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "watchBandMaterial",
                                  e.target.value
                                )
                              }
                            >
                              {WATCH_BAND_MATERIALS.map((m) => (
                                <option key={m.value} value={m.value}>
                                  {m.label}
                                </option>
                              ))}
                            </select>
                            {v.watchBandMaterial === "other" && (
                              <input
                                type="text"
                                className="form-control mt-2"
                                placeholder="Nhập chất liệu..."
                                value={v.customBandMaterial || ""}
                                onChange={(e) =>
                                  updateVariant(
                                    idx,
                                    "customBandMaterial",
                                    e.target.value
                                  )
                                }
                                autoFocus
                              />
                            )}
                          </div>

                          <div className="col-md-2">
                            <label>Chất liệu vỏ</label>
                            <select
                              className="form-control"
                              value={v.watchCaseMaterial || ""}
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "watchCaseMaterial",
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Chọn</option>
                              <option value="Nhôm">Nhôm</option>
                              <option value="Thép không gỉ">
                                Thép không gỉ
                              </option>
                              <option value="Titan">Titan</option>
                            </select>
                          </div>
                        </>
                      )}

                      {isMonitor && (
                        <div className="col-md-3">
                          <label>Kích thước màn hình</label>
                          <select
                            className="form-control"
                            value={v.monitorSize || ""}
                            onChange={(e) =>
                              updateVariant(idx, "monitorSize", e.target.value)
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
                              placeholder="VD: 34 inch"
                              onChange={(e) =>
                                updateVariant(
                                  idx,
                                  "monitorSize",
                                  e.target.value
                                )
                              }
                            />
                          )}
                        </div>
                      )}

                      <div className="col-md-2">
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
                      <div className="col-md-1">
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
                      <div className="col-md-1">
                        <label>Kho</label>
                        <input
                          type="number"
                          min="0"
                          className="form-control"
                          value={v.stock || 0}
                          onChange={(e) =>
                            updateVariant(
                              idx,
                              "stock",
                              Number(e.target.value) || 0
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="font-weight-bold d-block">
                        Ảnh phiên bản (tối đa 4){" "}
                        <span className="text-danger ml-2">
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
      `}</style>
    </div>
  );
}
