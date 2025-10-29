import { Link } from "react-router-dom";

function Admin() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Thanh tiêu đề */}
      <header
        style={{
          backgroundColor: "#007bff",
          color: "#fff",
          padding: "15px 30px",
          borderRadius: "8px",
        }}
      >
        <h2>Trang Quản Trị (Admin Page)</h2>
      </header>

      {/* Thanh menu ngang */}
      <nav
        style={{
          display: "flex",
          gap: "20px",
          backgroundColor: "#f8f9fa",
          padding: "10px 20px",
          marginTop: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "#007bff" }}>
          🏠 Trang chủ
        </Link>
        <Link to="/users" style={{ textDecoration: "none", color: "#007bff" }}>
          👥 Quản lý người dùng
        </Link>
        <Link to="/products" style={{ textDecoration: "none", color: "#007bff" }}>
          🛍️ Quản lý sản phẩm
        </Link>
        <Link to="/reports" style={{ textDecoration: "none", color: "#007bff" }}>
          📊 Báo cáo
        </Link>
      </nav>

      {/* Nội dung chính */}
      <main style={{ marginTop: "30px" }}>
        <h3>Chào mừng bạn đến trang quản trị!</h3>
        <p>
          Tại đây bạn có thể quản lý người dùng, sản phẩm, đơn hàng và xem báo cáo hệ thống.
        </p>
      </main>
    </div>
  );
}

export default Admin;
