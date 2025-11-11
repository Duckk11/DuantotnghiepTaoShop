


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

       {/* Admin routes */}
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
