import Header from "../component/Header";
import Modal from "../component/cmpHomepage/Modal_homepage";
import Banner from "../component/cmpHomepage/banner";
import Categories from "../component/cmpHomepage/categories";
import Product from "../component/cmpHomepage/product";
import Gotoadmin from "../component/Admin_cmp/go_toadmin";
import Test_login from "../component/Admin_cmp/test_login";
// import Demo from "../component/demo";
export default function Home() {
  return (
    <div>
      <Gotoadmin />
       <Test_login />
      <Modal />
      <Banner />
      <Categories />
      <Product />
     
      {/* <Demo/> */}
    </div>
  );
}
