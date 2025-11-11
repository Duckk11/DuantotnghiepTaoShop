


// import { useState, useEffect } from "react";
// import axios from "axios";
// import "../../assets/css/custom.css";
// import "../../assets/css/customProduct.css";

// export default function Product() {
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [products, setProducts] = useState([]);
//   const [originalProducts, setOriginalProducts] = useState([]); // ✅ giữ bản gốc để reset
//   const [loading, setLoading] = useState(true);
//   const [sortType, setSortType] = useState("featured");

//   // 🧭 Lấy danh sách category
//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/categories");
//         if (res.data.success) setCategories(res.data.data);
//       } catch (err) {
//         console.error("❌ Lỗi khi lấy category:", err);
//       }
//     };
//     fetchCategories();
//   }, []);

//   // 🛒 Lấy danh sách sản phẩm (lọc theo category nếu có)
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         const url =
//           selectedCategory === "all"
//             ? "http://localhost:5000/api/products"
//             : `http://localhost:5000/api/products/category/${selectedCategory}`;

//         const res = await axios.get(url);
//         if (res.data.success) {
//           setProducts(res.data.data);
//           setOriginalProducts(res.data.data); // ✅ lưu bản gốc
//         }
//       } catch (err) {
//         console.error("❌ Lỗi khi lấy sản phẩm:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, [selectedCategory]);

//   // ⚙️ Hàm sắp xếp
//   const handleSort = (type) => {
//     setSortType(type);

//     let sorted = [...products];

//     if (type === "asc") {
//       sorted.sort((a, b) => a.price - b.price); // Giá thấp đến cao
//     } else if (type === "desc") {
//       sorted.sort((a, b) => b.price - a.price); // Giá cao đến thấp
//     } else if (type === "view") {
//       sorted.sort((a, b) => (b.views || 0) - (a.views || 0)); // Xem nhiều
//     } else {
//       sorted = [...originalProducts]; // Nổi bật → quay lại mặc định
//     }

//     setProducts(sorted);
//   };

//   return (
//     <main>
//       <div className="shop-section">
//         {/* Breadcrumb */}
//         <div className="mt-4">
//           <div className="container">
//             <nav aria-label="breadcrumb">
//               <ol className="breadcrumb mb-0">
//                 <li className="breadcrumb-item">
//                   <a href="/">Home</a>
//                 </li>
//                 <li className="breadcrumb-item">
//                   <a href="#!">All Categories</a>
//                 </li>
//                 <li className="breadcrumb-item active" aria-current="page">
//                   {selectedCategory === "all"
//                     ? "Tất cả sản phẩm"
//                     : categories.find((c) => c._id === selectedCategory)
//                         ?.category_name || "Đang tải..."}
//                 </li>
//               </ol>
//             </nav>
//           </div>
//         </div>

//         {/* Bộ lọc category */}
//         <div className="container mt-3">
//           <div className="d-flex flex-wrap gap-2 mb-3">
//             <button
//               className={`btn btn-sm ${
//                 selectedCategory === "all"
//                   ? "btn-primary"
//                   : "btn-outline-secondary"
//               }`}
//               onClick={() => setSelectedCategory("all")}
//             >
//               Tất cả
//             </button>

//             {categories.map((cat) => (
//               <button
//                 key={cat._id}
//                 className={`btn btn-sm ${
//                   selectedCategory === cat._id
//                     ? "btn-primary"
//                     : "btn-outline-secondary"
//                 }`}
//                 onClick={() => setSelectedCategory(cat._id)}
//               >
//                 {cat.category_name}
//               </button>
//             ))}
//           </div>

//           <div className="mb-3">
//             <h5 className="fw-bold text-uppercase">
//               {selectedCategory === "all"
//                 ? "Tất cả sản phẩm"
//                 : categories.find((cat) => cat._id === selectedCategory)
//                     ?.category_name || ""}
//             </h5>
//           </div>
//         </div>

