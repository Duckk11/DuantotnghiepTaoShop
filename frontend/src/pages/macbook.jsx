// src/pages/macbook.jsx
import ProductCategoryAdmin from "../component/Admin_cmp/ProductCategoryAdmin";

export default function MacbookPage() {
  // Không render Header/Footer — App.jsx đã ẩn khi vào /admin/*
  return <ProductCategoryAdmin categoryMatches={["macbook"]} title="MacBook" />;
}
