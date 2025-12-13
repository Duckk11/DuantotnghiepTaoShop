/* eslint-disable no-unused-vars */
// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import styles from "../assets/css/static-login.module.css";

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const user = JSON.parse(localStorage.getItem("user"));

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await fetch("http://localhost:5000/api/users/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const result = await response.json();

//       if (result.success) {
//         localStorage.setItem(
//           "user",
//           JSON.stringify({
//             ...result.data,
//             role: result.role,
//             isAdmin: result.isAdmin,
//             token: result.token,
//           })
//         );
//         navigate("/");
//         window.location.reload();
//       } else {
//         setError(result.message || "Đăng nhập thất bại");
//       }
//     } catch (err) {
//       setError("Lỗi kết nối server");
//     }
//     setLoading(false);
//   };

//   if (user) {
//     navigate("/");
//     return null;
//   }

//   return (
//     <div className={styles.container}>
//       {/* --- COL 1: Banner / Ưu đãi --- */}
//       <div className={styles.leftCol}>
//         <div className={styles.smemberContainer}>
//           {/* LOGO */}
//           <div className={styles.logoGroup}>
//             <img
//               src="https://cdn2.cellphones.com.vn/200x/media/logo/logo-red.svg"
//               alt=" Logo"
//               className={styles.logoMain}
//             />
//             <img
//               src="https://dienthoaivui.com.vn/wp-content/uploads/2021/07/logo-dtv.png"
//               alt="Dien Thoai Vui Logo"
//               className={styles.logoSub}
//             />
//           </div>

//           {/* TITLE */}
//           <h2 className={styles.smemberTitle}>
//             Nhập hội khách hàng thành viên{" "}
//             <span className={styles.highlight}>TMEMBER</span>
//           </h2>
//           <p className={styles.smemberSubtitle}>
//             Để không bỏ lỡ các ưu đãi hấp dẫn từ CellphoneS
//           </p>

//           {/* BOX ƯU ĐÃI */}
//           <div className={styles.benefitBox}>
//             <ul>
//               <li>🎁 Chiết khấu đến 5% khi mua các sản phẩm tại T STORE</li>
//               <li>🚚 Miễn phí giao hàng cho thành viên TMEM, TVIP</li>
//               <li>🎂 Tặng voucher sinh nhật đến 500.000đ</li>
//               <li>♻️ Trợ giá thu cũ lên đời đến 1 triệu</li>
//               <li>🎫 Tháng hạng nhận voucher đến 300.000đ</li>
//               <li>📘 Ưu đãi thêm 10% cho T-Student/T-Teacher</li>
//             </ul>

//             <a href="#" className={styles.detailLink}>
//               Xem chi tiết chính sách ưu đãi Tmember →
//             </a>
//           </div>

//           {/* HÌNH MASCOT */}
//           <img
//             src="/images/smember-gift.png"
//             alt="Mascot"
//             className={styles.mascot}
//           />
//         </div>
//       </div>

//       {/* --- COL 2: Form login --- */}
//       <div className={styles.rightCol}>
//         <div className={styles.card}>
//           <div className="text-center">
//             <img
//               src="https://cdn.tgdd.vn/2020/03/banner/logo-cellphones-200x200.png"
//               alt="Tao Store Logo"
//               className={styles.logo}
//             />
//           </div>

//           <h4 className={styles.title}>Đăng nhập</h4>
//           <p className={styles.subtitle}>
//             Chào mừng bạn quay lại{" "}
//             <span style={{ color: "hsl(355, 95%, 47%)", fontWeight: 600 }}>
//               Tao Store
//             </span>
//           </p>

//           {error && <div className={styles.error}>{error}</div>}

//           <form onSubmit={handleLogin} className={styles.form}>
//             <div className={styles.inputGroup}>
//               <label className={styles.floatingLabel}>Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className={styles.input}
//                 placeholder=" "
//                 required
//               />
//             </div>

//             <div className={styles.inputGroup}>
//               <label className={styles.floatingLabel}>Mật khẩu</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className={styles.input}
//                 placeholder=" "
//                 required
//               />
//             </div>

//             <div className="text-end" style={{ marginBottom: 16 }}>
//               <a href="/forgot-password" className={styles.link}>
//                 Quên mật khẩu?
//               </a>
//             </div>

//             <button type="submit" className={styles.button} disabled={loading}>
//               {loading ? "Đang đăng nhập..." : "Đăng nhập"}
//             </button>
//           </form>

//           <div className={styles.textCenter}>
//             Chưa có tài khoản? <a href="/signup">Đăng ký ngay</a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

/* src/pages/Login.jsx hoặc src/components/Login.jsx */
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../assets/css/static-login.module.css";
import logo from "../assets/img/logo.png";
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Kiểm tra đã đăng nhập chưa → tự động chuyển về home
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      navigate("/");
    }
  }, [navigate]);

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
        localStorage.setItem(
          "user",
          JSON.stringify({
            ...result.data,
            role: result.role,
            isAdmin: result.isAdmin,
            token: result.token,
          })
        );
        navigate("/");
        window.location.reload();
      } else {
        setError(result.message || "Đăng nhập thất bại. Vui lòng thử lại!");
      }
    } catch (err) {
      setError("Không thể kết nối đến server. Vui lòng kiểm tra lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* ==================== CỘT TRÁI - ƯU ĐÃI TMEMBER ==================== */}
      <div className={styles.leftCol}>
        <div className={styles.smemberContainer}>
          {/* Tiêu đề */}
          <h2 className={styles.smemberTitle}>
            Nhập hội khách hàng thành viên{" "}
            <span className={styles.highlight}>TMEMBER</span>
          </h2>
          <p className={styles.smemberSubtitle}>
            Để không bỏ lỡ các ưu đãi hấp dẫn từ TAO STORE
          </p>

          {/* Box ưu đãi */}
          <div className={styles.benefitBox}>
            <ul>
              <li>Chiết khấu đến 5% khi mua các sản phẩm tại TAO STORE</li>
              <li>Miễn phí giao hàng cho thành viên TMEMBER, TVIP</li>
              <li>Tặng voucher sinh nhật đến 500.000đ</li>
              <li>Trợ giá thu cũ lên đời đến 1 triệu</li>
              <li>Thăng hạng nhận voucher đến 300.000đ</li>
              <li>Ưu đãi thêm 10% cho T-Student/T-Teacher</li>
            </ul>
            <a href="#" className={styles.detailLink}>
              Xem chi tiết chính sách ưu đãi Tmember →
            </a>
          </div>
        </div>
      </div>

      {/* ==================== CỘT PHẢI - FORM ĐĂNG NHẬP ==================== */}
      <div className={styles.rightCol}>
        <div className={styles.card}>
          <div className="text-center" style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                  marginBottom: "-60px",
              }}>
            <img
              src={logo}
              alt="Tao Store Logo"
              className={styles.logo}
              style={{ width: "450px", height: "250px" }}
            />
          </div>

          <h4 className={styles.title}>Đăng nhập</h4>
          <p className={styles.subtitle}>
            Chào mừng bạn quay lại{" "}
            <span style={{ color: "#d70018", fontWeight: 600 }}>Tao Store</span>
          </p>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleLogin} className={styles.form}>
            {/* Email */}
            <div className={styles.inputGroup}>
              <label className={styles.floatingLabel}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                placeholder=" "
                required
              />
            </div>

            {/* Mật khẩu */}
            <div className={styles.inputGroup}>
              <label className={styles.floatingLabel}>Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                placeholder=" "
                required
              />
            </div>

            <div className="text-end mb-4">
              <a href="/forgot-password" className={styles.link}>
                Quên mật khẩu?
              </a>
            </div>

            <button type="submit" className={styles.button} disabled={loading}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <div className={styles.textCenter + " mt-4"}>
            Chưa có tài khoản?{" "}
            <a href="/signup" className={styles.link}>
              Đăng ký ngay
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
