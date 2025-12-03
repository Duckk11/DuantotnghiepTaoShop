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
// import AdminRoute from "./component/Admin_cmp/AdminRoute";
// import ProductCategoryAdmin from "./component/Admin_cmp/ProductCategoryAdmin";
// import PostAdmin from "./component/Admin_cmp/baiviet.jsx";
// import Admindonhang from "./component/Admin_cmp/Admindonhang.jsx";
// // Admin Components
// import AdminUserPage from "./component/Admin_cmp/user";
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// function AppLayout() {
//   const location = useLocation();

//   // Ẩn header + footer cho admin + login/signup/forgot
//   const hideLayout =
//     location.pathname.startsWith("/admin") ||
//     location.pathname === "/login" ||
//     location.pathname === "/signup" ||
//     location.pathname === "/forgot-password";

//   return (
//     <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//       {/* Header */}
//       {!hideLayout && <Header />}

//       {/* Main content */}
//       <div style={{ flex: 1 }}>
//         <Routes>
//           {/* Home */}
//           <Route path="/" element={<Home />} />

//           {/* Product */}
//           <Route path="/product" element={<Product />} />
//           <Route path="/products" element={<Product />} />
//           <Route path="/category/:categoryId" element={<Product />} />

//           {/* Product Detail */}
//           <Route
//             path="/product-detail/:productId"
//             element={<ProductDetail />}
//           />

//           {/* Pages */}
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />

//           {/* Auth */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/forgot-password" element={<ForgotPass />} />

//           {/* User */}
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/wishlist" element={<Wishlist />} />
//           <Route path="/profile" element={<Profile />} />

//           {/* Admin */}
//           <Route
//             path="/admin"
//             element={
//               <AdminRoute>
//                 <Admin />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/user"
//             element={
//               <AdminRoute>
//                 <AdminUserPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/iphone"
//             element={
//               <AdminRoute>
//                 <IphonePage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/macbook"
//             element={
//               <AdminRoute>
//                 <MacbookPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/phukien"
//             element={
//               <AdminRoute>
//                 <PhuKienPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/ipad"
//             element={
//               <AdminRoute>
//                 <IpadPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/applewatch"
//             element={
//               <AdminRoute>
//                 <AppleWatchPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/airpods"
//             element={
//               <AdminRoute>
//                 <AirpodsPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/manhinh"
//             element={
//               <AdminRoute>
//                 <ManHinhPage />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/products"
//             element={
//               <ProductCategoryAdmin
//                 categoryMatches={["phukien"]}
//                 title="Phụ kiện"
//               />
//             }
//           />
//           <Route
//             path="/admin/products/:categorySlug"
//             element={<ProductCategoryAdmin />}
//           />
//            <Route
//             path="/admin/baiviet"
//             element={
//               <AdminRoute>
//                 <PostAdmin />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/donhang"
//             element={
//               <AdminRoute>
//                 <Admindonhang />
//               </AdminRoute>
//             }
//           />
//         </Routes>
//       </div>

//       {/* Footer */}
//       {!hideLayout && <Footer />}
//     </div>
//   );
// }

// function App() {
//   return (
//     <div
//       className="bg-white"
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         backgroundColor:
//           "rgba(var(--bs-light-rgb), var(--bs-bg-opacity))!important",
//       }}
//     >
//       <Router>
//         <AppLayout />
//       </Router>
//     </div>
//   );
// }

// export default App;


// src/App.jsx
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

// Admin Components
import AdminUserPage from "./component/Admin_cmp/user";
import ProductCategoryAdmin from "./component/Admin_cmp/ProductCategoryAdmin";
import PostAdmin from "./component/Admin_cmp/baiviet";
import Admindonhang from "./component/Admin_cmp/Admindonhang";

import AdminRoute from "./component/Admin_cmp/AdminRoute";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function AppLayout() {
  const location = useLocation();

  const hideLayout =
    location.pathname.startsWith("/admin") ||
    ["/login", "/signup", "/forgot-password"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/products" element={<Product />} />
        <Route path="/category/:categoryId" element={<Product />} />
        <Route path="/product-detail/:productId" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPass />} />

        {/* ======================= ADMIN ======================= */}
        <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />

        <Route path="/admin/user" element={<AdminRoute><AdminUserPage /></AdminRoute>} />

        {/* CHỈ DÙNG 2 ROUTE DUY NHẤT CHO SẢN PHẨM */}
        <Route path="/admin/products" element={<AdminRoute><ProductCategoryAdmin title="Tất cả sản phẩm" /></AdminRoute>} />
        <Route path="/admin/products/:categorySlug" element={<AdminRoute><ProductCategoryAdmin /></AdminRoute>} />

        <Route path="/admin/baiviet" element={<AdminRoute><PostAdmin /></AdminRoute>} />
        <Route path="/admin/donhang" element={<AdminRoute><Admindonhang /></AdminRoute>} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="d-flex flex-column min-vh-100">
        <Router>
          <AppLayout />
        </Router>
      </div>
    </QueryClientProvider>
  );
}