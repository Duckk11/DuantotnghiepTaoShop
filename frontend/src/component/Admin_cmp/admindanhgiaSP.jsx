

// /* src/pages/admin/AdminReviews.jsx */
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AdminSidebar from "../Admin_cmp/sidebar";

// const API_BASE = "http://localhost:5000";
// const REVIEWS_PER_PAGE = 5;

// const getImageUrl = (img) => {
//   if (!img) return "https://via.placeholder.com/60?text=No+Image";
//   if (img.startsWith("http")) return img;
//   return `${API_BASE}/${img.replace(/^\/+/, "")}`;
// };

// export default function AdminReviews() {
//   const [products, setProducts] = useState([]);
//   const [openProducts, setOpenProducts] = useState({});
//   const [pageMap, setPageMap] = useState({});
//   const [loading, setLoading] = useState(true);

//   const fetchAllDataAtOnce = async () => {
//     try {
//       setLoading(true);
//       const [productsRes, reviewsRes] = await Promise.all([
//         axios.get(`${API_BASE}/api/products`),
//         axios.get(`${API_BASE}/api/danhgia`),
//       ]);

//       const allProducts = productsRes.data?.data || [];
//       const reviewsByProduct = reviewsRes.data?.data || [];

//       const reviewsMap = {};
//       reviewsByProduct.forEach((item) => {
//         reviewsMap[item.product._id] = {
//           reviews: item.reviews.map((r) => ({
//             ...r,
//             userName: r.user?.name || "Khách",
//             userAvatar: r.user?.avatar
//               ? getImageUrl(r.user.avatar)
//               : "https://via.placeholder.com/40",
//           })),
//           totalReviews: item.totalReviews || 0,
//           avgRating: item.avgRating || "0.0",
//         };
//       });

//       const formatted = allProducts.map((p) => {
//         const thumb = p.thumbnail || p.images?.[0];
//         const reviewData = reviewsMap[p._id] || {
//           reviews: [],
//           totalReviews: 0,
//           avgRating: "0.0",
//         };
//         return {
//           ...p,
//           thumbnailUrl: thumb ? getImageUrl(thumb) : "https://via.placeholder.com/60",
//           ...reviewData,
//         };
//       });

//       setProducts(formatted);
//       if (formatted.length > 0 && !openProducts[formatted[0]._id]) {
//         setOpenProducts((prev) => ({ ...prev, [formatted[0]._id]: true }));
//       }
//     } catch (err) {
//       console.error("Lỗi tải dữ liệu:", err);
//       alert("Không thể tải dữ liệu!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAllDataAtOnce();
//     const interval = setInterval(fetchAllDataAtOnce, 5 * 60 * 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const toggleProduct = (productId) => {
//     setOpenProducts((prev) => ({ ...prev, [productId]: !prev[productId] }));
//     if (!pageMap[productId]) setPageMap((prev) => ({ ...prev, [productId]: 1 }));
//   };

//   const setPageForProduct = (productId, page) => {
//     setPageMap((prev) => ({ ...prev, [productId]: page }));
//   };

//   const removeReviewFromList = (reviewId) => {
//     setProducts((prev) =>
//       prev.map((p) => {
//         const newReviews = p.reviews.filter((r) => r._id !== reviewId);
//         const total = newReviews.length;
//         const avg = total > 0
//           ? (newReviews.reduce((s, r) => s + (r.rating || 0), 0) / total).toFixed(1)
//           : "0.0";
//         return { ...p, reviews: newReviews, totalReviews: total, avgRating: avg };
//       })
//     );
//   };

//   const handleDelete = async (reviewId) => {
//     if (!confirm("XÓA VĨNH VIỄN đánh giá này?\nKhông thể khôi phục!")) return;
//     try {
//       const res = await axios.delete(`${API_BASE}/api/danhgia/${reviewId}`);
//       if (res.data?.success) {
//         removeReviewFromList(reviewId);
//         alert("Xóa thành công!");
//       }
//     } catch (error) {
//       alert("Xóa thất bại: " + (error.response?.data?.message || error.message));
//     }
//   };