//         {/* Thanh sắp xếp */}
//         <div className="container mt-3">
//           <div
//             className="product-filter d-lg-flex justify-content-between align-items-center mb-3 px-3 py-2 rounded-4 shadow-sm"
//             style={{
//               backgroundColor: "#fff",
//               border: "1px solid #f0f0f0",
//             }}
//           >
//             <div className="d-flex align-items-center flex-wrap gap-2">
//               <h6 className="mb-0 me-2 fw-semibold">Sắp xếp theo:</h6>
//               <button
//                 className={`btn btn-sm filter-btn ${
//                   sortType === "featured" ? "active" : ""
//                 }`}
//                 onClick={() => handleSort("featured")}
//               >
//                 Nổi bật
//               </button>
//               <button
//                 className={`btn btn-sm filter-btn ${
//                   sortType === "view" ? "active" : ""
//                 }`}
//                 onClick={() => handleSort("view")}
//               >
//                 Xem nhiều
//               </button>
//               <button
//                 className={`btn btn-sm filter-btn ${
//                   sortType === "asc" ? "active" : ""
//                 }`}
//                 onClick={() => handleSort("asc")}
//               >
//                 Giá thấp đến cao
//               </button>
//               <button
//                 className={`btn btn-sm filter-btn ${
//                   sortType === "desc" ? "active" : ""
//                 }`}
//                 onClick={() => handleSort("desc")}
//               >
//                 Giá cao đến thấp
//               </button>
//             </div>

//             <div className="d-flex align-items-center mt-2 mt-lg-0 gap-2">
//               <div className="filter-select">
//                 <select className="form-select form-select-sm shadow-none filter-dropdown">
//                   <option value="10">Hiển thị 10</option>
//                   <option value="20">Hiển thị 20</option>
//                   <option value="30">Hiển thị 30</option>
//                   <option value="50">Hiển thị 50</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Grid sản phẩm */}
//         <div className="container mt-3">
//           {loading ? (
//             <p>Đang tải sản phẩm...</p>
//           ) : (
//             <div className="row g-4 row-cols-xl-4 row-cols-lg-4 row-cols-md-3 row-cols-2 mt-1">
//               {products.map((product) => (
//                 <div key={product._id} className="col d-flex">
//                   <div className="card product-card w-100 position-relative border">
//                     {/* Badge giảm giá */}
//                     {product.discount && (
//                       <span className="discount-badge position-absolute top-0 start-0">
//                         {product.discount}% OFF
//                       </span>
//                     )}

//                     {/* Nhóm icon bên phải */}
//                     <div className="icon-group position-absolute top-0 end-0 d-flex flex-column mt-2 me-2">
//                       <button className="icon-btn">
//                         <i className="bi bi-heart"></i>
//                       </button>
//                       <button className="icon-btn">
//                         <i className="bi bi-eye"></i>
//                       </button>
//                       <button className="icon-btn">
//                         <i className="bi bi-arrow-left-right"></i>
//                       </button>
//                     </div>

//                     {/* Ảnh sản phẩm */}
//                     <a href={`/product-detail/${product._id}`}>
//                       <img
//                         src={product.imageUrl?.[0]}
//                         className="card-img-top p-3"
//                         alt={product.name}
//                         style={{ objectFit: "contain", height: "250px" }}
//                       />
//                     </a>

//                     {/* Nội dung */}
//                     <div className="card-body text-center">
//                       <h6 className="fw-semibold mb-2 text-truncate">
//                         {product.name}
//                       </h6>
//                       <div className="d-flex justify-content-center align-items-center gap-2">
//                         <span className="fw-bold text-danger">
//                           ${product.price}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Nút Add to Cart */}
//                     <div className="px-3 pb-3">
//                       <button className="btn w-100 btn-add-cart fw-bold text-white">
//                         <i className="bi bi-cart-plus me-1"></i> Add to Cart
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }


import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useParams } from "react-router-dom";
import "../../assets/css/custom.css";
import "../../assets/css/customProduct.css";

