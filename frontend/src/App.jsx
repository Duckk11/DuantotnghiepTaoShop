// // import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// // import Navbar from "./component/cmpHomepage/navbar";
// // import Home from "./pages/home";
// // import Header from "./component/Header";
// // import Footer from "./component/footer";
// // import Product from "./pages/Product";
// // import Contact from "./pages/contact"
// // import About from "./pages/about";
// // import Admin from "./pages/Admin";

// // function App() {
// //   return (
// //     <Router>
// //       <Navbar />
// //       <Header />
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/product" element={<Product />} />
// //         <Route path="/about" element={<About />} />
// //         <Route path="/admin" element={<Admin />} />
// //         <Route path="/contact" element={<Contact />} />
// //       </Routes>
// //       <Footer />
// //     </Router>
// //   );
// // }

// // export default App;

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";
// import Navbar from "./component/cmpHomepage/navbar";
// import Home from "./pages/home";
// import Header from "./component/Header";
// import Footer from "./component/footer";
// import Product from "./pages/Product";
// import Contact from "./pages/contact";
// import About from "./pages/about";
// import Admin from "./pages/Admin";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ForgotPass from "./pages/ForgotPass";
// import Cart from "./pages/Cart";
// import ProductDetail from "./pages/ProductDetail";
// import Wishlist from "./pages/WishList";
// import Profile from "./pages/profile";
// function AppLayout() {
//   const location = useLocation();

//   const hideLayout = location.pathname.startsWith("/admin");

//   return (
//     <>
//       {!hideLayout && <Header />}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/product" element={<Product />} />
//         <Route path="/category/:categoryId" element={<Product />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/forgot-password" element={<ForgotPass />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/product-detail" element={<ProductDetail />} />
//         <Route path="/wishlist" element={<Wishlist />} />
//         <Route path="/profile" element={<Profile />} />

//         {/* Trang admin không có Navbar, Header, Footer */}
//         <Route path="/admin" element={<Admin />} />
//       </Routes>

//       {!hideLayout && <Footer />}
//     </>
//   );
// }

// function App() {
//   return (
//     <div className="bg-light">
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

import Navbar from "./component/cmpHomepage/navbar";
import Header from "./component/Header";
import Footer from "./component/footer";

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

function AppLayout() {
  const location = useLocation();

  // Nếu URL bắt đầu bằng /admin thì hide Header/Footer
  const hideLayout = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <Navbar />}
      {!hideLayout && <Header />}

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Product */}
        <Route path="/product" element={<Product />} />
        <Route path="/products" element={<Product />} /> {/* Hỗ trợ query param */}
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
        <Route path="/admin/iphone" element={<IphonePage />} />
        <Route path="/admin/macbook" element={<MacbookPage />} />
        <Route path="/admin/phukien" element={<PhuKienPage />} />
      </Routes>


      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <div className="bg-light">
      <Router>
        <AppLayout />
      </Router>
    </div>
  );
}

export default App;
