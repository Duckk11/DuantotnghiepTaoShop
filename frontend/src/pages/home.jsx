import Banner from "../component/cmpHomepage/banner";
import Categories from "../component/cmpHomepage/categories";
import Product from "../component/cmpHomepage/product";
import Bestseller from "../component/cmpHomepage/bestSeller";
import NewProducts from "../component/cmpHomepage/bestSeller";
import BaiViet_Comment from "../component/cmpHomepage/baiviet_commnet";
export default function Home() {
  return (
    <div className="home-page">
      <Banner />
      <Categories />
      <Bestseller />
      <NewProducts />
      <Product />
      <BaiViet_Comment />
    </div>
  );
}
