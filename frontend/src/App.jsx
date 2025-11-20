


// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   useLocation,
// // } from "react-router-dom";

// // // import Navbar from "./component/cmpHomepage/navbar";
// // import Header from "./component/Header";
// // import Footer from "./component/footer";

// // import Home from "./pages/home";
// // import Product from "./pages/Product";
// // import ProductDetail from "./pages/ProductDetail";
// // import About from "./pages/about";
// // import Contact from "./pages/contact";
// // import Admin from "./pages/Admin";
// // import Login from "./pages/Login";
// // import Signup from "./pages/Signup";
// // import ForgotPass from "./pages/ForgotPass";
// // import Cart from "./pages/Cart";
// // import Wishlist from "./pages/WishList";
// // import Profile from "./pages/profile";
// // import MacbookPage from "./pages/macbook";
// // import IphonePage from "./pages/iphone";
// // import PhuKienPage from "./pages/phukien";

// // function AppLayout() {
// //   const location = useLocation();

// //   // Nếu URL bắt đầu bằng /admin thì hide Header/Footer
// //   const hideLayout = location.pathname.startsWith("/admin");

// //   return (
// //     <>
// //       {/* {!hideLayout && <Navbar />} */}
// //       {!hideLayout && <Header />}

// //       <Routes>
// //         {/* Home */}
// //         <Route path="/" element={<Home />} />

// //         {/* Product */}
// //         <Route path="/product" element={<Product />} />
// //         <Route path="/products" element={<Product />} /> {/* Hỗ trợ query param */}
// //         <Route path="/category/:categoryId" element={<Product />} />

// //         {/* Product Detail */}
// //         <Route path="/product-detail/:productId" element={<ProductDetail />} />

// //         {/* Pages */}
// //         <Route path="/about" element={<About />} />
// //         <Route path="/contact" element={<Contact />} />

// //         {/* Auth */}
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/signup" element={<Signup />} />
// //         <Route path="/forgot-password" element={<ForgotPass />} />

// //         {/* User */}
// //         <Route path="/cart" element={<Cart />} />
// //         <Route path="/wishlist" element={<Wishlist />} />
// //         <Route path="/profile" element={<Profile />} />

// //         {/* Admin */}
// //      <Route path="/admin" element={<Admin />} />
// //         <Route path="/admin/iphone" element={<IphonePage />} />
// //         <Route path="/admin/macbook" element={<MacbookPage />} />
// //         <Route path="/admin/phukien" element={<PhuKienPage />} />
// //       </Routes>


// //       {!hideLayout && <Footer />}
// //     </>
// //   );
// // }

// // function App() {
// //   return (
// //       <Router>
// //         <AppLayout />
// //       </Router>
// //   );
// // }

// // export default App;


// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";

// import Header from "./component/Header";
// import Footer from "./component/footer";

// // Pages
// import Home from "./pages/home";
// import Product from "./pages/Product";
// import ProductDetail from "./pages/ProductDetail";
// import About from "./pages/about";
// import Contact from "./pages/contact";
// import Admin from "./pages/Admin";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ForgotPass from "./pages/ForgotPass";
// import Cart from "./pages/Cart";
// import Wishlist from "./pages/WishList";
// import Profile from "./pages/profile";
// import MacbookPage from "./pages/macbook";
// import IphonePage from "./pages/iphone";
// import PhuKienPage from "./pages/phukien";
// import IpadPage from "./pages/ipad";
// import AppleWatchPage from "./pages/applewatch";
// import AirpodsPage from "./pages/airpods";
// import ManHinhPage from "./pages/manhinh";

// // Admin Components
// import AdminUserPage from "./component/Admin_cmp/user";

// function AppLayout() {
//   const location = useLocation();

//   // Nếu URL bắt đầu bằng /admin thì hide Navbar, Header, Footer
//   const hideLayout = location.pathname.startsWith("/admin");

//   return (
//     <>
//       {!hideLayout && <Header />}

//       <Routes>
//         {/* Home */}
//         <Route path="/" element={<Home />} />

//         {/* Product */}
//         <Route path="/product" element={<Product />} />
//         <Route path="/products" element={<Product />} /> {/* Hỗ trợ query param */}
//         <Route path="/category/:categoryId" element={<Product />} />

//         {/* Product Detail */}
//         <Route path="/product-detail/:productId" element={<ProductDetail />} />

//         {/* Pages */}
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />

//         {/* Auth */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/forgot-password" element={<ForgotPass />} />

//         {/* User */}
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/wishlist" element={<Wishlist />} />
//         <Route path="/profile" element={<Profile />} />

//         {/* Admin */}
//         <Route path="/admin" element={<Admin />} />
//         <Route path="/admin/user" element={<AdminUserPage />} />
//         <Route path="/admin/iphone" element={<IphonePage />} />
//         <Route path="/admin/macbook" element={<MacbookPage />} />
//         <Route path="/admin/phukien" element={<PhuKienPage />} />
//         <Route path="/admin/ipad" element={<IpadPage />} />
//         <Route path="/admin/applewatch" element={<AppleWatchPage />} />
//         <Route path="/admin/airpods" element={<AirpodsPage />} />
//         <Route path="/admin/manhinh" element={<ManHinhPage />} />
//       </Routes>

//       {!hideLayout && <Footer />}
//     </>
//   );
// }

// function App() {
//   return (
//     <div className="bg-white">
//       <Router>
//         <AppLayout />
//       </Router>
//     </div>
//   );
// }

// export default App;


import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/footer";

// Pages
import Home from "./pages/home";
import Product from "./pages/Product";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/about";
import Contact from "./pages/contact";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPass from "./pages/ForgotPass";
import Cart from "./pages/Cart";
import Wishlist from "./pages/WishList";
import Profile from "./pages/profile";
import MacbookPage from "./pages/macbook";
import IphonePage from "./pages/iphone";
import PhuKienPage from "./pages/phukien";
import IpadPage from "./pages/ipad";
import AppleWatchPage from "./pages/applewatch";
import AirpodsPage from "./pages/airpods";
import ManHinhPage from "./pages/manhinh";

// Admin Components
import AdminUserPage from "./component/Admin_cmp/user";

function AppLayout() {
  const location = useLocation();

  // Ẩn header + footer cho admin + login/signup/forgot
  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/forgot-password";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      
      {/* Header */}
      {!hideLayout && <Header />}

      {/* Main content */}
      <div style={{ flex: 1 }}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Product */}
          <Route path="/product" element={<Product />} />
          <Route path="/products" element={<Product />} />
          <Route path="/category/:categoryId" element={<Product />} />

          {/* Product Detail */}
          <Route path="/product-detail/:productId" element={<ProductDetail />} />

          {/* Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPass />} />

          {/* User */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<Profile />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/user" element={<AdminUserPage />} />
          <Route path="/admin/iphone" element={<IphonePage />} />
          <Route path="/admin/macbook" element={<MacbookPage />} />
          <Route path="/admin/phukien" element={<PhuKienPage />} />
          <Route path="/admin/ipad" element={<IpadPage />} />
          <Route path="/admin/applewatch" element={<AppleWatchPage />} />
          <Route path="/admin/airpods" element={<AirpodsPage />} />
          <Route path="/admin/manhinh" element={<ManHinhPage />} />
        </Routes>
      </div>

      {/* Footer */}
      {!hideLayout && <Footer />}
    </div>
  );
}

function App() {
  return (
    <div
      className="bg-white"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "rgba(var(--bs-light-rgb), var(--bs-bg-opacity))!important",
      }}
    >
      <Router>
        <AppLayout />
      </Router>
    </div>
  );
}

export default App;