//   const renderStars = (rating) => {
//     const r = Number(rating) || 0;
//     return [...Array(5)].map((_, i) => (
//       <i
//         key={i}
//         className={`fas fa-star ${i < r ? "text-warning" : "text-muted"}`}
//         style={{ fontSize: "14px" }}
//       />
//     ));
//   };

//   return (
//     <>
//       <div id="wrapper">
//         <AdminSidebar />
//         <div id="content-wrapper" className="d-flex flex-column">
//           <div id="content">
//             <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow d-flex justify-content-between align-items-center">
//               <h3 className="text-gray-800 font-weight-bold mb-0">
//                 Quản lý đánh giá sản phẩm
//               </h3>
//               <div className="d-flex align-items-center">
//                 <small className="text-success mr-3">
//                   Tự động cập nhật mỗi 5 phút
//                 </small>
//                 <button className="btn btn-primary btn-sm" onClick={fetchAllDataAtOnce}>
//                   Tải lại ngay
//                 </button>
//               </div>
//             </nav>

//             <div className="container-fluid">
//               {loading ? (
//                 <div className="text-center py-5">
//                   <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} />
//                   <p className="mt-3">Đang tải...</p>
//                 </div>
//               ) : products.length === 0 ? (
//                 <div className="card shadow text-center py-5">
//                   <i className="fas fa-box-open fa-5x text-muted mb-3" />
//                   <h4 className="text-muted">Chưa có sản phẩm nào</h4>
//                 </div>
//               ) : (
//                 <div className="card shadow">
//                   <div className="card-header py-3">
//                     <h6 className="m-0 font-weight-bold text-primary">
//                       Tất cả sản phẩm ({products.length})
//                     </h6>
//                   </div>

//                   <div className="table-responsive">
//                     <table className="table table-bordered table-hover mb-0">
//                       <thead className="thead-light">
//                         <tr>
//                           <th>#</th>
//                           <th>Sản phẩm</th>
//                           <th className="text-center">Tổng đánh giá</th>
//                           <th className="text-center">Trung bình</th>
//                           <th className="text-center">Xem</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {products.map((p, i) => {
//                           const reviews = p.reviews || [];
//                           const total = reviews.length;
//                           const currentPage = pageMap[p._id] || 1;
//                           const previewReviews = reviews.slice(0, 3);
//                           const hasMore = total > 3;
//                           const totalPages = Math.ceil(total / REVIEWS_PER_PAGE);
//                           const paginatedReviews = reviews.slice(
//                             (currentPage - 1) * REVIEWS_PER_PAGE,
//                             currentPage * REVIEWS_PER_PAGE
//                           );

//                           return (
//                             <React.Fragment key={p._id}>
//                               <tr className="cursor-pointer" onClick={() => toggleProduct(p._id)}>
//                                 <td>{i + 1}</td>
//                                 <td>
//                                   <div className="d-flex align-items-center">
//                                     <img
//                                       src={p.thumbnailUrl}
//                                       alt={p.name}
//                                       className="mr-3 rounded"
//                                       style={{ width: 50, height: 50, objectFit: "cover" }}
//                                     />
//                                     <div>
//                                       <div className="font-weight-bold">{p.name}</div>
//                                       <small className="text-muted">ID: {p._id}</small>
//                                     </div>
//                                   </div>
//                                 </td>
//                                 <td className="text-center font-weight-bold">{p.totalReviews}</td>
//                                 <td className="text-center">
//                                   <span className="h5 text-warning mr-1">{p.avgRating}</span>
//                                   {renderStars(p.avgRating)}
//                                 </td>
//                                 <td className="text-center">
//                                   <i className={`fas fa-chevron-${openProducts[p._id] ? "down" : "right"}`} />
//                                 </td>
//                               </tr>

