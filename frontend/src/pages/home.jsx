import Header from "../component/Header";
import Modal from "../component/cmpHomepage/Modal_homepage";
import Banner from "../component/cmpHomepage/banner";
import Categories from "../component/cmpHomepage/categories";
import Product from "../component/cmpHomepage/product";
import Footer from "../component/footer";
// import Demo from "../component/demo";
export default function Home() {
  return (
    <div>
<Header/>
<Modal/>
<Banner/>
<Categories/>
<Product/>
<Footer/>
     {/* <Demo/> */}
    </div>
  );
}
