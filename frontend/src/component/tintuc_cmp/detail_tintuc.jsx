// // src/pages/TinTucDetail.jsx
// import React from "react";
// import { Link } from "react-router-dom";
// import "../../assets/css/chitiettintuc.css"; // CSS mình gửi bên dưới

// const TinTucDetail = () => {
//   // Dữ liệu bài viết chi tiết (hardcode tạm)
//   const baiViet = {
//     tieuDe:
//       "Khuyến mãi Black Friday 2025 – Giảm tới 70% toàn bộ sản phẩm thời trang",
//     ngayDang: "2025-12-10",
//     luotXem: 12850,
//     thumbnail:
//       "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200&q=80",
//     noiDung: `
//         <p><strong>Black Friday 2025</strong> đã chính thức quay trở lại với ưu đãi chưa từng có! Từ ngày <strong>20/11 đến 30/11/2025</strong>, toàn bộ sản phẩm thời trang nam, nữ, phụ kiện giảm giá <span style="color:#e74c3c; font-size:1.2em">từ 30% - 70%</span>.</p>

//         <h3>Những con số đáng chú ý:</h3>
//         <ul>
//             <li>Giảm tới <strong>70%</strong> áo khoác, áo len cao cấp</li>
//             <li>Giày dép, túi xách giảm <strong>50%</strong></li>
//             <li>Mua 2 tặng 1 với toàn bộ phụ kiện</li>
//             <li>Freeship toàn quốc + quà tặng hấp dẫn</li>
//         </ul>

//         <p>Hàng ngàn sản phẩm từ các thương hiệu nổi tiếng đang chờ bạn khám phá. Đừng bỏ lỡ cơ hội sở hữu những món đồ đẹp với giá siêu hời!</p>

//         <div style="text-align:center; margin:30px 0;">
//             <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1000&q=80" alt="Sale" style="border-radius:12px; box-shadow:0 10px 30px rgba(0,0,0,0.2);" />
//             <p><em>Chỉ còn 10 ngày nữa là kết thúc chương trình!</em></p>
//         </div>

//         <p>Hãy nhanh tay đặt hàng ngay hôm nay để không bỏ lỡ ưu đãi lớn nhất trong năm!</p>
//         `,
//   };

//   // Danh sách tin tức liên quan (hardcode - đẹp lung linh)
//   const tinLienQuan = [
//     {
//       id: 1,
//       tieuDe: "Bộ sưu tập Thu Đông 2025 ra mắt",
//       ngay: "10/12/2025",
//       img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80",
//     },
//     {
//       id: 2,
//       tieuDe: "Hướng dẫn chọn size chuẩn nhất 2025",
//       ngay: "08/12/2025",
//       img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80",
//     },
//     {
//       id: 3,
//       tieuDe: "Top 10 mẫu giày hot nhất mùa lễ hội",
//       ngay: "06/12/2025",
//       img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
//     },
//     {
//       id: 4,
//       tieuDe: "Cách phối đồ Noel đẹp không tốn kém",
//       ngay: "04/12/2025",
//       img: "https://images.unsplash.com/photo-1515886657613-9f3519b396dd?w=400&q=80",
//     },
//     {
//       id: 5,
//       tieuDe: "Mẹo bảo quản áo len không bị xù",
//       ngay: "02/12/2025",
//       img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3134?w=400&q=80",
//     },
//   ];

//   return (
//     <div className="tintuc-detail-page">
//       <div className="container">
//         <div className="row">
//           {/* CỘT CHÍNH - CHI TIẾT BÀI VIẾT (col-9) */}
//           <div className="col-lg-9">
//             <article className="detail-article">
//               <h1 className="detail-title">{baiViet.tieuDe}</h1>

//               <div className="detail-meta">
//                 <span className="meta-date">Calendar {baiViet.ngayDang}</span>
//                 <span className="meta-view">
//                   Eye {baiViet.luotXem.toLocaleString()} lượt xem
//                 </span>
//               </div>

//               {/* Ảnh đại diện */}
//               <div className="detail-featured-img">
//                 <img
//                   src={baiViet.thumbnail}
//                   alt={baiViet.tieuDe}
//                   onError={(e) => (e.target.src = "/images/no-image.jpg")}
//                 />
//               </div>

//               {/* Nội dung bài viết */}
//               <div
//                 className="detail-content"
//                 dangerouslySetInnerHTML={{ __html: baiViet.noiDung }}
//               />

//               <div className="detail-back">
//                 <Link to="/tintuc" className="btn-back-home">
//                   Quay lại danh sách tin tức
//                 </Link>
//               </div>
//             </article>
//           </div>

//           {/* CỘT PHỤ - TIN MỚI NHẤT (col-3) */}
//           <div className="col-lg-3">
//             <aside className="sidebar-news">
//               <h3 className="sidebar-title">Tin mới nhất</h3>
//               <div className="sidebar-list">
//                 {tinLienQuan.map((tin) => (
//                   <Link
//                     key={tin.id}
//                     to={`/tin-tuc/${tin.id}`}
//                     className="sidebar-item"
//                   >
//                     <img
//                       src={tin.img}
//                       alt={tin.tieuDe}
//                       onError={(e) => (e.target.src = "/images/no-image.jpg")}
//                     />
//                     <div className="sidebar-info">
//                       <h4>{tin.tieuDe}</h4>
//                       <span className="sidebar-date">{tin.ngay}</span>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </aside>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TinTucDetail;


// src/pages/TinTucDetail.jsx
import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import "../../assets/css/chitiettintuc.css";

