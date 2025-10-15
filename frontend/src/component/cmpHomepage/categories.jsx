import "../../assets/css/templatemo.css"
import "../../assets/css/bootstrap.min.css"
import "../../assets/css/fontawesome.css"
import "../../assets/css/fontawesome.min.css"
import "../../assets/css/slick-theme.css"
import "../../assets/css/slick-theme.min.css"
import "../../assets/css/slick.min.css"
import "../../assets/css/templatemo.min.css"


export default function Categories() {
  return (
    <>
      {/* Start Categories of The Month */}
      <section className="container py-5">
        <div className="row text-center pt-3">
          <div className="col-lg-6 m-auto">
            <h1 className="h1">Categories of The Month</h1>
            <p>
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-md-4 p-5 mt-3">
            <a href="#">
              <img
                src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                className="rounded-circle img-fluid border"
                alt="Watches"
              />
            </a>
            <h5 className="text-center mt-3 mb-3">Watches</h5>
            <p className="text-center">
              <a href="#" className="btn btn-success">
                Go Shop
              </a>
            </p>
          </div>
          <div className="col-12 col-md-4 p-5 mt-3">
            <a href="#">
              <img
                src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                className="rounded-circle img-fluid border"
                alt="Shoes"
              />
            </a>
            <h2 className="h5 text-center mt-3 mb-3">Shoes</h2>
            <p className="text-center">
              <a href="#" className="btn btn-success">
                Go Shop
              </a>
            </p>
          </div>
          <div className="col-12 col-md-4 p-5 mt-3">
            <a href="#">
              <img
                src="https://th.bing.com/th/id/OIP.iejrTM5skKvz3Stbcpbv_AHaHa?o=7&cb=12rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
                className="rounded-circle img-fluid border"
                alt="Accessories"
              />
            </a>
            <h2 className="h5 text-center mt-3 mb-3">Accessories</h2>
            <p className="text-center">
              <a href="#" className="btn btn-success">
                Go Shop
              </a>
            </p>
          </div>
        </div>
      </section>
      {/* End Categories of The Month */}
    </>
  )
}
