import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localUser = JSON.parse(localStorage.getItem("user"));
    setUser(localUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // quay về homepage
  };

  return (
    <header>
      <div className="border-bottom">
        {/* Top Bar */}
        <div className="bg-light py-1">
          <div className="container">
            <div className="row">
              <div className="col-md-6 col-12 text-center text-md-start">
                <span>Super Deals Today - 10% Off All Category</span>
              </div>
              <div className="col-6 text-end d-none d-md-block">
                <div className="d-flex justify-content-end lang">
                  <select className="nice-option">
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logo + Search + Icons */}
        <div className="py-4">
          <div className="container">
            <div className="row w-100 align-items-center gx-lg-2 gx-0">
              <div className="col-xxl-2 col-lg-3 col-md-6 col-5">
                <Link className="navbar-brand d-none d-lg-block" to="/">
                  <img src="/assets/images/logo.png" alt="eCommerce Template" />
                </Link>
                <div className="d-flex justify-content-between w-100 d-lg-none">
                  <Link className="navbar-brand" to="/">
                    <img
                      src="/assets/images/logo.png"
                      alt="eCommerce Template"
                    />
                  </Link>
                </div>
              </div>

              <div className="col-xxl-8 col-lg-7 d-none d-lg-block">
                <form action="#">
                  <div className="input-group">
                    <input
                      className="form-control"
                      type="search"
                      placeholder="Search for products"
                    />
                    <button
                      className="btn bg-white border border-start-0 ms-n10 rounded-0 rounded-end"
                      type="button"
                    >
                      <i className="bi bi-search"></i>
                    </button>
                  </div>
                </form>
              </div>
              <div className="col-lg-2 col-xxl-2 text-end col-md-6 col-7">
                <div className="d-flex justify-content-end align-items-center">
                  {/* Wishlist */}
                  <div className="list-inline-item me-3 me-lg-4 position-relative">
                    <Link
                      to="/wishlist"
                      className="text-muted position-relative"
                    >
                      <i className="bi bi-heart"></i>
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                        5
                      </span>
                    </Link>
                  </div>
                  {/* User */}
                  <div className="list-inline-item me-3 me-lg-4 position-relative">
                    <div className="dropdown dropdown-hover position-relative">
                      <button
                        className="btn btn-light"
                        type="button"
                        id="userHover"
                        aria-expanded="false"
                      >
                        <i className="bi bi-person"></i>
                      </button>

                      <ul className="dropdown-menu" aria-labelledby="userHover">
                        {user ? (
                          <>
                            <li className="dropdown-header">
                              {user.name || user.email}
                            </li>

                            {/* Nếu là admin thì thêm dòng Trang quản lý */}
                            {user.role === "admin" && (
                              <li>
                                <Link className="dropdown-item" to="/admin">
                                  Trang quản lý
                                </Link>
                              </li>
                            )}

                            <li>
                              <Link className="dropdown-item" to="/profile">
                                Profile
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item"
                                to="/change-password"
                              >
                                Change Password
                              </Link>
                            </li>
                            <li>
                              <button
                                className="dropdown-item"
                                onClick={handleLogout}
                              >
                                Logout
                              </button>
                            </li>
                          </>
                        ) : (
                          <>
                            <li>
                              <Link className="dropdown-item" to="/login">
                                Login
                              </Link>
                            </li>
                            <li>
                              <Link className="dropdown-item" to="/signup">
                                Sign Up
                              </Link>
                            </li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Cart */}
                  <div className="list-inline-item me-3 me-lg-0 position-relative">
                    <Link to="/cart" className="text-muted position-relative">
                      <i className="bi bi-cart"></i>
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
                        1
                      </span>
                    </Link>
                  </div>

                  {/* Mobile menu toggle */}
                  <div className="list-inline-item d-inline-block d-lg-none">
                    <button
                      className="navbar-toggler collapsed"
                      type="button"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#navbar-default"
                      aria-controls="navbar-default"
                      aria-label="Toggle navigation"
                    >
                      <i className="bi bi-text-indent-left"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navbar */}
        <nav
          className="navbar navbar-expand-lg navbar-light navbar-default py-0 pb-lg-2"
          aria-label="Offcanvas navbar large"
        >
          <div className="container">
            <div
              className="offcanvas offcanvas-start"
              tabIndex="-1"
              id="navbar-default"
              aria-labelledby="navbar-defaultLabel"
            >
              <div className="offcanvas-header pb-1">
                <Link to="/">
                  <img src="/assets/images/logo.png" alt="eCommerce Template" />
                </Link>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              </div>

              <div className="offcanvas-body">
                {/* Mobile Search */}
                <div className="d-block d-lg-none mb-4">
                  <form action="#">
                    <div className="input-group">
                      <input
                        className="form-control"
                        type="search"
                        placeholder="Search for products"
                      />
                      <button
                        className="btn bg-white border border-start-0 ms-n10 rounded-0 rounded-end"
                        type="button"
                      >
                        <i className="bi bi-search"></i>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Categories Button */}
                <div className="dropdown me-3 d-none d-lg-block">
                  <button
                    className="btn btn-primary px-4"
                    type="button"
                    id="dropdownMenuButton1"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="bi bi-grid me-1"></i>
                    All Categories
                  </button>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="dropdownMenuButton1"
                  >
                    <li>
                      <Link className="dropdown-item" to="#">
                        iPhone
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="#">
                        iPad
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="#">
                        MacBook
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="#">
                        Phụ kiện
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* Navbar Links */}
                <ul className="navbar-nav align-items-center">
                  <li className="nav-item">
                    <Link className="nav-link" to="/">
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/Product">
                      Shop
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/about">
                      About
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/contact">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
