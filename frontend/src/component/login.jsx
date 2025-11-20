/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../assets/css/static-login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
        setError(result.message || "Đăng nhập thất bại");
      }
    } catch (err) {
      setError("Lỗi kết nối server");
    }
    setLoading(false);
  };

  if (user) {
    navigate("/");
    return null;
  }

  return (
    <div className={styles.container}>
      {/* --- COL 1: Banner / Ưu đãi --- */}
      <div className={styles.leftCol}>
        <div className={styles.smemberContainer}>
          {/* LOGO */}
          <div className={styles.logoGroup}>
            <img
              src="https://cdn2.cellphones.com.vn/200x/media/logo/logo-red.svg"
              alt=" Logo"
              className={styles.logoMain}
            />
            <img
              src="https://dienthoaivui.com.vn/wp-content/uploads/2021/07/logo-dtv.png"
              alt="Dien Thoai Vui Logo"
              className={styles.logoSub}
            />
          </div>

          {/* TITLE */}
          <h2 className={styles.smemberTitle}>
            Nhập hội khách hàng thành viên{" "}
            <span className={styles.highlight}>SMEMBER</span>
          </h2>
          <p className={styles.smemberSubtitle}>
            Để không bỏ lỡ các ưu đãi hấp dẫn từ CellphoneS
          </p>

          {/* BOX ƯU ĐÃI */}
          <div className={styles.benefitBox}>
            <ul>
              <li>🎁 Chiết khấu đến 5% khi mua các sản phẩm tại CellphoneS</li>
              <li>🚚 Miễn phí giao hàng cho thành viên SMEM, SVIP</li>
              <li>🎂 Tặng voucher sinh nhật đến 500.000đ</li>
              <li>♻️ Trợ giá thu cũ lên đời đến 1 triệu</li>
              <li>🎫 Tháng hạng nhận voucher đến 300.000đ</li>
              <li>📘 Ưu đãi thêm 10% cho S-Student/S-Teacher</li>
            </ul>

            <a href="#" className={styles.detailLink}>
              Xem chi tiết chính sách ưu đãi Smember →
            </a>
          </div>

          {/* HÌNH MASCOT */}
          <img
            src="/images/smember-gift.png"
            alt="Mascot"
            className={styles.mascot}
          />
        </div>
      </div>

      {/* --- COL 2: Form login --- */}
      <div className={styles.rightCol}>
        <div className={styles.card}>
          <div className="text-center">
            <img
              src="https://cdn.tgdd.vn/2020/03/banner/logo-cellphones-200x200.png"
              alt="Tao Store Logo"
              className={styles.logo}
            />
          </div>

          <h4 className={styles.title}>Đăng nhập</h4>
          <p className={styles.subtitle}>
            Chào mừng bạn quay lại{" "}
            <span style={{ color: "hsl(355, 95%, 47%)", fontWeight: 600 }}>
              Tao Store
            </span>
          </p>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleLogin} className={styles.form}>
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

            <div className="text-end" style={{ marginBottom: 16 }}>
              <a href="/forgot-password" className={styles.link}>
                Quên mật khẩu?
              </a>
            </div>

            <button type="submit" className={styles.button} disabled={loading}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <div className={styles.textCenter}>
            Chưa có tài khoản? <a href="/signup">Đăng ký ngay</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import styles from "../assets/css/static-login.module.css";

// export default function AuthPage() {
//   const navigate = useNavigate();
//   const [mode, setMode] = useState("login"); // login | signup

//   // FORM LOGIN + SIGNUP
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const user = JSON.parse(localStorage.getItem("user"));

