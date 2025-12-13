// src/component/Admin_cmp/AdminRoute.jsx
import { Navigate } from "react-router-dom";

/**
 * Bảo vệ route Admin
 * Chỉ cho phép user có role: "Admin" (chuẩn enum: ["User", "Admin"])
 */
export default function AdminRoute({ children }) {
  // Lấy user từ localStorage (có thể lưu dưới nhiều key: "user", "User", "currentUser",...)
  const getUser = () => {
    const keysToCheck = ["user", "User", "currentUser", "authUser"];
    for (const key of keysToCheck) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") {
            return parsed;
          }
        // eslint-disable-next-line no-unused-vars
        } catch (e) {
          // Nếu stored là token thuần (eyJ...) thì không phải user object → bỏ qua
        }
      }
    }
    return null;
  };

  const user = getUser();

  // Kiểm tra user tồn tại và role đúng là "Admin" (chuẩn enum)
  const isAdmin = user && user.role === "Admin";

  // Nếu không phải Admin → chuyển về trang chủ
  if (!isAdmin) {
    console.log("AdminRoute: Không có quyền truy cập. User:", user);
    return <Navigate to="/" replace />;
  }

  // Nếu là Admin → cho vào
  console.log("AdminRoute: Cho phép truy cập trang Admin. User:", user.name || user.email);
  return children;
}