
// src/pages/TinTucList.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../assets/css/tintuc.css";

const TinTucList = () => {
  const [tinTucList, setTinTucList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Đổi title trang danh sách
  useEffect(() => {
    document.title = "Tin Tức & Ưu Đãi | Shop Thời Trang";
  }, []);

  const fetchTinTuc = async (pageNum = 1) => {
    console.log("BẮT ĐẦU GỌI API danh sách - Trang:", pageNum);

    try {
      setLoading(true);
      setError(null);

      const res = await axios.get("http://localhost:5000/api/baiviet", {
        params: { page: pageNum, limit: 9 },
        timeout: 10000,
      });

      console.log("API trả về (raw):", res.data);

      let articles = [];
      let total = 1;
      const raw = res.data;

      if (Array.isArray(raw)) {
        articles = raw;
        console.log("DỮ LIỆU LÀ MẢNG TRỰC TIẾP → có", raw.length, "bài");
      } else if (raw?.success && raw.data) {
        articles = raw.data;
        total = raw.pagination?.totalPages || raw.totalPages || 1;
        console.log("CÓ SUCCESS + DATA → articles:", articles.length, "| totalPages:", total);
      } else if (raw && typeof raw === "object") {
        const keys = ["baiviet", "result", "docs", "items", "posts", "data", "list"];
        for (const k of keys) {
          if (Array.isArray(raw[k])) {
            articles = raw[k];
            console.log(`TÌM THẤY MẢNG TRONG KEY "${k}" → articles:`, articles.length);
            break;
          }
        }
        total = raw.pagination?.totalPages || raw.totalPages || 1;
      }

      // IN RA TOÀN BỘ DỮ LIỆU CỦA MỖI BÀI ĐỂ KIỂM TRA TIÊU ĐỀ
      console.log("DANH SÁCH BÀI VIẾT SAU KHI XỬ LÝ:");
      articles.forEach((tin, index) => {
        console.log(`Bài ${index + 1}:`, {
          _id: tin._id,
          tieuDe: tin.tieuDe,
          title: tin.title,
          tenBaiViet: tin.tenBaiViet,
          moTa: tin.moTa,
          thumbnail: tin.thumbnail,
          hinhAnh: tin.hinhAnh,
          ngayDang: tin.ngayDang || tin.createdAt,
          luotXem: tin.luotXem,
          slug: tin.slug,
        });
      });

      setTinTucList(articles);
      setTotalPages(total);
      console.log("ĐÃ CẬP NHẬT STATE → tinTucList:", articles.length, "bài");
    } catch (err) {
      console.error("LỖI GỌI API DANH SÁCH:", err.message);
      console.error("Chi tiết lỗi:", err.response?.data || err);
      setError("Không kết nối được server!");
    } finally {
      setLoading(false);
      console.log("HOÀN TẤT fetch trang", pageNum);
    }
  };

  useEffect(() => {
    fetchTinTuc(page);
  }, [page]);

  // Log khi render
  console.log("RENDER TinTucList | loading:", loading, "| error:", error, "| số bài:", tinTucList.length);

  if (loading) {
    return (
      <div className="tintuc-container py-32 text-center">
        <div className="text-3xl font-bold text-purple-600 animate-pulse">
          Đang tải tin tức...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tintuc-container py-32 text-center">
        <div className="text-red-600 text-xl font-bold bg-red-50 p-8 rounded-xl border border-red-200">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="tintuc-container">
      <div className="tintuc-wrapper">
        <div className="tintuc-header">
          <h1>Tin Tức &amp; Ưu Đãi</h1>
          <p>Cập nhật xu hướng thời trang và những chương trình khuyến mãi mới nhất</p>
        </div>

        <div className="tintuc-grid">
          {tinTucList.length === 0 ? (
            <div className="col-span-full text-center py-32 text-gray-500 text-2xl">
              Chưa có bài viết nào
            </div>
          ) : (
            tinTucList.map((tin, index) => {
              // Log từng bài khi render để biết chính xác field nào có tiêu đề
              console.log(`RENDER BÀI ${index + 1} (ID: ${tin._id}) → tiêu đề hiện tại: "${tin.tieuDe || tin.title || 'KHÔNG CÓ'}"`);

              return (
                <Link
                  key={tin._id || index}
                  to={`/tin-tuc/${tin._id}`}
                  className="tintuc-card block hover:shadow-2xl transition-all duration-300"
                >
                  <div className="tintuc-card-img-wrapper">
                    <img
                      src={
                        tin.thumbnail
                          ? `http://localhost:5000${tin.thumbnail}`
                          : tin.hinhAnh && Array.isArray(tin.hinhAnh) && tin.hinhAnh[0]
                          ? `http://localhost:5000${tin.hinhAnh[0]}`
                          : tin.hinhAnh
                          ? `http://localhost:5000${tin.hinhAnh}`
                          : "/images/no-image.jpg"
                      }
                      alt={tin.tieuDe || "Tin tức"}
                      className="tintuc-card-img"
                      onError={(e) => {
                        console.log("Ảnh lỗi → dùng no-image cho bài:", tin._id);
                        e.target.src = "/images/no-image.jpg";
                        e.target.onerror = null;
                      }}
                    />
                    <div className="tintuc-card-overlay"></div>
                  </div>

                  <div className="tintuc-card-content">
                    {/* HIỂN THỊ NHIỀU FIELD CÓ THỂ LÀ TIÊU ĐỀ */}
                    <h3 className="tintuc-card-title">
                      {tin.tieuDe || tin.title || tin.tenBaiViet || "Không có tiêu đề"}
                    </h3>
                    <p className="tintuc-card-desc">
                      {tin.moTa || tin.tomTat || tin.description || "Xem chi tiết"}
                    </p>

                    <div className="tintuc-card-footer">
                      <span className="tintuc-card-date">
                        Calendar{" "}
                        {(tin.ngayDang || tin.createdAt)
                          ? new Date(tin.ngayDang || tin.createdAt).toLocaleDateString("vi-VN")
                          : "Mới"}
                      </span>
                      <span className="tintuc-card-views">
                        Eye {(tin.luotXem || 0).toLocaleString()} lượt xem
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>

        {totalPages > 1 && (
          <div className="tintuc-pagination">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
              Previous
            </button>
            {[...Array(Math.min(totalPages, 10))].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={page === i + 1 ? "active" : ""}
              >
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TinTucList;