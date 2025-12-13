// import "../../assets/css/static_home.css";

// export default function BaiViet_Comment() {
//   return (
//     <>
//       {/* News Section */}
//       <section className="news-section">
//         <div className="container">
//           <div className="section-header-simple">
//             <h2 className="section-title">Tin Tức & Bài Viết</h2>
//             <div className="title-underline"></div>
//           </div>

//           <div className="news-grid">
//             {/* Main News */}
//             <div className="news-main">
//               <div className="news-main-image-wrapper" style={{ position: "relative" }}>
//                 <img
//                   src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=600&fit=crop"
//                   alt="iPhone 15 Pro Max"
//                   className="news-main-image"
//                 />
//                 <div className="news-main-overlay"></div>
//                 <div className="news-main-content">
//                   <div className="news-meta">
//                     <span className="news-meta-item">
//                       <svg
//                         width="16"
//                         height="16"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                       >
//                         <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
//                         <line x1="16" y1="2" x2="16" y2="6"></line>
//                         <line x1="8" y1="2" x2="8" y2="6"></line>
//                         <line x1="3" y1="10" x2="21" y2="10"></line>
//                       </svg>
//                       10/01/2025
//                     </span>
//                     <span className="news-meta-item">
//                       <svg
//                         width="16"
//                         height="16"
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                         strokeWidth="2"
//                       >
//                         <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
//                         <circle cx="12" cy="7" r="4"></circle>
//                       </svg>
//                       Admin
//                     </span>
//                   </div>
//                   <h3 className="news-main-title">
//                     iPhone 15 Pro Max chính thức ra mắt tại Việt Nam - Những điểm nhấn đáng chú ý
//                   </h3>
//                   <p className="news-main-excerpt">
//                     Apple vừa chính thức giới thiệu iPhone 15 Pro Max với nhiều nâng cấp đột phá về
//                     hiệu năng, camera và thiết kế...
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Side News Grid */}
//             <div className="news-side-grid">
//               {[
//                 {
//                   img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=300&fit=crop",
//                   date: "09/01/2025",
//                   title: "MacBook Air M3 - Đánh giá chi tiết về hiệu năng",
//                   excerpt: "Chip M3 mới mang lại sức mạnh vượt trội..."
//                 },
//                 {
//                   img: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=300&fit=crop",
//                   date: "08/01/2025",
//                   title: "AirPods Pro 2 có gì mới so với thế hệ cũ?",
//                   excerpt: "Những nâng cấp đáng giá về chất lượng âm thanh..."
//                 },
//                 {
//                   img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
//                   date: "07/01/2025",
//                   title: "iPad Pro 2024 - Công cụ làm việc hoàn hảo",
//                   excerpt: "Màn hình OLED và chip M4 mang đến trải nghiệm..."
//                 },
//                 {
//                   img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
//                   date: "06/01/2025",
//                   title: "Top 5 phụ kiện Apple đáng mua nhất năm 2025",
//                   excerpt: "Khám phá những phụ kiện chính hãng tốt nhất..."
//                 }
//               ].map((item, idx) => (
//                 <div className="news-side-item" key={idx}>
//                   <div className="news-side-image-wrapper">
//                     <img src={item.img} alt={item.title} className="news-side-image" />
//                   </div>
//                   <div className="news-side-meta">{item.date}</div>
//                   <h4 className="news-side-title">{item.title}</h4>
//                   <p className="news-side-excerpt">{item.excerpt}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="testimonials-section">
//         <div className="container">
//           <div className="section-header-center">
//             <h2 className="section-title">Khách Hàng Nói Gì Về Chúng Tôi</h2>
//             <div className="title-underline-center"></div>
//           </div>