//                               {openProducts[p._id] && (
//                                 <tr>
//                                   <td colSpan={5} className="p-0 bg-light">
//                                     {total === 0 ? (
//                                       <div className="text-center py-4 text-muted">
//                                         Chưa có đánh giá nào
//                                       </div>
//                                     ) : (
//                                       <div className="p-4">
//                                         {/* Bảng chính – ĐÃ BỎ CỘT TRẠNG THÁI */}
//                                         <div className="table-responsive">
//                                           <table className="table table-sm table-bordered mb-0">
//                                             <thead className="bg-white">
//                                               <tr>
//                                                 <th width="130">Khách hàng</th>
//                                                 <th width="100" className="text-center">Sao</th>
//                                                 <th>Nội dung</th>
//                                                 <th width="100">Ngày</th>
//                                                 <th width="80" className="text-center">Xóa</th>
//                                               </tr>
//                                             </thead>
//                                             <tbody>
//                                               {previewReviews.map((r) => (
//                                                 <ReviewRow key={r._id} r={r} renderStars={renderStars} handleDelete={handleDelete} />
//                                               ))}

//                                               {hasMore && !pageMap[p._id] && (
//                                                 <tr>
//                                                   <td colSpan={5} className="text-center py-3">
//                                                     <button
//                                                       className="btn btn-outline-primary btn-sm"
//                                                       onClick={(e) => {
//                                                         e.stopPropagation();
//                                                         setPageMap((prev) => ({ ...prev, [p._id]: 1 }));
//                                                       }}
//                                                     >
//                                                       Xem thêm {total - 3} đánh giá
//                                                     </button>
//                                                   </td>
//                                                 </tr>
//                                               )}
//                                             </tbody>
//                                           </table>
//                                         </div>

//                                         {/* Phân trang */}
//                                         {pageMap[p._id] && hasMore && (
//                                           <>
//                                             <div className="table-responsive mt-4">
//                                               <table className="table table-sm table-bordered">
//                                                 <thead className="bg-white">
//                                                   <tr>
//                                                     <th width="130">Khách hàng</th>
//                                                     <th width="100" className="text-center">Sao</th>
//                                                     <th>Nội dung</th>
//                                                     <th width="100">Ngày</th>
//                                                     <th width="80" className="text-center">Xóa</th>
//                                                   </tr>
//                                                 </thead>
//                                                 <tbody>
//                                                   {paginatedReviews.map((r) => (
//                                                     <ReviewRow key={r._id} r={r} renderStars={renderStars} handleDelete={handleDelete} />
//                                                   ))}
//                                                 </tbody>
//                                               </table>
//                                             </div>