const TinTucDetail = () => {
  const { editId } = useParams(); // Lấy _id từ URL
  const [baiViet, setBaiViet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  console.log("TinTucDetail MỞ RA | editId từ URL:", editId);

  // ĐỔI TITLE
  useEffect(() => {
    if (baiViet?.tieuDe) {
      console.log("ĐỔI TITLE THÀNH:", baiViet.tieuDe);
      document.title = `${baiViet.tieuDe} | Shop Thời Trang`;
    }
  }, [baiViet]);

  // GỌI API CHI TIẾT + CONSOLE.LOG CHI TIẾT
  useEffect(() => {
    const fetchDetail = async () => {
      if (!editId) {
        console.error("KHÔNG CÓ editId TRONG URL!");
        setError("Không có ID bài viết!");
        setLoading(false);
        return;
      }

      console.log("BẮT ĐẦU GỌI API CHI TIẾT → http://localhost:5000/api/baiviet/" + editId);

      try {
        setLoading(true);

        const res = await axios.get(`http://localhost:5000/api/baiviet/${editId}`);
        
        console.log("API TRẢ VỀ (raw):", res.data);

        let data = res.data;

        // Xử lý nhiều kiểu trả về
        if (data?.success && data.data) {
          console.log("CÓ success + data → lấy từ data.data");
          data = data.data;
        } else if (data?.baiviet) {
          console.log("CÓ key 'baiviet' → lấy từ đó");
          data = data.baiviet;
        } else {
          console.log("Không có success/data/baiviet → dùng nguyên res.data");
        }

        console.log("DỮ LIỆU BÀI VIẾT CUỐI CÙNG (sẽ hiển thị):", data);

        // IN RA CÁC FIELD QUAN TRỌNG ĐỂ KIỂM TRA
        console.log("KIỂM TRA CÁC FIELD:");
        console.log("  - _id:", data?._id);
        console.log("  - tieuDe:", data?.tieuDe);
        console.log("  - title:", data?.title);
        console.log("  - thumbnail:", data?.thumbnail);
        console.log("  - hinhAnh:", data?.hinhAnh);
        console.log("  - noiDung:", data?.noiDung?.substring(0, 200) + "...");
        console.log("  - ngayDang:", data?.ngayDang || data?.createdAt);
        console.log("  - luotXem:", data?.luotXem);

        setBaiViet(data);
      } catch (err) {
        console.error("LỖI GỌI API CHI TIẾT:");
        console.error("  Message:", err.message);
        console.error("  Status:", err.response?.status);
        console.error("  Data lỗi:", err.response?.data);
        setError("Không tìm thấy bài viết hoặc server lỗi!");
      } finally {
        setLoading(false);
        console.log("HOÀN TẤT fetch chi tiết | loading = false");
      }
    };

    fetchDetail();
  }, [editId]);

  // RENDER LOG
  console.log("RENDER TinTucDetail | loading:", loading, "| error:", error, "| có bài viết:", !!baiViet);

  // LOADING
  if (loading) {
    return (
      <div className="py-32 text-center">
        <div className="text-3xl font-bold text-purple-600 animate-pulse">
          Đang tải bài viết...
        </div>
      </div>
    );
  }

  // LỖI HOẶC KHÔNG CÓ DATA
  if (error || !baiViet) {
    return (
      <div className="py-32 text-center">
        <div className="text-red-600 text-2xl font-bold bg-red-50 p-10 rounded-xl border border-red-200 inline-block">
          {error || "Bài viết không tồn tại!"}
        </div>
      </div>
    );
  }

  return (
    <div className="tintuc-detail-page">
      <div className="container">
        <div className="row">
          {/* CỘT CHÍNH */}
          <div className="col-lg-9">
            <article className="detail-article">
              <h1 className="detail-title">{baiViet.tieuDe || "Không có tiêu đề"}</h1>

              <div className="detail-meta">
                <span className="meta-date">
                  Calendar{" "}
                  {(baiViet.ngayDang || baiViet.createdAt)
                    ? new Date(baiViet.ngayDang || baiViet.createdAt).toLocaleDateString("vi-VN")
                    : "Mới"}
                </span>
                <span className="meta-view">
                  Eye {(baiViet.luotXem || 0).toLocaleString()} lượt xem
                </span>
              </div>

              {(baiViet.thumbnail || baiViet.hinhAnh) && (
                <div className="detail-featured-img">
                  <img
                    src={
                      baiViet.thumbnail
                        ? `http://localhost:5000${baiViet.thumbnail}`
                        : Array.isArray(baiViet.hinhAnh) && baiViet.hinhAnh[0]
                        ? `http://localhost:5000${baiViet.hinhAnh[0]}`
                        : baiViet.hinhAnh
                        ? `http://localhost:5000${baiViet.hinhAnh}`
                        : "/images/no-image.jpg"
                    }
                    alt={baiViet.tieuDe}
                    onLoad={() => console.log("Ảnh đại diện load thành công")}
                    onError={(e) => {
                      console.log("Ảnh đại diện lỗi → dùng no-image");
                      e.target.src = "/images/no-image.jpg";
                    }}
                  />
                </div>
              )}

              <div
                className="detail-content"
                dangerouslySetInnerHTML={{ __html: baiViet.noiDung || "<p>Không có nội dung.</p>" }}
              />

              <div className="detail-back mt-12">
                <Link to="/tin-tuc" className="btn-back-home">
                  Back Quay lại danh sách tin tức
                </Link>
              </div>
            </article>
          </div>

          {/* CỘT PHỤ */}
          <div className="col-lg-3">
            <aside className="sidebar-news">
              <h3 className="sidebar-title">Tin mới nhất</h3>
              <div className="sidebar-list">
                {/* Giữ nguyên hardcode */}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TinTucDetail;