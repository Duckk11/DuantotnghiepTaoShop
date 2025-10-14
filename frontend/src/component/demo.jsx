import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Gọi API backend lấy data
    axios
      .get("http://localhost:5000/api/users")
      .then((res) => {
        setUsers(res.data); // Lưu data vào state
      })
      .catch((err) => {
        console.error("❌ Lỗi khi gọi API:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>
      {users.length === 0 ? (
        <p>Không có user nào.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user._id}>
              <strong>{user.name}</strong> ({user.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