//           <div className="testimonials-grid">
//             {[
//               {
//                 name: "Nguyễn Văn A",
//                 product: "iPhone 15 Pro Max",
//                 avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
//                 comment:
//                   "Sản phẩm chất lượng, giao hàng nhanh, nhân viên tư vấn nhiệt tình. Tôi rất hài lòng với dịch vụ của Tao Store!"
//               },
//               {
//                 name: "Trần Thị B",
//                 product: "MacBook Air M3",
//                 avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
//                 comment: "MacBook mua về đã 6 tháng, vẫn hoạt động mượt mà. Giá cả hợp lý, chính hãng 100%."
//               },
//               {
//                 name: "Lê Văn C",
//                 product: "AirPods Pro 2",
//                 avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
//                 comment:
//                   "AirPods Pro 2 âm thanh tuyệt vời, chống ồn hiệu quả. Shop phục vụ chu đáo, sẽ ủng hộ dài dài!"
//               }
//             ].map((item, idx) => (
//               <div className="testimonial-card" key={idx}>
//                 <p className="testimonial-comment">"{item.comment}"</p>
//                 <div className="testimonial-author">
//                   <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
//                   <div>
//                     <p className="testimonial-name">{item.name}</p>
//                     <p className="testimonial-product">Đã mua: {item.product}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import "../../assets/css/static_home.css";

