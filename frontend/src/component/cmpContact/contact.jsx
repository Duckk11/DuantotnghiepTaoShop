import React from "react";
import "../../assets/css/templatemo.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/css/fontawesome.css";
import "../../assets/css/fontawesome.min.css";
import "../../assets/css/slick-theme.css";
import "../../assets/css/slick-theme.min.css";
import "../../assets/css/slick.min.css";
import "../../assets/css/templatemo.min.css";

export default function Contact() {
  // const logoUrl = "https://via.placeholder.com/120x40?text=TAOSHOP";

  return (
    <main>
      <div className="contact-section">
        <div className="mt-4">
          <div className="container">
            <div className="row">
              <div className="col-12">
                {/* breadcrumb */}
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item">
                      <a href="#!">Home</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      Contact Us
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>

        <section className="py-5 bg-gray-100 mt-5">
          <div className="container">
            <h1 className="h4 mb-5">Contact form</h1>
            <div className="row">
              <div className="col-md-7 mb-5 mb-md-0">
                <form className="form" id="contact-form" method="post">
                  <div className="controls">
                    <div className="row">
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label" htmlFor="name">
                            Your firstname <span className="text-danger">*</span>
                          </label>
                          <input
                            className="form-control"
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Enter your firstname"
                            required
                          />
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="mb-4">
                          <label className="form-label" htmlFor="surname">
                            Your lastname <span className="text-danger">*</span>
                          </label>
                          <input
                            className="form-control"
                            type="text"
                            name="surname"
                            id="surname"
                            placeholder="Enter your lastname"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label" htmlFor="email">
                        Your email <span className="text-danger">*</span>
                      </label>
                      <input
                        className="form-control"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label" htmlFor="message">
                        Your message for us <span className="text-danger">*</span>
                      </label>
                      <textarea
                        className="form-control"
                        rows={4}
                        name="message"
                        id="message"
                        placeholder="Enter your message"
                        required
                      />
                    </div>

                    <button className="btn btn-outline-primary" type="submit">
                      Send message
                    </button>
                  </div>
                </form>
              </div>

              <div className="col-md-5">
                <div className="ps-lg-4 text-sm">
                  <div className="container">
                    <div className="row">
                      <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                        <div className="icon-rounded mb-4 bg-primary-light">
                          <i className="bi bi-geo-alt"></i>
                        </div>
                        <h3 className="h5">Address</h3>
                        <p className="text-muted">
                          123 Main Street
                          <br />
                          London, 45Y 73J
                          <br />
                          <strong>United Kingdom</strong>
                        </p>
                      </div>

                      <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                        <div className="icon-rounded mb-4 bg-primary-light">
                          <i className="bi bi-telephone"></i>
                        </div>
                        <h3 className="h5">Call center</h3>
                        <ul className="list-unstyled text-muted">
                          <li>+33 555 444 333</li>
                          <li>+33 555 444 333</li>
                        </ul>
                      </div>

                      <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                        <div className="icon-rounded mb-4 bg-primary-light">
                          <i className="bi bi-envelope"></i>
                        </div>
                        <h3 className="h5">Electronic support</h3>
                        <ul className="list-unstyled text-muted">
                          <li>support@example.com</li>
                          <li>hr@example.com</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
