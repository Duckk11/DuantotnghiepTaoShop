import { Link } from "react-router-dom";

function GoToAdmin() {
  // Lấy thông tin user từ localStorage (hoặc từ Redux/Context nếu bạn dùng)
  const user = JSON.parse(localStorage.getItem("user"));

  // Chỉ hiện nếu đã đăng nhập và là admin
  if (!user || user.role !== "admin") return null;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Go to admin</h1>
      <nav
        style={{
          display: "flex",
          gap: "20px",
          backgroundColor: "#f0f0f0",
          padding: "10px 20px",
          borderRadius: "8px",
          marginTop: "20px",
        }}
      >
        <Link to="/admin" style={{ textDecoration: "none", color: "#333" }}>
          Go admin Dashboard
        </Link>
      </nav>
    </div>
  );
}

export default GoToAdmin;
