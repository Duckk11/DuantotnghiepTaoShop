import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== "admin") {
    // Nếu chưa login hoặc không phải admin → redirect về trang chủ
    return <Navigate to="/" replace />;
  }

  return children;
}
