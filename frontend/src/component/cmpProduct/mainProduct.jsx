import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../../assets/plugin/nice-select/nice-select.css";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../../assets/plugin/nouislider/nouislider.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/plugin/slick/slick.css";
import "../../assets/css/style.css";

import "../../assets/js/jquery-3.6.0.min.js";
import "../../assets/js/bootstrap.bundle.min.js";
import "../../assets/plugin/nice-select/jquery.nice-select.min.js";
import "../../assets/plugin/OwlCarousel2-2.3.4/dist/owl.carousel.min.js";
import "../../assets/plugin/nouislider/nouislider.min.js";
import "../../assets/js/slick.min.js";
import "../../assets/js/timer.js";
import "../../assets/js/main.js";
import "../../assets/css/custom.css";
export default function MainProduct() {
  // Dữ liệu sản phẩm
  const products = [
    {
      id: 1,
      name: "Mi Phone 15",
      price: 1000,
      originalPrice: 1200,
      discount: 20,
      img: "https://tse4.mm.bing.net/th/id/OIP.BJGEMVnZiCoVeQA1Cmrk_QHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 2,
      name: "Mi Laptop Pro",
      price: 1500,
      originalPrice: 1800,
      discount: 17,
      img: "https://tse1.mm.bing.net/th/id/OIP.oo6YgHSKguh7g-QbPhra0gHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 3,
      name: "Mi Smartwatch",
      price: 200,
      originalPrice: 250,
      discount: 20,
      img: "https://tse2.mm.bing.net/th/id/OIP.DDGortzzBblRvwMEoE3GUwHaHa?w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 4,
      name: "Mi Wireless Earbuds",
      price: 80,
      originalPrice: 100,
      discount: 20,
      img: "https://th.bing.com/th/id/R.1daa05b52e72238e994c38255f60bf24?rik=nNoV66jqkbuOgw&riu=http%3a%2f%2fmegallery.id%2fcdn%2fshop%2ffiles%2f18.png%3fv%3d1702036538&ehk=jXAqn9Uy%2bwV8G%2b5BGoJ4oISl15Ou3A1XQIo%2byjbHUs0%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      id: 5,
      name: "Mi Gaming Mouse",
      price: 50,
      originalPrice: 60,
      discount: 17,
      img: "https://yi-files.yellowimages.com/products/1602000/1602504/2569560-cover.jpg",
    },
    {
      id: 6,
      name: "Mi Keyboard",
      price: 70,
      originalPrice: 90,
      discount: 22,
      img: "https://preview.free3d.com/img/2020/12/2546207646122247394/7iafeegj.jpg",
    },
  ];

  return (
    <main>
      <div className="shop-section">
        {/* Breadcrumb */}
        <div className="mt-4">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item">
                      <a href="#!">Home</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="#!">Shop</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      Macbook
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="mb-lg-14 mb-5">
          <div className="container">
            <div className="row gx-10">
              {/* Sidebar */}
              <aside className="col-lg-3 col-md-4 mb-2">
                <div
                  className="offcanvas offcanvas-start offcanvas-collapse w-md-50"
                  tabIndex="-1"
                  id="offcanvasCategory"
                  aria-labelledby="offcanvasCategoryLabel"
                >
                  <div className="offcanvas-header d-lg-none border-bottom">
                    <h5 className="offcanvas-title" id="offcanvasCategoryLabel">
                      Filter
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="offcanvas"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div className="offcanvas-body ps-lg-2 pt-lg-0">
                    {/* Categories */}
                    <div className="my-4">
                      <h5 className="mb-3">Categories</h5>
                      <ul
                        className="nav nav-category"
                        id="categoryCollapseMenu"
                      >
                        <li className="nav-item border-bottom w-100">
                          <a
                            href="#"
                            className="nav-link collapsed"
                            data-bs-toggle="collapse"
                            data-bs-target="#categoryFlushOne"
                            aria-expanded="false"
                            aria-controls="categoryFlushOne"
                          >
                            Laptop Accessories
                            <i className="bi bi-chevron-right"></i>
                          </a>
                          <div
                            id="categoryFlushOne"
                            className="accordion-collapse collapse"
                            data-bs-parent="#categoryCollapseMenu"
                          >
                            <ul className="nav flex-column ms-3">
                              <li className="nav-item">
                                <a href="#!" className="nav-link">
                                  Mouse
                                </a>
                              </li>
                              <li className="nav-item">
                                <a href="#!" className="nav-link">
                                  Keyboard
                                </a>
                              </li>
                              <li className="nav-item">
                                <a href="#!" className="nav-link">
                                  USB
                                </a>
                              </li>
                              <li className="nav-item">
                                <a href="#!" className="nav-link">
                                  Data Cards
                                </a>
                              </li>
                            </ul>
                          </div>
                        </li>
                      </ul>
                    </div>

                    {/* Price filter */}
                    <div className="my-4 border-bottom pb-3">
                      <h5 className="mb-3">Price</h5>
                      <div>
                        <div id="priceRange" className="mb-3"></div>
                        <small className="text-muted">Price:</small>
                        <span id="priceRange-value" className="small"></span>
                      </div>
                    </div>

                    {/* Color filter */}
                    <div className="my-4 border-bottom pb-3">
                      <h5 className="mb-3">Color</h5>
                      <div className="form-check mb-2">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="tWhite"
                          defaultChecked
                        />
                        <label className="form-check-label" htmlFor="tWhite">
                          White
                        </label>
                      </div>
                      <div className="form-check mb-2">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="tBlue"
                        />
                        <label className="form-check-label" htmlFor="tBlue">
                          Blue
                        </label>
                      </div>
                      <div className="form-check mb-2">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="tBlack"
                        />
                        <label className="form-check-label" htmlFor="tBlack">
                          Black
                        </label>
                      </div>
                    </div>

                    {/* Rating filter */}
                    <div className="mt-4">
                      <h5 className="mb-3">Rating</h5>
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="form-check mb-2">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`rating${star}`}
                            defaultChecked={star === 5}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`rating${star}`}
                          >
                            {Array.from({ length: 5 }, (_, i) => (
                              <i
                                key={i}
                                className={`bi bi-star${
                                  i < star ? "-fill" : ""
                                } text-warning`}
                              ></i>
                            ))}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>

              {/* Products */}
              <section className="col-lg-9 col-md-12">
                <div className="d-lg-flex justify-content-between align-items-center mb-3">
                  <h1 className="filter-title">
                    Mac (Showing 20 of 2405 items)
                  </h1>
                  <div className="d-flex mt-2 mt-lg-0">
                    <div className="me-2 flex-grow-1">
                      <select className="nice-option" defaultValue="50">
                        <option value="10">Show 10</option>
                        <option value="20">Show 20</option>
                        <option value="30">Show 30</option>
                        <option value="50">Show 50</option>
                      </select>
                    </div>

                    <div>
                      <select className="nice-option" defaultValue="Featured">
                        <option value="Featured">Sort by: Featured</option>
                        <option value="Low to High">Price: Low to High</option>
                        <option value="High to Low">Price: High to Low</option>
                        <option value="Release Date">Release Date</option>
                        <option value="Avg. Rating">Avg. Rating</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Product grid */}
                <div className="product">
                  <div className="row g-4 row-cols-xl-3 row-cols-lg-3 row-cols-2 row-cols-md-2 mt-1">
                    {products.map((product) => (
                      <div key={product.id} className="col d-flex">
                        <div className="card product-card w-100">
                          <a href="shop-single.html">
                            <img
                              src={product.img}
                              className="card-img-top"
                              alt={product.name}
                            />
                          </a>
                          <div className="card-body">
                            <h5 className="card-title">
                              <a href="shop-single.html">{product.name}</a>
                            </h5>
                            <div className="d-flex justify-content-between align-items-center">
                              <span className="text-muted strike-through">
                                <s>${product.originalPrice}</s>
                              </span>
                              <span className="sell-price">
                                ${product.price}
                              </span>
                            </div>
                            <div className="icons">
                              <a
                                href="#"
                                data-bs-toggle="tooltip"
                                title="Wishlist"
                              >
                                <i className="bi bi-heart"></i>
                              </a>
                              <a
                                href="#"
                                data-bs-toggle="tooltip"
                                title="Quick view"
                              >
                                <i className="bi bi-eye"></i>
                              </a>
                              <a
                                href="#"
                                data-bs-toggle="tooltip"
                                title="Compare"
                              >
                                <i className="bi bi-arrow-left-right"></i>
                              </a>
                            </div>
                            <span className="discount-badge">
                              {product.discount}% OFF
                            </span>
                          </div>
                          <a
                            href="cart.html"
                            className="d-block rounded py-1 text-center border mx-3 mb-3 btn-cart"
                          >
                            Add to Cart
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pagination */}
                <div className="row mt-5">
                  <div className="col">
                    <nav>
                      <ul className="pagination">
                        <li className="page-item disabled">
                          <a
                            className="page-link mx-1"
                            href="#"
                            aria-label="Previous"
                          >
                            <i className="bi bi-arrow-left-short"></i>
                          </a>
                        </li>
                        {[1, 2, 3, 12].map((p) => (
                          <li
                            key={p}
                            className={`page-item ${p === 1 ? "active" : ""}`}
                          >
                            <a className="page-link mx-1" href="#">
                              {p === 12 ? "..." : p}
                            </a>
                          </li>
                        ))}
                        <li className="page-item">
                          <a
                            className="page-link mx-1"
                            href="#"
                            aria-label="Next"
                          >
                            <i className="bi bi-arrow-right-short"></i>
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