//                                             <div className="d-flex justify-content-center align-items-center mt-3">
//                                               <nav>
//                                                 <ul className="pagination pagination-sm">
//                                                   {[...Array(totalPages)].map((_, i) => (
//                                                     <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
//                                                       <button
//                                                         className="page-link"
//                                                         onClick={(e) => {
//                                                           e.stopPropagation();
//                                                           setPageForProduct(p._id, i + 1);
//                                                         }}
//                                                       >
//                                                         {i + 1}
//                                                       </button>
//                                                     </li>
//                                                   ))}
//                                                 </ul>
//                                               </nav>
//                                               <button
//                                                 className="btn btn-secondary btn-sm ml-3"
//                                                 onClick={(e) => {
//                                                   e.stopPropagation();
//                                                   setPageMap((prev) => {
//                                                     const n = { ...prev };
//                                                     delete n[p._id];
//                                                     return n;
//                                                   });
//                                                 }}
//                                               >
//                                                 Thu gọn
//                                               </button>
//                                             </div>
//                                           </>
//                                         )}
//                                       </div>
//                                     )}
//                                   </td>
//                                 </tr>
//                               )}
//                             </React.Fragment>
//                           );
//                         })}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // Component con – chỉ còn icon xóa
// const ReviewRow = ({ r, renderStars, handleDelete }) => (
//   <tr>
//     <td>
//       <div className="d-flex align-items-center">
//         <img
//           src={r.userAvatar}
//           className="rounded-circle mr-2"
//           width={32}
//           height={32}
//           alt=""
//         />
//         <span className="small font-weight-medium">{r.userName}</span>
//       </div>
//     </td>
//     <td className="text-center align-middle">{renderStars(r.rating)}</td>
//     <td style={{ maxWidth: "320px" }}>
//       <div className="text-truncate" title={r.comment || ""}>
//         {r.comment || <em className="text-muted">Không có bình luận</em>}
//       </div>
//       {r.images?.length > 0 && (
//         <small className="text-primary d-block">
//           Có {r.images.length} ảnh
//         </small>
//       )}
//     </td>
//     <td className="small text-center">
//       {new Date(r.createdAt).toLocaleDateString("vi-VN")}
//     </td>
//     <td className="text-center">
//       <button
//         className="btn btn-sm btn-danger p-1"
//         title="Xóa đánh giá"
//         onClick={(e) => {
//           e.stopPropagation();
//           handleDelete(r._id);
//         }}
//       >
//         <i className="fas fa-trash-alt"></i>
//       </button>
//     </td>
//   </tr>
// );

/* src/pages/admin/AdminReviews.jsx */
import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "../Admin_cmp/sidebar";

const API_BASE = "http://localhost:5000";
const PRODUCTS_PER_PAGE = 10; // 10 sản phẩm mỗi trang

const getImageUrl = (img) => {
  if (!img) return "https://via.placeholder.com/60?text=No+Image";
  if (img.startsWith("http")) return img;
  return `${API_BASE}/${img.replace(/^\/+/, "")}`;
};

