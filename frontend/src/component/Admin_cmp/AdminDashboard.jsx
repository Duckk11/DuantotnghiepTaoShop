// frontend/src/component/Admin_cmp/AdminDashboard.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

// Format giá tiền VNĐ
const currencyVN = (n) => {
  const num = Number(n) || 0;
  return num.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
};

// Format số với dấu phẩy (ví dụ: 1234567 -> "1.234.567")
const formatNumber = (n) => {
  const num = Number(n) || 0;
  return num.toLocaleString("vi-VN");
};

export default function AdminDashboard() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [openProductMenu, setOpenProductMenu] = useState(true); // mở sẵn
  const [allCategories, setAllCategories] = useState([]);
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  // Helper: map category slug/name to admin route
  const getCategoryRoute = (category) => {
    const slug = (category.slug || "").toLowerCase();
    const name = (category.category_name || "").toLowerCase();

    if (slug.includes("iphone") || name.includes("iphone")) return "/admin/iphone";
    if (slug.includes("macbook") || name.includes("macbook")) return "/admin/macbook";
    if (slug.includes("phukien") || slug.includes("phu-kien") || name.includes("phụ kiện") || name.includes("phukien")) return "/admin/phukien";
    if (slug.includes("ipad") || name.includes("ipad")) return "/admin/ipad";
    if (slug.includes("applewatch") || slug.includes("apple-watch") || name.includes("apple watch")) return "/admin/applewatch";
    if (slug.includes("airpods") || slug.includes("air-pods") || name.includes("airpods")) return "/admin/airpods";
    if (slug.includes("manhinh") || slug.includes("man-hinh") || name.includes("màn hình") || name.includes("manhinh")) return "/admin/manhinh";

    // fallback
    return `/admin/${slug || (category._id || category.id)}`;
  };

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/categories");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const cats = Array.isArray(json?.data) ? json.data : json || [];
        setAllCategories(cats);
      } catch (err) {
        console.error("Fetch categories error:", err);
      }
    };
    fetchCategories();
  }, []);

  // demo KPI values (bạn thay bằng data backend khi có)
  const kpis = [
    { color: "primary", title: "DOANH THU HÔM QUA", value: 0, icon: "fa-wallet" },
    { color: "success", title: "DOANH THU (HÔM NAY)", value: 0, icon: "fa-calendar-day" },
    { color: "info", title: "SỐ LƯỢNG KHÁCH HÀNG", value: 12, icon: "fa-users" },
    { color: "warning", title: "ĐƠN HÀNG CHƯA GIAO", value: 3, icon: "fa-shipping-fast" },
  ];

  return (
    <div id="page-top">
      <div id="wrapper">
        {/* ============ SIDEBAR ============ */}
        <ul className="navbar-nav bg-gradient-primary sidebar sidebar-dark accordion" id="accordionSidebar">
          {/* Brand */}
          <Link className="sidebar-brand d-flex align-items-center justify-content-center" to="/admin">
            <div className="sidebar-brand-icon rotate-n-15">
              <i className="fas fa-laugh-wink"></i>
            </div>
            <div className="sidebar-brand-text mx-3">TÁOSHOP</div>
          </Link>

          <hr className="sidebar-divider my-0" />

          <li className="nav-item active">
            <Link className="nav-link" to="/admin">
              <i className="fas fa-fw fa-tachometer-alt"></i>
              <span>Dashboard</span>
            </Link>
          </li>

          <hr className="sidebar-divider" />
          <div className="sidebar-heading">THÔNG TIN</div>

          <li className="nav-item">
            <Link className="nav-link" to="/admin/user"><i className="fas fa-user"></i><span> Cá Nhân</span></Link>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#"><i className="fas fa-cog"></i><span> Cài Đặt Cá Nhân</span></a>
          </li>

          <hr className="sidebar-divider" />
          <div className="sidebar-heading">QUẢN LÝ</div>

          {/* Sản phẩm */}
          <li className={`nav-item ${openProductMenu ? "active" : ""}`}>
            <a
              className={`nav-link ${openProductMenu ? "" : "collapsed"}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setOpenProductMenu(s => !s); }}
              data-toggle="collapse"
              data-target="#collapseProducts"
              aria-expanded={openProductMenu ? "true" : "false"}
              aria-controls="collapseProducts"
            >
              <i className="fas fa-box-open"></i>
              <span> Sản phẩm</span>
            </a>
            <div id="collapseProducts" className={`collapse ${openProductMenu ? "show" : ""}`} data-parent="#accordionSidebar">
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
            <Link className="nav-link" to="/admin/user"><i className="fas fa-users"></i><span> Người Dùng</span></Link>
          </li>

          <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-newspaper"></i><span> Tin Tức</span></a></li>
          <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-user"></i><span> Khách Hàng</span></a></li>
          <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-shopping-cart"></i><span> Đơn Hàng</span></a></li>

          <hr className="sidebar-divider d-none d-md-block" />
        </ul>

        {/* ============ CONTENT ============ */}
        <div id="content-wrapper" className="d-flex flex-column">
          <div id="content">
            {/* Topbar */}
            <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow">
              <form className="d-none d-sm-inline-block form-inline mr-auto ml-md-3 my-2 my-md-0 mw-100 navbar-search">
                <div className="input-group">
                  <input type="text" className="form-control bg-light border-0 small" placeholder="Tìm kiếm..." />
                  <div className="input-group-append">
                    <button className="btn btn-primary" type="button"><i className="fas fa-search fa-sm"></i></button>
                  </div>
                </div>
              </form>

              <ul className="navbar-nav ml-auto">
                <li className="nav-item dropdown no-arrow">
                  <button
                    className="nav-link dropdown-toggle btn btn-link"
                    onClick={() => setShowUserMenu(s => !s)}
                    id="userDropdown"
                    style={{ textDecoration: "none" }}
                  >
                    <span className="mr-2 d-none d-lg-inline text-gray-600 small">Cao Đức Quý</span>
                    <img className="img-profile rounded-circle" src="img/undraw_profile.svg" alt="profile" />
                  </button>
                  {showUserMenu && (
                    <div className="dropdown-menu dropdown-menu-right shadow animated--grow-in show">
                      <a className="dropdown-item" href="#"><i className="fas fa-user fa-sm fa-fw mr-2 text-gray-400"></i> Cá Nhân</a>
                      <a className="dropdown-item" href="#"><i className="fas fa-cogs fa-sm fa-fw mr-2 text-gray-400"></i> Cài Đặt Cá Nhân</a>
                      <div className="dropdown-divider"></div>
                      <a className="dropdown-item text-danger" href="#"><i className="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i> Đăng Xuất</a>
                    </div>
                  )}
                </li>
              </ul>
            </nav>

            {/* Container */}
            <div className="container-fluid">
              {/* ===== 4 KPI: căn hình, chữ gọn, đẹp ===== */}
              <div className="row">
                {kpis.map((card, i) => (
                  <div key={i} className="col-xl-3 col-md-6 mb-4">
                    <div className={`card kpi-card border-left-${card.color} shadow h-100`}>
                      <div className="card-body d-flex align-items-center justify-content-between">
                        <div className="kpi-copy flex-grow-1">
                          <div className={`kpi-title text-${card.color}`}>
                            <i className={`fas ${card.icon} mr-2`}></i>
                            {card.title}
                          </div>
                          <div className="kpi-value">{card.title.includes("DOANH THU") ? currencyVN(card.value) : formatNumber(card.value)}</div>
                        </div>
                        <div className="kpi-icon">
                          <i className={`fas ${card.icon}`}></i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ===== small filter card ===== */}
              <div className="card shadow-sm mb-4 filter-card">
                <div className="card-body py-3 d-flex align-items-center justify-content-between flex-wrap">
                  <div className="d-flex align-items-center mb-2 mb-md-0">
                    <i className="fas fa-filter text-primary mr-2"></i>
                    <span className="text-muted small font-weight-600">Bộ lọc:</span>
                  </div>
                  <div className="d-flex align-items-center flex-wrap gap-2">
                    <div className="input-group input-group-sm w-auto">
                      <div className="input-group-prepend">
                        <span className="input-group-text bg-light border-0 text-muted">
                          <i className="fas fa-calendar-alt"></i>
                        </span>
                      </div>
                      <select className="form-control bg-light border-0">
                        <option>12 tháng</option>
                        <option>6 tháng</option>
                        <option>30 ngày</option>
                        <option>7 ngày</option>
                      </select>
                    </div>

                    <div className="input-group input-group-sm w-auto">
                      <div className="input-group-prepend">
                        <span className="input-group-text bg-light border-0 text-muted">
                          <i className="fas fa-mobile-alt"></i>
                        </span>
                      </div>
                      <select className="form-control bg-light border-0">
                        <option>Tất cả</option>
                        <option>iPhone</option>
                        <option>MacBook</option>
                        <option>Phụ kiện</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== Main content (charts / lists) ===== */}
              <div className="row">
                <div className="col-xl-8 col-lg-7">
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3 d-flex justify-content-between align-items-center">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-chart-line mr-2"></i>
                        Tổng quan tuần này
                      </h6>
                      <span className="text-xs text-muted">
                        <i className="fas fa-clock mr-1"></i>
                        Cập nhật 5 phút trước
                      </span>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        {[
                          { label:"Doanh thu", value:24490000, isCurrency:true, percent:68, bar:"primary", trend:"+12% so với tuần trước", trendClass:"text-success", icon:"fa-coins" },
                          { label:"Đơn hàng", value:138, isCurrency:false, percent:56, bar:"success", trend:"+6% so với tuần trước", trendClass:"text-success", icon:"fa-shopping-bag" },
                          { label:"Tỉ lệ chuyển đổi", value:"3.4%", isCurrency:false, percent:34, bar:"info", trend:"-0.4% so với tuần trước", trendClass:"text-danger", icon:"fa-random" },
                        ].map((m,i)=>(
                          <div key={i} className="col-md-4 mb-3">
                            <div className="border rounded p-3 h-100 soft-card">
                              <div className="d-flex align-items-center mb-2">
                                <div className="kpi-mini-icon mr-2"><i className={`fas ${m.icon}`}></i></div>
                                <div className="text-xs text-muted font-weight-600">{m.label}</div>
                              </div>
                              <div className="h5 mb-2 font-weight-bold text-gray-800">
                                {m.isCurrency ? currencyVN(m.value) : (typeof m.value === "number" ? formatNumber(m.value) : m.value)}
                              </div>
                              <div className="progress" style={{height: 8, borderRadius: 10}}>
                                <div className={`progress-bar bg-${m.bar}`} style={{width: `${m.percent}%`, borderRadius: 10}}/>
                              </div>
                              <div className={`text-xs mt-2 ${m.trendClass} font-weight-600`}>
                                {m.trend.startsWith("+") ? <i className="fas fa-arrow-up mr-1"></i> : <i className="fas fa-arrow-down mr-1"></i>}
                                {m.trend}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3 d-flex justify-content-between align-items-center">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-history mr-2"></i>
                        Hoạt động gần đây
                      </h6>
                      <a className="text-xs text-primary" href="#" style={{textDecoration: 'none'}}>
                        Xem tất cả <i className="fas fa-arrow-right ml-1"></i>
                      </a>
                    </div>
                    <div className="card-body">
                      {[{ dot:"primary", title:"Đơn #DH-1246", desc:"Khách hàng Nguyễn Duy Cung đã thanh toán", time:"2 phút trước" },
                        { dot:"success", title:"Nhập kho", desc:"Nhập thêm 50 chiếc iPhone 15 Pro Max", time:"28 phút trước" },
                        { dot:"info", title:"Tạo tài khoản", desc:"Khách hàng Trần Hải đăng ký mới", time:"1 giờ trước" },
                        { dot:"warning", title:"Đơn chờ giao", desc:"Còn 3 đơn đang chờ giao", time:"Hôm nay 10:12" }].map((t, i)=>(
                        <div key={i} className="timeline-item">
                          <div className={`timeline-dot bg-${t.dot}`}></div>
                          <div className="timeline-content">
                            <div className="font-weight-semibold">{t.title}</div>
                            <div className="text-xs text-muted">{t.desc}</div>
                            <div className="text-xxs text-muted mt-1">{t.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-xl-4 col-lg-5">
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-pie-chart mr-2"></i>
                        Tỉ trọng danh mục
                      </h6>
                    </div>
                    <div className="card-body">
                      {[{ name:"iPhone", pct:62, bar:"primary" },{ name:"MacBook", pct:26, bar:"success" },{ name:"Phụ kiện", pct:12, bar:"info" }].map((c,i)=>(
                        <div key={i} className="mb-3">
                          <div className="d-flex justify-content-between mb-1">
                            <span className="small">{c.name}</span>
                            <span className="small font-weight-bold">{c.pct}%</span>
                          </div>
                          <div className="progress" style={{height: 8}}>
                            <div className={`progress-bar bg-${c.bar}`} style={{width: `${c.pct}%`}}/>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3">
                      <h6 className="m-0 font-weight-bold text-primary">
                        <i className="fas fa-trophy mr-2"></i>
                        Top sản phẩm hôm nay
                      </h6>
                    </div>
                    <div className="list-group list-group-flush">
                      {[ {name:"iPhone 15 Pro Max 256GB", sold: 32}, {name:'MacBook Pro 14" M3', sold: 18}, {name:"AirPods Pro USB-C", sold: 15}, {name:"Apple Watch Ultra 2", sold: 12}].map((p, idx)=>(
                        <div key={idx} className="list-group-item d-flex align-items-center justify-content-between soft-row">
                          <div className="d-flex align-items-center">
                            <div className="rounded-circle badge-avatar mr-3">{p.name.slice(0,2).toUpperCase()}</div>
                            <div className="small">{p.name}</div>
                          </div>
                          <span className="badge badge-light">Đã bán: <b>{p.sold}</b></span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center small text-muted mt-4 mb-2">Copyright © TáoShop 2025</div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== CSS tinh chỉnh tổng thể ===== */}
      <style>{`
        .kpi-card { border-radius: 16px; transition: all .3s; border-left-width: 4px !important; }
        .kpi-title { font-size: .75rem; text-transform: uppercase; font-weight:600; }
        .kpi-value { font-size: 1.4rem; font-weight:700; color:#1f2937; }
        .nice-card { border-radius: 12px; border:none; overflow:hidden; }
        .soft-card { border: 1.5px solid rgba(0,0,0,.06); border-radius: 12px; }
        .timeline-item { position: relative; padding-left: 32px; margin-bottom: 16px; }
        .timeline-dot { position:absolute; left:8px; top:8px; width:12px; height:12px; border-radius:50%; }
        .timeline-item::after { content: ""; position:absolute; left:13px; top:20px; bottom:-12px; width:2px; background: rgba(0,0,0,.06); }
        .badge-avatar { width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;font-weight:700; }
        .filter-card { border-radius:12px; border: 1px solid rgba(0,0,0,.05); background:#fff; }
      `}</style>
    </div>
  );
}
