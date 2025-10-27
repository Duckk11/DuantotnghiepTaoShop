
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/cmpHomepage/navbar";
import Home from "./pages/home";
import Header from "./component/Header";
import Footer from "./component/footer";
import Product from "./pages/Product";
import Contact from "./pages/contact"
import About from "./pages/about";


function App() {
  return (
    <Router>
      <Navbar />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