export default function BaiViet_Comment() {
  const mainArticle = {
    img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=1200&h=800&fit=crop",
    date: "10/01/2025",
    author: "Admin",
    title: "iPhone 15 Pro Max chính thức ra mắt tại Việt Nam - Những điểm nhấn đáng chú ý",
    excerpt: "Apple vừa chính thức giới thiệu iPhone 15 Pro Max với nhiều nâng cấp đột phá về hiệu năng, camera và thiết kế. Sản phẩm được đánh giá là chiếc iPhone mạnh mẽ nhất từ trước đến nay...",
  };

  const sideArticles = [
    {
      img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&h=400&fit=crop",
      date: "09/01/2025",
      title: "MacBook Air M3 - Đánh giá chi tiết về hiệu năng",
      excerpt: "Chip M3 mới mang lại sức mạnh vượt trội...",
    },
    {
      img: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=600&h=400&fit=crop",
      date: "08/01/2025",
      title: "AirPods Pro 2 có gì mới so với thế hệ cũ?",
      excerpt: "Những nâng cấp đáng giá về chất lượng âm thanh...",
    },
    {
      img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop",
      date: "07/01/2025",
      title: "iPad Pro 2024 - Công cụ làm việc hoàn hảo",
      excerpt: "Màn hình OLED và chip M4 mang đến trải nghiệm...",
    },
    {
      img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=400&fit=crop",
      date: "06/01/2025",
      title: "Top 5 phụ kiện Apple đáng mua nhất năm 2025",
      excerpt: "Khám phá những phụ kiện chính hãng tốt nhất...",
    },
       {
      img: "https://tse3.mm.bing.net/th/id/OIP.0YS_I_PNgewSWRgy_xv9mAHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      date: "06/01/2025",
      title: "Apple Watch essentials.",
      excerpt: "Khám phá những phụ kiện chính hãng tốt nhất...",
    },
  ];

  return (
    <>
      {/* Hero Main Article - Siêu to, siêu nổi bật */}
      <section className="main-news-hero bg-dark text-white">
        <div className="container">
          <div className="row g-0">
            <div className="col-12">
              <div className="main-news-card position-relative overflow-hidden rounded-4 shadow-lg">
                <img
                  src={mainArticle.img}
                  alt={mainArticle.title}
                  className="w-100"
                  style={{ height: "600px", objectFit: "cover" }}
                />
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background: "linear-gradient(0deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
                  }}
                ></div>
                <div className="position-absolute bottom-0 start-0 p-5 p-lg-5" style={{ maxWidth: "800px", zIndex: 2 }}>
                  <div className="d-flex align-items-center gap-4 text-white-50 small mb-3">
                    <span className="d-flex align-items-center gap-2">
                      <i className="bi bi-calendar3"></i> {mainArticle.date}
                    </span>
                    <span className="d-flex align-items-center gap-2">
                      <i className="bi bi-person-circle"></i> {mainArticle.author}
                    </span>
                  </div>
                  <h1 className="display-5 fw-bold mb-3 text-white">
                    {mainArticle.title}
                  </h1>
                  <p className="fs-5 text-white-50 mb-4 opacity-90">
                    {mainArticle.excerpt}
                  </p>
                  <a href="#" className="btn btn-warning btn-lg rounded-pill px-5 shadow-lg">
                    Đọc ngay <i className="bi bi-arrow-right ms-2"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tin tức liên quan - 2 cột: 1 lớn bên trái, 3 nhỏ bên phải */}
      <section className="news-section py-5">
        <div className="container">
          <div className="section-header-simple mb-5">
            <h2 className="section-title">Tin Tức Liên Quan</h2>
            <div className="title-underline"></div>
          </div>

          <div className="row g-4">
            {/* Cột trái: 1 bài lớn */}
            <div className="col-lg-8">
              <div className="news-featured-large rounded-4 overflow-hidden shadow-lg">
                <img
                  src={sideArticles[0].img}
                  alt={sideArticles[0].title}
                  className="w-100"
                  style={{ height: "400px", objectFit: "cover" }}
                />
                <div className="p-4 bg-white">
                  <div className="text-muted small mb-2">
                    <i className="bi bi-calendar3 me-2"></i>
                    {sideArticles[0].date}
                  </div>
                  <h3 className="fw-bold fs-4 mb-3">{sideArticles[0].title}</h3>
                  <p className="text-muted">{sideArticles[0].excerpt}</p>
                  <a href="#" className="text-danger fw-medium">
                    Xem chi tiết <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Cột phải: 3 bài nhỏ */}
            <div className="col-lg-4">
              {sideArticles.slice(1).map((item, idx) => (
                <div key={idx} className="news-side-item-small d-flex gap-3 mb-4 pb-4 border-bottom last:border-0">
                  <div className="flex-shrink-0">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="rounded-3"
                      style={{ width: "120px", height: "90px", objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-grow-1">
                    <div className="text-muted small mb-1">{item.date}</div>
                    <h4 className="fs-6 fw-semibold mb-2 line-clamp-2">
                      {item.title}
                    </h4>
                    <a href="#" className="text-danger small fw-medium">
                      Đọc thêm →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Giữ nguyên đẹp */}
      <section className="testimonials-section py-5 bg-light">
        <div className="container">
          <div className="section-header-center mb-5">
            <h2 className="section-title" style={{ fontSize: "2rem", fontWeight: "bold", color: "white" }}>Khách Hàng Nói Gì Về Chúng Tôi</h2>
            <div className="title-underline-center"></div>
          </div>

          <div className="row g-4 justify-content-center">
            {[
              {
                name: "Nguyễn Văn A",
                product: "iPhone 15 Pro Max",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
                comment: "Sản phẩm chất lượng, giao hàng nhanh, nhân viên tư vấn nhiệt tình. Tôi rất hài lòng với dịch vụ của Tao Store!",
              },
              {
                name: "Trần Thị B",
                product: "MacBook Air M3",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
                comment: "MacBook mua về đã 6 tháng, vẫn hoạt động mượt mà. Giá cả hợp lý, chính hãng 100%.",
              },
              {
                name: "Lê Văn C",
                product: "AirPods Pro 2",
                avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
                comment: "AirPods Pro 2 âm thanh tuyệt vời, chống ồn hiệu quả. Shop phục vụ chu đáo, sẽ ủng hộ dài dài!",
              },
            ].map((item, idx) => (
              <div className="col-md-6 col-lg-4" key={idx}>
                <div className="testimonial-card bg-white p-4 rounded-4 shadow-sm h-100">
                  <div className="text-warning mb-3">
                    ★★★★★
                  </div>
                  <p className="testimonial-comment fst-italic">"{item.comment}"</p>
                  <div className="testimonial-author d-flex align-items-center mt-4">
                    <img src={item.avatar} alt={item.name} className="testimonial-avatar rounded-circle me-3" />
                    <div>
                      <p className="testimonial-name fw-bold mb-0">{item.name}</p>
                      <p className="testimonial-product text-muted small mb-0">Đã mua: {item.product}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}