//   // Nếu đã đăng nhập → về trang chủ
//   if (user) {
//     navigate("/");
//     return null;
//   }

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const validatePassword = (password) => {
//     const hasUppercase = /[A-Z]/.test(password);
//     const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
//     return hasUppercase && hasSpecial;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     // =============== VALIDATE SIGNUP ===============
//     if (mode === "signup") {
//       if (!validatePassword(form.password)) {
//         setError("Mật khẩu phải có ít nhất 1 chữ hoa và 1 ký tự đặc biệt.");
//         setLoading(false);
//         return;
//       }

//       if (form.password !== form.confirmPassword) {
//         setError("Mật khẩu và xác nhận mật khẩu không khớp.");
//         setLoading(false);
//         return;
//       }
//     }

//     // =============== FETCH API LOGIN / SIGNUP ===============
//     const url =
//       mode === "login"
//         ? "http://localhost:5000/api/users/login"
//         : "http://localhost:5000/api/users/register";

//     const body =
//       mode === "login"
//         ? { email: form.email, password: form.password }
//         : {
//             name: form.name,
//             email: form.email,
//             password: form.password,
//           };

//     try {
//       const res = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });

//       const result = await res.json();

//       if (!result.success) {
//         setError(result.message || "Thao tác thất bại");
//         setLoading(false);
//         return;
//       }

//       // =============== LOGIN ===============
//       if (mode === "login") {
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
//       }

//       // =============== SIGNUP THÀNH CÔNG ===============
//       if (mode === "signup") {
//         setMode("login");
//         setForm({
//           name: "",
//           email: "",
//           password: "",
//           confirmPassword: "",
//         });
//       }
//     } catch (err) {
//       setError("Lỗi kết nối server");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className={styles.container}>
//       {/* LEFT COLUMN */}
//       <div className={styles.leftCol}>
//         <div className={styles.smemberContainer}>
//           <div className={styles.logoGroup}>
//             <img
//               src="https://cdn2.cellphones.com.vn/200x/media/logo/logo-red.svg"
//               className={styles.logoMain}
//             />
//             <img
//               src="https://dienthoaivui.com.vn/wp-content/uploads/2021/07/logo-dtv.png"
//               className={styles.logoSub}
//             />
//           </div>

//           <h2 className={styles.smemberTitle}>
//             Nhập hội thành viên <span className={styles.highlight}>SMEMBER</span>
//           </h2>
//           <p className={styles.smemberSubtitle}>
//             Không bỏ lỡ ưu đãi hấp dẫn tại CellphoneS
//           </p>

//           <div className={styles.benefitBox}>
//             <ul>
//               <li>🎁 Giảm đến 5% cho sản phẩm</li>
//               <li>🚚 Miễn phí giao hàng</li>
//               <li>🎂 Voucher sinh nhật 500.000đ</li>
//               <li>♻️ Thu cũ đổi mới hỗ trợ 1 triệu</li>
//               <li>🎫 Nhận voucher hạng 300.000đ</li>
//               <li>📘 Ưu đãi thêm 10% cho S-Student/S-Teacher</li>
//             </ul>
//             <a className={styles.detailLink}>Xem chi tiết chính sách →</a>
//           </div>

//           <img
//             src="https://cellphones.com.vn/smember/_next/static/media/mascot-uu-dai.e9fc023d.png"
//             className={styles.mascot}
//           />
//         </div>
//       </div>

//       {/* RIGHT COLUMN FORM */}
//       <div className={styles.rightCol}>
//         <div className={styles.card}>
//           <h3 className={styles.title}>
//             {mode === "login" ? "Đăng nhập" : "Đăng ký tài khoản"}
//           </h3>

//           {error && <div className={styles.error}>{error}</div>}

//           <form className={styles.form} onSubmit={handleSubmit}>
//             {mode === "signup" && (
//               <div className={styles.inputGroup}>
//                 <label className={styles.floatingLabel}>Họ tên</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={form.name}
//                   onChange={handleChange}
//                   className={styles.input}
//                   required
//                 />
//               </div>
//             )}

//             <div className={styles.inputGroup}>
//               <label className={styles.floatingLabel}>Email</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className={styles.input}
//                 required
//               />
//             </div>

//             <div className={styles.inputGroup}>
//               <label className={styles.floatingLabel}>Mật khẩu</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 className={styles.input}
//                 required
//               />
//             </div>

//             {mode === "signup" && (
//               <div className={styles.inputGroup}>
//                 <label className={styles.floatingLabel}>Xác nhận mật khẩu</label>
//                 <input
//                   type="password"
//                   name="confirmPassword"
//                   value={form.confirmPassword}
//                   onChange={handleChange}
//                   className={styles.input}
//                   required
//                 />
//               </div>
//             )}

//             <button className={styles.button} disabled={loading}>
//               {loading
//                 ? "Đang xử lý..."
//                 : mode === "login"
//                 ? "Đăng nhập"
//                 : "Đăng ký"}
//             </button>
//           </form>

//           <div className={styles.textCenter}>
//             {mode === "login" ? (
//               <>
//                 Chưa có tài khoản?{" "}
//                 <a onClick={() => setMode("signup")}>Đăng ký ngay</a>
//               </>
//             ) : (
//               <>
//                 Đã có tài khoản?{" "}
//                 <a onClick={() => setMode("login")}>Đăng nhập</a>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

