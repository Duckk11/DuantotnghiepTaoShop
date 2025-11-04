import React from "react";
/* ForgotPass.jsx */
import "../assets/css/bootstrap.min.css";
import "../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";
import "../assets/plugin/nice-select/nice-select.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.carousel.min.css";
import "../assets/plugin/OwlCarousel2-2.3.4/dist/assets/owl.theme.default.min.css";
import "../assets/plugin/nouislider/nouislider.min.css";
import "../assets/css/slick.min.css";
import "../assets/plugin/slick/slick.css";
import "../assets/css/style.css";

export default function ForgotPass() {
  return (
    <main>
      {/* section */}
      <section className="my-100">
        <div className="container">
          {/* row */}
          <div className="row justify-content-center align-items-center px-3">
            {/* col */}
            <div className="col-12 col-md-6 col-lg-4">
              <div>
                <div className="mb-5">
                  <h1 className="mb-2 h2 fw-bold">Forgot your password?</h1>
                  <p>
                    Kindly provide the email address linked to your account, and we'll send you a link via email to reset your password.
                  </p>
                </div>
                <form>
                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="formForgetEmail" className="form-label visually-hidden">
                        Email address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="formForgetEmail"
                        placeholder="Email"
                        required
                      />
                    </div>
                    <div className="col-12 d-grid gap-2">
                      <button type="submit" className="btn btn-primary">
                        Reset Password
                      </button>
                      <a href="signup.html" className="btn btn-light">
                        Back
                      </a>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
