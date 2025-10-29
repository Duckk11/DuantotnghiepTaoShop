
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./component/cmpHomepage/navbar";
// import Home from "./pages/home";
// import Header from "./component/Header";
// import Footer from "./component/footer";
// import Product from "./pages/Product";
// import Contact from "./pages/contact"
// import About from "./pages/about";
// import Admin from "./pages/Admin";

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/product" element={<Product />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/admin" element={<Admin />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./component/cmpHomepage/navbar";
import Home from "./pages/home";
import Header from "./component/Header";
import Footer from "./component/footer";
import Product from "./pages/Product";
import Contact from "./pages/contact";
import About from "./pages/about";
import Admin from "./pages/Admin";

function AppLayout() {
  const location = useLocation();

  // Ẩn Navbar, Header, Footer khi đang ở trang /admin
  const hideLayout = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <Navbar />}
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Trang admin không có Navbar, Header, Footer */}
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
