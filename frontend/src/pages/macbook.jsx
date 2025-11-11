// src/pages/macbook.jsx
import Macbook from "../component/Admin_cmp/macbook";

export default function MacbookPage() {
  // Không render Header/Footer — App.jsx đã ẩn khi vào /admin/*
  return <Macbook />;
}
