// src/pages/iphone.jsx
import ProductCategoryAdmin from "../component/Admin_cmp/ProductCategoryAdmin";

export default function IphonePage() {
  // Không render Header/Footer ở đây — layout /admin đã xử lý trong App.jsx
  return <ProductCategoryAdmin categoryMatches={["iphone"]} title="iPhone" />;
}
