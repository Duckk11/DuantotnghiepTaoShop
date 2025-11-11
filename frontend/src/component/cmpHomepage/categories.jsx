

// import React, { useState, useEffect } from "react";
// import Slider from "react-slick";
// import axios from "axios";

// // CSS slick-carousel
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// import "../../assets/css/bootstrap.min.css";
// import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";

// export default function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // --- Gọi API lấy danh mục ---
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         console.log("📦 API Categories response:", res.data);

//         if (res.data.success && Array.isArray(res.data.data)) {
//           setCategories(res.data.data);
//         } else {
//           console.warn("⚠️ Dữ liệu categories không hợp lệ:", res.data);
//         }
//       } catch (error) {
//         console.error("❌ Lỗi khi lấy danh sách category:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//   }, []);

//   // --- Custom arrows ---
//   const NextArrow = ({ onClick }) => (
//     <div
//       onClick={onClick}
//       style={{
//         position: "absolute",
//         top: "50%",
//         right: "-15px",
//         transform: "translateY(-50%)",
//         background: "rgba(0,0,0,0.5)",
//         width: "35px",
//         height: "35px",
//         borderRadius: "50%",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         zIndex: 999,
//         cursor: "pointer",
//       }}
//     >
//       <i className="bi bi-chevron-right text-white"></i>
//     </div>
//   );

//   const PrevArrow = ({ onClick }) => (
//     <div
//       onClick={onClick}
//       style={{
//         position: "absolute",
//         top: "50%",
//         left: "-15px",
//         transform: "translateY(-50%)",
//         background: "rgba(0,0,0,0.5)",
//         width: "35px",
//         height: "35px",
//         borderRadius: "50%",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         zIndex: 999,
//         cursor: "pointer",
//       }}
//     >
//       <i className="bi bi-chevron-left text-white"></i>
//     </div>
//   );

//   const settings = {
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     slidesToShow: 6,
//     slidesToScroll: 1,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//     responsive: [
//       { breakpoint: 1200, settings: { slidesToShow: 5 } },
//       { breakpoint: 992, settings: { slidesToShow: 4 } },
//       { breakpoint: 768, settings: { slidesToShow: 3 } },
//       { breakpoint: 576, settings: { slidesToShow: 2 } },
//     ],
//   };

//   if (loading) {
//     return <div>Loading categories...</div>;
//   }

//   return (
//     <div
//       className="category-list mt-5"
//       style={{
//         width: "1200px",
//         margin: "0 auto",
//         background: "#fff",
//         padding: "20px",
//         position: "relative",
//       }}
//     >
//       <Slider {...settings}>
//         {categories.map((cat) => (
//           <div key={cat.id} className="item text-center">
//             <img
//               src={cat.img || "https://via.placeholder.com/180"} // nếu backend chưa có img
//               alt={cat.name}
//               style={{
//                 width: "180px",
//                 height: "180px",
//                 objectFit: "contain",
//                 borderRadius: "10%",
//                 padding: "5px",
//                 marginLeft: "10px",
//               }}
//             />
//             <p style={{ marginTop: "10px", fontWeight: 500 }}>{cat.category_name}</p>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../assets/css/bootstrap.min.css";
import "../../assets/font/bootstrap-icons-1.11.3/font/bootstrap-icons.min.css";

export default function Categories() {
  const navigate = useNavigate(); // <-- khởi tạo navigate
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Gọi API lấy danh mục ---
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        if (res.data.success && Array.isArray(res.data.data)) {
          setCategories(res.data.data);
        }
      } catch (error) {
        console.error("Lỗi khi lấy danh sách category:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const NextArrow = ({ onClick }) => (
    <div onClick={onClick} style={{ position: "absolute", top: "50%", right: "-15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.5)", width: "35px", height: "35px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999, cursor: "pointer" }}>
      <i className="bi bi-chevron-right text-white"></i>
    </div>
  );

  const PrevArrow = ({ onClick }) => (
    <div onClick={onClick} style={{ position: "absolute", top: "50%", left: "-15px", transform: "translateY(-50%)", background: "rgba(0,0,0,0.5)", width: "35px", height: "35px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999, cursor: "pointer" }}>
      <i className="bi bi-chevron-left text-white"></i>
    </div>
  );

  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 6,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 5 } },
      { breakpoint: 992, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 576, settings: { slidesToShow: 2 } },
    ],
  };

  if (loading) return <div>Loading categories...</div>;

  return (
    <div className="category-list mt-5" style={{ width: "1200px", margin: "0 auto", background: "#fff", padding: "20px", position: "relative" }}>
      <Slider {...settings}>
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="item text-center"
            style={{ cursor: "pointer" }}
            onClick={() => navigate(`/products?category=${cat._id}`)} // <-- chuyển sang trang products với query category
          >
            <img
              src={cat.img || "https://via.placeholder.com/180"}
              alt={cat.category_name}
              style={{ width: "180px", height: "180px", objectFit: "contain", borderRadius: "10%", padding: "5px", marginLeft: "10px" }}
            />
            <p style={{ marginTop: "10px", fontWeight: 500 }}>{cat.category_name}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}
