/* eslint-disable no-unused-vars */
import { useState } from "react";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Lấy user từ localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success) {
        localStorage.setItem("user", JSON.stringify({
          ...result.data,
          role: result.role,
          isAdmin: result.isAdmin,
          token: result.token,
        }));
        window.location.reload();
      } else {
        setError(result.message || "Đăng nhập thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${user?.token}` },
        body: JSON.stringify({ _id: user?._id, token: user?.token }),
      });
      const result = await response.json();

      if (result.success) {
        localStorage.removeItem("user");
        window.location.reload();
      } else {
        setError(result.message || "Đăng xuất thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
    }
    setLoading(false);
  };

  // Nếu đã đăng nhập thì show thông tin user và nút logout
  if (user) {
    return (
      <div
        style={{
          maxWidth: 400,
          margin: "80px auto",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h2>Xin chào, {user.name || user.email}</h2>
        <div style={{ margin: "10px 0" }}>
          <strong>Role:</strong> {user.role}
        </div>
        <div style={{ margin: "10px 0" }}>
          <strong>Email:</strong> {user.email}
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
            backgroundColor: "#dc3545",
            color: "white",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
            marginTop: "20px",
          }}
          disabled={loading}
        >
          {loading ? "Đang đăng xuất..." : "Đăng xuất"}
        </button>
        {error && <div style={{ color: "red", marginTop: 10 }}>{error}</div>}
      </div>
    );
  }

  // Nếu chưa đăng nhập thì show form đăng nhập
  return (
    <div
      style={{
        maxWidth: 400,
        margin: "80px auto",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>Đăng nhập hệ thống</h2>
      {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}
      <form onSubmit={handleLogin} style={{ marginTop: 20 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#007bff",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
          disabled={loading}
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
};

export default Login;
