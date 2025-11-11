// src/component/Admin_cmp/AdminDashboard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

import "../../assets/css/sb-admin-2.css";
import "../../assets/css/sb-admin-2.min.css";

export default function AdminDashboard() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [openProductMenu, setOpenProductMenu] = useState(true); // mở sẵn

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
            <a className="nav-link" href="#"><i className="fas fa-user"></i><span> Cá Nhân</span></a>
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
                <Link className="collapse-item" to="/admin/iphone">iPhone</Link>
                <Link className="collapse-item" to="/admin/macbook">MacBook</Link>
                <Link className="collapse-item active" to="/admin/phukien">Phụ kiện</Link>
              </div>
            </div>
          </li>

          <li className="nav-item"><a className="nav-link" href="#"><i className="fas fa-users"></i><span> Nhân Viên</span></a></li>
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
                {[
                  { color: "primary", title: "DOANH THU HÔM QUA", value: "0 đ", icon: "fa-wallet" },
                  { color: "success", title: "DOANH THU (ĐẦU NGÀY TỚI GIỜ)", value: "0 đ", icon: "fa-calendar-day" },
                  { color: "info", title: "SỐ LƯỢNG KHÁCH HÀNG", value: "12 Khách Hàng", icon: "fa-users" },
                  { color: "warning", title: "ĐƠN HÀNG CHƯA GIAO", value: "3 Đơn", icon: "fa-shipping-fast" },
                ].map((card, i) => (
                  <div key={i} className="col-xl-3 col-md-6 mb-4">
                    <div className={`card kpi-card border-left-${card.color} shadow h-100`}>
                      <div className="card-body d-flex align-items-center justify-content-between">
                        <div className="kpi-copy">
                          <div className={`kpi-title text-${card.color}`}>{card.title}</div>
                          <div className="kpi-value">{card.value}</div>
                        </div>
                        <div className="kpi-icon">
                          <i className={`fas ${card.icon}`}></i>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ===== Thanh “bộ lọc” nho nhỏ (làm đẹp phần thay chart) ===== */}
              <div className="card shadow-sm mb-4">
                <div className="card-body py-2 d-flex align-items-center justify-content-end flex-wrap gap-8">
                  <div className="input-group input-group-sm w-auto mr-2">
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
                      <option>iPhone</option>
                      <option>MacBook</option>
                      <option>Phụ kiện</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ===== Khối nội dung thay cho biểu đồ: ĐẦY ĐỦ ===== */}
              <div className="row">
                {/* Cột trái */}
                <div className="col-xl-8 col-lg-7">
                  {/* Tổng quan tuần này */}
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3 d-flex justify-content-between align-items-center">
                      <h6 className="m-0 font-weight-bold text-primary">Tổng quan tuần này</h6>
                      <span className="text-xs text-muted">Cập nhật 5 phút trước</span>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        {[
                          { label:"Doanh thu", value:"24,490,000 đ", percent:68, bar:"primary", trend:"+12% so với tuần trước", trendClass:"text-success", icon:"fa-coins" },
                          { label:"Đơn hàng", value:"138 đơn", percent:56, bar:"success", trend:"+6% so với tuần trước", trendClass:"text-success", icon:"fa-shopping-bag" },
                          { label:"Tỉ lệ chuyển đổi", value:"3.4%", percent:34, bar:"info", trend:"-0.4% so với tuần trước", trendClass:"text-danger", icon:"fa-random" },
                        ].map((m,i)=>(
                          <div key={i} className="col-md-4 mb-3">
                            <div className="border rounded p-3 h-100 soft-card">
                              <div className="d-flex align-items-center mb-2">
                                <div className="kpi-mini-icon mr-2"><i className={`fas ${m.icon}`}></i></div>
                                <div className="text-xs text-muted">{m.label}</div>
                              </div>
                              <div className="h5 mb-2 font-weight-bold text-gray-800">{m.value}</div>
                              <div className="progress" style={{height: 7}}>
                                <div className={`progress-bar bg-${m.bar}`} style={{width: `${m.percent}%`}}/>
                              </div>
                              <div className={`text-xs mt-2 ${m.trendClass}`}>
                                {m.trend.startsWith("+") ? <i className="fas fa-arrow-up"></i> : <i className="fas fa-arrow-down"></i>}{" "}
                                {m.trend}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hoạt động gần đây */}
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3 d-flex justify-content-between align-items-center">
                      <h6 className="m-0 font-weight-bold text-primary">Hoạt động gần đây</h6>
                      <a className="text-xs" href="#">Xem tất cả</a>
                    </div>
                    <div className="card-body">
                      {[
                        { dot:"primary", title:"Đơn #DH-1246", desc:"Khách hàng Nguyễn Duy Cung đã thanh toán", time:"2 phút trước" },
                        { dot:"success", title:"Nhập kho", desc:"Nhập thêm 50 chiếc iPhone 15 Pro Max", time:"28 phút trước" },
                        { dot:"info", title:"Tạo tài khoản", desc:"Khách hàng Trần Hải đăng ký mới", time:"1 giờ trước" },
                        { dot:"warning", title:"Đơn chờ giao", desc:"Còn 3 đơn đang chờ giao", time:"Hôm nay 10:12" },
                      ].map((t, i)=>(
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

                {/* Cột phải */}
                <div className="col-xl-4 col-lg-5">
                  {/* Tỉ trọng danh mục */}
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3">
                      <h6 className="m-0 font-weight-bold text-primary">Tỉ trọng danh mục</h6>
                    </div>
                    <div className="card-body">
                      {[
                        { name:"iPhone", pct:62, bar:"primary" },
                        { name:"MacBook", pct:26, bar:"success" },
                        { name:"Phụ kiện", pct:12, bar:"info" },
                      ].map((c,i)=>(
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

                  {/* Top sản phẩm hôm nay */}
                  <div className="card shadow mb-4 nice-card">
                    <div className="card-header py-3">
                      <h6 className="m-0 font-weight-bold text-primary">Top sản phẩm hôm nay</h6>
                    </div>
                    <div className="list-group list-group-flush">
                      {[
                        {name:"iPhone 15 Pro Max 256GB", sold: 32},
                        {name:'MacBook Pro 14" M3', sold: 18},
                        {name:"AirPods Pro USB-C", sold: 15},
                        {name:"Apple Watch Ultra 2", sold: 12},
                      ].map((p, idx)=>(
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

      {/* ===== CSS tinh chỉnh tổng thể (đẹp hơn, không cắt bớt) ===== */}
      <style>{`
        .kpi-card {
          border-radius: 16px;
          transition: all .25s ease;
        }
        .kpi-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 1rem 2rem rgba(0,0,0,.08);
        }
        .kpi-title {
          font-size: .78rem;
          letter-spacing: .35px;
          text-transform: uppercase;
          opacity: .9;
          margin-bottom: .35rem;
        }
        .kpi-value {
          font-size: 1.35rem;
          font-weight: 700;
          color: #374151;
        }
        .kpi-icon i {
          font-size: 1.9rem;
          color: #cbd5e1;
        }

        .nice-card { border-radius: 16px; }
        .soft-card { border-color: rgba(0,0,0,.06); }
        .soft-row { padding-top: .85rem; padding-bottom: .85rem; }

        .badge-avatar {
          width: 34px; height: 34px; background: #4e73df; color: #fff;
          display:flex; align-items:center; justify-content:center; font-size:.75rem; font-weight:700;
        }

        .timeline-item{position:relative;padding-left:28px;margin-bottom:18px;}
        .timeline-dot{position:absolute;left:6px;top:6px;width:10px;height:10px;border-radius:50%;}
        .timeline-item::after{content:"";position:absolute;left:10px;top:16px;bottom:-10px;width:2px;background:rgba(0,0,0,.08);}
        .timeline-item:last-child::after{display:none;}
        .font-weight-semibold{font-weight:600;}
        .text-xxs{font-size:.7rem;}

        .gap-8 { gap: 8px; }
      `}</style>
    </div>
  );
}
