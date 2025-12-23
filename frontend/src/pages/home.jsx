import Banner from "../component/cmpHomepage/banner";
import Categories from "../component/cmpHomepage/categories";
import Product from "../component/cmpHomepage/product";
import Bestseller from "../component/cmpHomepage/bestSeller";
import Sanphambanchay from "../component/cmpHomepage/sanphambanchay";
import BaiViet_Comment from "../component/cmpHomepage/baiviet_commnet";
export default function Home() {
  return (
    <div className="home-page">
      <Banner />
      <Categories />
      <Sanphambanchay/>
      <Bestseller />
      <Product />
      <BaiViet_Comment />
    </div>
  );
}
