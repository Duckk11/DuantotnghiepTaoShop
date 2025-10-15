import "../../assets/css/templatemo.css"
import "../../assets/css/bootstrap.min.css"
import "../../assets/css/fontawesome.css"
import "../../assets/css/fontawesome.min.css"
import "../../assets/css/slick-theme.css"
import "../../assets/css/slick-theme.min.css"
import "../../assets/css/slick.min.css"
import "../../assets/css/templatemo.min.css"
// js
import "../../assets/js/bootstrap.bundle.min.js"
import "../../assets/js/jquery-1.11.0.min.js"
import "../../assets/js/custom.js"
import "../../assets/js/jquery-migrate-1.2.1.min.js"
import "../../assets/js/slick.min.js"
import "../../assets/js/templatemo.min.js"
import "../../assets/js/templatemo.js"
export default function Modal() {
  return (
    <>
      {/* Modal */}
      <div
        className="modal fade bg-white"
        id="templatemo_search"
        tabIndex="-1"
        role="dialog"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="w-100 pt-1 mb-5 text-right">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <form
            action=""
            method="get"
            className="modal-content modal-body border-0 p-0"
          >
            <div className="input-group mb-2">
              <input
                type="text"
                className="form-control"
                id="inputModalSearch"
                name="q"
                placeholder="Search ..."
              />
              <button
                type="submit"
                className="input-group-text bg-success text-light"
              >
                <i className="fa fa-fw fa-search text-white"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
