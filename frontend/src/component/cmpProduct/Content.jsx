import "../../assets/css/templatemo.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.css";
import "../../assets/css/fontawesome.min.css";
import "../../assets/css/slick-theme.css";
import "../../assets/css/slick-theme.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/css/templatemo.min.css";
// js
import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/js/jquery-1.11.0.min.js";
import "../../assets/js/custom.js";
import "../../assets/js/jquery-migrate-1.2.1.min.js";
import "../../assets/js/slick.min.js";
import "../../assets/js/templatemo.min.js";
import "../../assets/js/templatemo.js";

export default function Content() {
  return (
    <>
      {/* Start Content */}
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-3">
            <h1 className="h2 pb-4">Categories</h1>
            {/* <ul className="list-unstyled templatemo-accordion">
              <li className="pb-3">
                <a className="collapsed d-flex justify-content-between h3 text-decoration-none" href="#">
                  Iphone
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul className="collapse show list-unstyled pl-3">
                  <li><a className="text-decoration-none" href="#">Iphone 16</a></li>
                  <li><a className="text-decoration-none" href="#">Iphone 17</a></li>
                </ul>
              </li>

              <li className="pb-3">
                <a className="collapsed d-flex justify-content-between h3 text-decoration-none" href="#">
                  Airpods
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul id="collapseTwo" className="collapse list-unstyled pl-3">
                  <li><a className="text-decoration-none" href="#">Airpods 4</a></li>
                  <li><a className="text-decoration-none" href="#">Airpods 4 pro</a></li>
                </ul>
              </li>

              <li className="pb-3">
                <a className="collapsed d-flex justify-content-between h3 text-decoration-none" href="#">
                  Ipad
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul id="collapseThree" className="collapse list-unstyled pl-3">
                  <li><a className="text-decoration-none" href="#"> Ipad air</a></li>
                  <li><a className="text-decoration-none" href="#"> Ipad mini</a></li>
                  <li><a className="text-decoration-none" href="#"> Ipad Pro</a></li>
                </ul>
              </li>
            </ul> */}

            <ul className="list-unstyled templatemo-accordion">
              <li className="pb-3">
                <a
                  className="collapsed d-flex justify-content-between h3 text-decoration-none"
                  data-bs-toggle="collapse"
                  href="#collapseIphone"
                  role="button"
                  aria-expanded="false"
                  aria-controls="collapseIphone"
                >
                  Iphone
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul id="collapseIphone" className="collapse list-unstyled pl-3">
                  <li>
                    <a className="text-decoration-none" href="#">
                      Iphone 16
                    </a>
                  </li>
                  <li>
                    <a className="text-decoration-none" href="#">
                      Iphone 17
                    </a>
                  </li>
                </ul>
              </li>

              <li className="pb-3">
                <a
                  className="collapsed d-flex justify-content-between h3 text-decoration-none"
                  data-bs-toggle="collapse"
                  href="#collapseAirpods"
                  role="button"
                  aria-expanded="false"
                  aria-controls="collapseAirpods"
                >
                  Airpods
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul
                  id="collapseAirpods"
                  className="collapse list-unstyled pl-3"
                >
                  <li>
                    <a className="text-decoration-none" href="#">
                      Airpods 4
                    </a>
                  </li>
                  <li>
                    <a className="text-decoration-none" href="#">
                      Airpods 4 pro
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="col-lg-9">
            <div className="row">
              <div className="col-md-6">
                <ul className="list-inline shop-top-menu pb-3 pt-1">
                  <li className="list-inline-item">
                    <a
                      className="h3 text-dark text-decoration-none mr-3"
                      href="#"
                    >
                      All
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a
                      className="h3 text-dark text-decoration-none mr-3"
                      href="#"
                    >
                     Product 
                    </a>
                  </li>
                  <li className="list-inline-item">
                    <a className="h3 text-dark text-decoration-none" href="#">
                      2025
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 pb-4">
                <div className="d-flex">
                  <select className="form-control">
                    <option>Featured</option>
                    <option>A to Z</option>
                    <option>Item</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="row">
              {/* sản phẩm 1 */}
              <div className="col-md-4">
                <div className="card mb-4 product-wap rounded-0">
                  <div className="card rounded-0">
                    <img
                      className="card-img rounded-0 img-fluid"
                      src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                      alt="product"
                    />
                    <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
                      <ul className="list-unstyled">
                        <li>
                          <a className="btn btn-success text-white" href="#">
                            <i className="far fa-heart"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="far fa-eye"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="fas fa-cart-plus"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="card-body">
                    <a href="#" className="h3 text-decoration-none">
                      Oupidatat non
                    </a>
                    <ul className="w-100 list-unstyled d-flex justify-content-between mb-0">
                      <li>M/L/X/XL</li>
                      <li className="pt-2">
                        <span className="product-color-dot color-dot-red float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-blue float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-black float-left rounded-circle ml-1"></span>
                      </li>
                    </ul>
                    <p className="text-center mb-0">$250.00</p>
                  </div>
                </div>
              </div>
              {/* sản phẩm 2 */}
              <div className="col-md-4">
                <div className="card mb-4 product-wap rounded-0">
                  <div className="card rounded-0">
                    <img
                      className="card-img rounded-0 img-fluid"
                      src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                      alt="product"
                    />
                    <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
                      <ul className="list-unstyled">
                        <li>
                          <a className="btn btn-success text-white" href="#">
                            <i className="far fa-heart"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="far fa-eye"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="fas fa-cart-plus"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="card-body">
                    <a href="#" className="h3 text-decoration-none">
                      Oupidatat non
                    </a>
                    <ul className="w-100 list-unstyled d-flex justify-content-between mb-0">
                      <li>M/L/X/XL</li>
                      <li className="pt-2">
                        <span className="product-color-dot color-dot-red float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-blue float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-black float-left rounded-circle ml-1"></span>
                      </li>
                    </ul>
                    <p className="text-center mb-0">$250.00</p>
                  </div>
                </div>
              </div>
              {/* sản phẩm 3 */}
              <div className="col-md-4">
                <div className="card mb-4 product-wap rounded-0">
                  <div className="card rounded-0">
                    <img
                      className="card-img rounded-0 img-fluid"
                      src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                      alt="product"
                    />
                    <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
                      <ul className="list-unstyled">
                        <li>
                          <a className="btn btn-success text-white" href="#">
                            <i className="far fa-heart"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="far fa-eye"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            className="btn btn-success text-white mt-2"
                            href="#"
                          >
                            <i className="fas fa-cart-plus"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="card-body">
                    <a href="#" className="h3 text-decoration-none">
                      Oupidatat non
                    </a>
                    <ul className="w-100 list-unstyled d-flex justify-content-between mb-0">
                      <li>M/L/X/XL</li>
                      <li className="pt-2">
                        <span className="product-color-dot color-dot-red float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-blue float-left rounded-circle ml-1"></span>
                        <span className="product-color-dot color-dot-black float-left rounded-circle ml-1"></span>
                      </li>
                    </ul>
                    <p className="text-center mb-0">$250.00</p>
                  </div>
                </div>
              </div>
              {/* ...các sản phẩm khác tương tự */}
            </div>

            <div className="row">
              <ul className="pagination pagination-lg justify-content-end">
                <li className="page-item disabled">
                  <a
                    className="page-link active rounded-0 mr-3 shadow-sm border-top-0 border-left-0"
                    href="#"
                    tabIndex="-1"
                  >
                    1
                  </a>
                </li>
                <li className="page-item">
                  <a
                    className="page-link rounded-0 mr-3 shadow-sm border-top-0 border-left-0 text-dark"
                    href="#"
                  >
                    2
                  </a>
                </li>
                <li className="page-item">
                  <a
                    className="page-link rounded-0 shadow-sm border-top-0 border-left-0 text-dark"
                    href="#"
                  >
                    3
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* End Content */}
    </>
  );
}
