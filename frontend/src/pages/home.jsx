import Modal from "../component/cmpHomepage/Modal_homepage";
import Banner from "../component/cmpHomepage/banner";
import Categories from "../component/cmpHomepage/categories";
import Product from "../component/cmpHomepage/product";
import Bestseller from "../component/cmpHomepage/bestSeller";
// import Demo from "../component/demo";
export default function Home() {
  return (
    <div>

      <Modal />
      <Banner />
      <Categories />
      <Bestseller />
      <Product />


    </div>
  );
}

