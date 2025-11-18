// src/pages/phukien.jsx
import ProductCategoryAdmin from "../component/Admin_cmp/ProductCategoryAdmin";

export default function PhuKienPage() {
  // /admin/* đã ẩn header/footer ở App.jsx
  return <ProductCategoryAdmin categoryMatches={["phukien", "phụ kiện", "phu-kien"]} title="Phụ kiện" />;
}