export default function Product() {
  const location = useLocation();
  const { categoryId } = useParams();

  const queryParams = new URLSearchParams(location.search);
  const categoryFromQuery = queryParams.get("category");

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(categoryFromQuery || categoryId || "all");
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("featured");

  // --- Lấy tất cả category ---
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        if (res.data.success) setCategories(res.data.data);
      } catch (err) {
        console.error("❌ Lỗi khi lấy category:", err);
      }
    };
    fetchCategories();
  }, []);

  // --- Lấy tất cả sản phẩm ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/products");
        if (res.data.success) {
          setAllProducts(res.data.data);
          setFilteredProducts(res.data.data);
        }
      } catch (err) {
        console.error("❌ Lỗi khi lấy sản phẩm:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- Cập nhật selectedCategory khi query param thay đổi ---
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const categoryFromQuery = queryParams.get("category");
    if (categoryFromQuery) setSelectedCategory(categoryFromQuery);
  }, [location.search]);

  // --- Filter sản phẩm theo category ---
  useEffect(() => {
    if (!allProducts || allProducts.length === 0) return;

    if (selectedCategory === "all") {
      setFilteredProducts(allProducts);
    } else {
      setFilteredProducts(
        allProducts.filter(p => (p.category?._id || p.category) === selectedCategory)
      );
    }
  }, [selectedCategory, allProducts]);

  // --- Chọn category ---
  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
  };

  // --- Sort sản phẩm ---
  const handleSort = (type) => {
    setSortType(type);
    let sorted = [...filteredProducts];

    if (type === "asc") sorted.sort((a, b) => a.price - b.price);
    else if (type === "desc") sorted.sort((a, b) => b.price - a.price);
    else if (type === "view") sorted.sort((a, b) => (b.views || 0) - (a.views || 0));

    setFilteredProducts(sorted);
  };

  return (
    <main>
      <div className="shop-section">
        {/* Breadcrumb */}
        <div className="mt-4">
          <div className="container">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item"><a href="#!">Categories</a></li>
                <li className="breadcrumb-item active" aria-current="page">
                  {selectedCategory === "all"
                    ? "Tất cả sản phẩm"
                    : categories.find(c => c._id === selectedCategory)?.category_name || "Đang tải..."}
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Bộ lọc category */}
        <div className="container mt-3">
          <div className="d-flex flex-wrap gap-2 mb-3">
            <button
              className={`btn btn-sm ${selectedCategory === "all" ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => handleSelectCategory("all")}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button
                key={cat._id}
                className={`btn btn-sm ${selectedCategory === cat._id ? "btn-primary" : "btn-outline-secondary"}`}
                onClick={() => handleSelectCategory(cat._id)}
              >
                {cat.category_name}
              </button>
            ))}
          </div>
        </div>

        {/* Thanh sắp xếp */}
        <div className="container mt-3">
          <div className="product-filter d-lg-flex justify-content-between align-items-center mb-3 px-3 py-2 rounded-4 shadow-sm" style={{ backgroundColor: "#fff", border: "1px solid #f0f0f0" }}>
            <div className="d-flex align-items-center flex-wrap gap-2">
              <h6 className="mb-0 me-2 fw-semibold">Sắp xếp theo:</h6>
              <button className={`btn btn-sm filter-btn ${sortType === "featured" ? "active" : ""}`} onClick={() => handleSort("featured")}>Nổi bật</button>
              <button className={`btn btn-sm filter-btn ${sortType === "view" ? "active" : ""}`} onClick={() => handleSort("view")}>Xem nhiều</button>
              <button className={`btn btn-sm filter-btn ${sortType === "asc" ? "active" : ""}`} onClick={() => handleSort("asc")}>Giá thấp đến cao</button>
              <button className={`btn btn-sm filter-btn ${sortType === "desc" ? "active" : ""}`} onClick={() => handleSort("desc")}>Giá cao đến thấp</button>
            </div>
          </div>
        </div>

        {/* Grid sản phẩm */}
        <div className="container mt-3">
          {loading ? (
            <p>Đang tải sản phẩm...</p>
          ) : filteredProducts.length === 0 ? (
            <p>Không có sản phẩm nào trong danh mục này.</p>
          ) : (
            <div className="row g-4 row-cols-xl-4 row-cols-lg-4 row-cols-md-3 row-cols-2 mt-1">
              {filteredProducts.map(product => (
                <div key={product._id} className="col d-flex">
                  <div className="card product-card w-100 position-relative border">
                    {product.discount && <span className="discount-badge position-absolute top-0 start-0">{product.discount}% OFF</span>}
                    <div className="icon-group position-absolute top-0 end-0 d-flex flex-column mt-2 me-2">
                      <button className="icon-btn"><i className="bi bi-heart"></i></button>
                      <button className="icon-btn"><i className="bi bi-eye"></i></button>
                      <button className="icon-btn"><i className="bi bi-arrow-left-right"></i></button>
                    </div>
                    <a href={`/product-detail/${product._id}`}>
                      <img src={product.imageUrl?.[0]} className="card-img-top p-3" alt={product.name} style={{ objectFit: "contain", height: "250px" }} />
                    </a>
                    <div className="card-body text-center">
                      <h6 className="fw-semibold mb-2 text-truncate">{product.name}</h6>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <span className="fw-bold text-danger">${product.price}</span>
                      </div>
                    </div>
                    <div className="px-3 pb-3">
                      <button className="btn w-100 btn-add-cart fw-bold text-white">
                        <i className="bi bi-cart-plus me-1"></i> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