export default function AdminReviews() {
  const [products, setProducts] = useState([]);
  const [openProducts, setOpenProducts] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [prodRes, reviewRes] = await Promise.all([
        axios.get(`${API_BASE}/api/products`),
        axios.get(`${API_BASE}/api/danhgia`),
      ]);

      const allProducts = prodRes.data?.data || [];
      const reviewsData = reviewRes.data?.data || [];

      const reviewsMap = {};
      reviewsData.forEach((item) => {
        reviewsMap[item.product._id] = {
          reviews: (item.reviews || []).map((r) => ({
            ...r,
            userName: r.user?.name || "Khách",
            userAvatar: r.user?.avatar
              ? getImageUrl(r.user.avatar)
              : "https://via.placeholder.com/40",
          })),
          totalReviews: item.totalReviews || 0,
          avgRating: item.avgRating || "0.0",
        };
      });

      const formatted = allProducts
        .map((p) => {
          const thumb = p.thumbnail || p.images?.[0];
          const data = reviewsMap[p._id] || { reviews: [], totalReviews: 0, avgRating: "0.0" };
          return {
            ...p,
            thumbnailUrl: thumb ? getImageUrl(thumb) : "https://via.placeholder.com/60",
            ...data,
          };
        })
        .filter((p) => p.totalReviews > 0) // Chỉ hiển thị sản phẩm có đánh giá
        .sort((a, b) => b.totalReviews - a.totalReviews); // Sắp xếp theo số lượng đánh giá

      setProducts(formatted);
      setTotalPages(Math.ceil(formatted.length / PRODUCTS_PER_PAGE));

      // Mở sản phẩm đầu tiên
      if (formatted.length > 0) {
        setOpenProducts((prev) => ({ ...prev, [formatted[0]._id]: true }));
      }
    } catch (err) {
      console.error(err);
      alert("Không thể tải dữ liệu đánh giá!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(fetchAllData, 5 * 60 * 1000); // 5 phút
    return () => clearInterval(interval);
  }, []);

  // Lấy sản phẩm của trang hiện tại
  const paginatedProducts = products.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const toggleProduct = (id) => {
    setOpenProducts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const deleteReview = async (reviewId) => {
    if (!confirm("XÓA VĨNH VIỄN đánh giá này?\nKhông thể khôi phục!")) return;

    try {
      await axios.delete(`${API_BASE}/api/danhgia/${reviewId}`, { withCredentials: true });
      // Cập nhật lại toàn bộ dữ liệu để đảm bảo chính xác
      fetchAllData();
      alert("Đã xóa đánh giá!");
    } catch (err) {
      alert("Xóa thất bại: " + (err.response?.data?.message || err.message));
    }
  };

  const renderStars = (rating) => {
    const r = Math.round(Number(rating) || 0);
    return [...Array(5)].map((_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < r ? "text-warning" : "text-muted"}`}
        style={{ fontSize: "14px" }}
      />
    ));
  };

  return (
    <div id="wrapper">
      <AdminSidebar />
      <div id="content-wrapper" className="d-flex flex-column">
        <div id="content">
          <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow d-flex justify-content-between align-items-center px-4">
            <h3 className="text-gray-800 font-weight-bold mb-0">
              Quản lý đánh giá sản phẩm
            </h3>
            <div className="d-flex align-items-center gap-3">
              <small className="text-success">
                Tự động cập nhật mỗi 5 phút
              </small>
              <button className="btn btn-primary btn-sm" onClick={fetchAllData}>
                Tải lại ngay
              </button>
            </div>
          </nav>

          <div className="container-fluid">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" style={{ width: "3rem", height: "3rem" }} />
                <p className="mt-3">Đang tải dữ liệu...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="card shadow text-center py-5">
                <i className="fas fa-comment-slash fa-5x text-muted mb-3" />
                <h4 className="text-muted">Chưa có đánh giá nào</h4>
              </div>
            ) : (
              <div className="card shadow">
                <div className="card-header py-3 bg-light d-flex justify-content-between align-items-center">
                  <h6 className="m-0 font-weight-bold text-primary">
                    Tất cả sản phẩm có đánh giá ({products.length})
                  </h6>
                  <span className="text-muted small">
                    Trang {currentPage} / {totalPages}
                  </span>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover mb-0 align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th width="60">#</th>
                        <th>Sản phẩm</th>
                        <th width="140" className="text-center">Tổng đánh giá</th>
                        <th width="160" className="text-center">Điểm trung bình</th>
                        <th width="100" className="text-center">Xem đánh giá</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedProducts.map((p, index) => {
                        const globalIndex = (currentPage - 1) * PRODUCTS_PER_PAGE + index + 1;

                        return (
                          <React.Fragment key={p._id}>
                            <tr
                              className="cursor-pointer bg-white"
                              onClick={() => toggleProduct(p._id)}
                            >
                              <td>{globalIndex}</td>
                              <td>
                                <div className="d-flex align-items-center">
                                  <img
                                    src={p.thumbnailUrl}
                                    alt={p.name}
                                    className="rounded me-3"
                                    style={{ width: 50, height: 50, objectFit: "cover" }}
                                  />
                                  <div>
                                    <div className="fw-bold">{p.name}</div>
                                    <small className="text-muted">ID: {p._id}</small>
                                  </div>
                                </div>
                              </td>
                              <td className="text-center fw-bold">{p.totalReviews}</td>
                              <td className="text-center">
                                <span className="h5 text-warning me-1">{p.avgRating}</span>
                                {renderStars(p.avgRating)}
                              </td>
                              <td className="text-center">
                                <i
                                  className={`fas fa-chevron-${openProducts[p._id] ? "down" : "right"} text-primary`}
                                />
                              </td>
                            </tr>

                            {/* Danh sách đánh giá khi mở rộng */}
                            {openProducts[p._id] && (
                              <tr>
                                <td colSpan="5" className="p-0 bg-light">
                                  <div className="p-4">
                                    {p.reviews.length === 0 ? (
                                      <p className="text-center text-muted py-3">Chưa có đánh giá</p>
                                    ) : (
                                      <div className="table-responsive">
                                        <table className="table table-sm table-bordered">
                                          <thead className="bg-white">
                                            <tr>
                                              <th width="140">Khách hàng</th>
                                              <th width="110" className="text-center">Sao</th>
                                              <th>Nội dung đánh giá</th>
                                              <th width="110">Ngày</th>
                                              <th width="90" className="text-center">Hành động</th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {p.reviews.map((r) => (
                                              <tr key={r._id}>
                                                <td>
                                                  <div className="d-flex align-items-center">
                                                    <img
                                                      src={r.userAvatar}
                                                      className="rounded-circle me-2"
                                                      width={32}
                                                      height={32}
                                                      alt=""
                                                    />
                                                    <span className="small fw-medium">{r.userName}</span>
                                                  </div>
                                                </td>
                                                <td className="text-center">{renderStars(r.rating)}</td>
                                                <td style={{ maxWidth: "400px" }}>
                                                  <div className="text-truncate" title={r.comment}>
                                                    {r.comment || <em className="text-muted">Không có nội dung</em>}
                                                  </div>
                                                  {r.images?.length > 0 && (
                                                    <small className="text-primary d-block mt-1">
                                                      Có {r.images.length} ảnh
                                                    </small>
                                                  )}
                                                </td>
                                                <td className="text-center small">
                                                  {new Date(r.createdAt).toLocaleDateString("vi-VN")}
                                                </td>
                                                <td className="text-center">
                                                  <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      deleteReview(r._id);
                                                    }}
                                                  >
                                                    Xóa
                                                  </button>
                                                </td>
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* PHÂN TRANG SẢN PHẨM */}
                {totalPages > 1 && (
                  <div className="card-footer bg-white border-top py-4">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="text-muted">
                        Hiển thị {(currentPage - 1) * PRODUCTS_PER_PAGE + 1} -{" "}
                        {Math.min(currentPage * PRODUCTS_PER_PAGE, products.length)} trong{" "}
                        <strong>{products.length}</strong> sản phẩm
                      </div>

                      <nav>
                        <ul className="pagination pagination-md mb-0">
                          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                            <button
                              className="page-link"
                              onClick={() => setCurrentPage(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              Trước
                            </button>
                          </li>

                          {(() => {
                            const pages = [];
                            let start = Math.max(1, currentPage - 2);
                            let end = Math.min(totalPages, currentPage + 2);

                            if (currentPage <= 3) end = Math.min(totalPages, 5);
                            if (currentPage >= totalPages - 2) start = Math.max(1, totalPages - 4);

                            if (start > 1) {
                              pages.push(
                                <li key={1} className="page-item">
                                  <button className="page-link" onClick={() => setCurrentPage(1)}>1</button>
                                </li>
                              );
                              if (start > 2)
                                pages.push(
                                  <li key="start-ellipsis" className="page-item disabled">
                                    <span className="page-link">...</span>
                                  </li>
                                );
                            }

                            for (let i = start; i <= end; i++) {
                              pages.push(
                                <li key={i} className={`page-item ${i === currentPage ? "active" : ""}`}>
                                  <button className="page-link" onClick={() => setCurrentPage(i)}>
                                    {i}
                                  </button>
                                </li>
                              );
                            }

                            if (end < totalPages) {
                              if (end < totalPages - 1)
                                pages.push(
                                  <li key="end-ellipsis" className="page-item disabled">
                                    <span className="page-link">...</span>
                                  </li>
                                );
                              pages.push(
                                <li key={totalPages} className="page-item">
                                  <button className="page-link" onClick={() => setCurrentPage(totalPages)}>
                                    {totalPages}
                                  </button>
                                </li>
                              );
                            }

                            return pages;
                          })()}

                          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                            <button
                              className="page-link"
                              onClick={() => setCurrentPage(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              Sau
                            </button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}