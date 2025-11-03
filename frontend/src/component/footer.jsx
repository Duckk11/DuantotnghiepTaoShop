import React from "react";
/* Footer.jsx */
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

export default function Footer() {
  const year = new Date().getFullYear();
  // const logoUrl = "https://via.placeholder.com/150x40?text=TAOSHOP"; // thay bằng logo thật nếu có

  return (
    <>
      {/* Footer Section */}
      <footer className="mt-5">
        <div className="container">
          <div className="footer">
            <div className="row">
              {/* Navigate */}
              <div className="col-6 col-sm-6 col-md-3 col-lg-3 col-xl-3 mb-4">
                <p className="fw-medium mb-2 text-uppercase">Navigate</p>
                <ul className="list-unstyled m-0 p-0">
                  <li><a href="#">About us</a></li>
                  <li><a href="#">Shipping & Returns</a></li>
                  <li><a href="#">Contact Us</a></li>
                  <li><a href="#">Blog</a></li>
                </ul>
              </div>

              {/* Categories */}
              <div className="col-6 col-sm-6 col-md-3 col-lg-3 col-xl-3 mb-4">
                <p className="fw-medium mb-2 text-uppercase">Categories</p>
                <ul className="list-unstyled m-0 p-0">
                  <li><a href="#">Laptop Accessories</a></li>
                  <li><a href="#">Mobile Accessories</a></li>
                  <li><a href="#">Camera Accessories</a></li>
                  <li><a href="#">Game Accessories</a></li>
                </ul>
              </div>

              {/* Help */}
              <div className="col-6 col-sm-6 col-md-3 col-lg-3 col-xl-3 mb-4">
                <p className="fw-medium mb-2 text-uppercase">Help</p>
                <ul className="list-unstyled m-0 p-0">
                  <li><a href="#">Contact</a></li>
                  <li><a href="#">FAQ</a></li>
                  <li><a href="#">Career</a></li>
                  <li><a href="#">Events</a></li>
                </ul>
              </div>

              {/* Address */}
              <div className="col-6 col-sm-6 col-md-3 col-lg-3 col-xl-3 mb-4">
                <p className="fw-medium mb-2 text-uppercase">Address</p>
                <span>
                  Widgetify Inc. <br />
                  456 Gadget Avenue <br />
                  Techtown, TX 67890 <br />
                  United States of America
                </span>
              </div>
            </div>

            <hr />

            {/* Bottom Footer */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center bottom-footer">
              <div className="mb-4 mb-md-0">
                <img
                  src="http://127.0.0.1:5501/assets/images/payment-method.png"
                  alt="Payment Methods"
                  style={{ maxHeight: "30px" }}
                />
              </div>
              <div>
                <a href="#" className="me-2">
                  <img
                    src="http://127.0.0.1:5501/assets/images/google-store.webp"
                    alt="Google Store"
                    style={{ maxHeight: "40px" }}
                  />
                </a>
                <a href="#">
                  <img
                    src="http://127.0.0.1:5501/assets/images/apple-store.webp"
                    alt="Apple Store"
                    style={{ maxHeight: "40px" }}
                  />
                </a>
              </div>
            </div>

            <div className="text-center py-3 mt-3 border-top">
              <small className="text-muted">
                © {year} TAOSHOP. All rights reserved.
              </small>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
