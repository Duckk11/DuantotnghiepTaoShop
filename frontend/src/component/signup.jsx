import React from "react";
/* Signup.jsx */
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

export default function Signup() {
  return (
    <main>
      {/* section */}
      <section className="my-100">
        <div className="container">
          {/* row */}
          <div className="row justify-content-center align-items-center px-3">
            {/* col */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="mb-5">
                <h1 className="mb-1 h2 fw-bold">Signup</h1>
                <p>Welcome back! Enter your email to get started.</p>
              </div>
              <form>
                <div className="row g-3">
                  <div className="col">
                    <label htmlFor="formSignupfname" className="form-label visually-hidden">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="formSignupfname"
                      placeholder="First Name"
                      required
                    />
                  </div>
                  <div className="col">
                    <label htmlFor="formSignuplname" className="form-label visually-hidden">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="formSignuplname"
                      placeholder="Last Name"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="formSignupEmail" className="form-label visually-hidden">
                      Email address
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="formSignupEmail"
                      placeholder="Email"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <div className="password-field position-relative">
                      <label htmlFor="formSignupPassword" className="form-label visually-hidden">
                        Password
                      </label>
                      <input
                        type="password"
                        className="form-control"
                        id="formSignupPassword"
                        placeholder="*****"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12 d-grid">
                    <button type="submit" className="btn btn-primary">
                      Register
                    </button>
                  </div>
                  <p>
                    <small>
                      By continuing, you agree to our{" "}
                      <a href="#!" className="text-primary">
                        Terms of Service
                      </a>{" "}
                      &amp;{" "}
                      <a href="#!" className="text-primary">
                        Privacy Policy
                      </a>
                    </small>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
