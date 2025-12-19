// // utils/sendEmail.js
// import nodemailer from "nodemailer";

// // ==================== HARDCODE GMAIL TRANSPORTER (CHỈ DÙNG ĐỂ TEST LOCAL) ====================
// // CẢNH BÁO: Không commit file này lên GitHub/public repo vì chứa mật khẩu thật!
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "quachdangkhoa5656@gmail.com",     // Email gửi đi
//     pass: "rgadcismgudcimao",                 // App Password 16 ký tự
//   },
//   tls: {
//     rejectUnauthorized: false,
//   },
// });

// // Kiểm tra kết nối SMTP
// transporter.verify((error, success) => {
//   if (error) {
//     console.error("⚠️ LỖI KẾT NỐI SMTP GMAIL:", error.message);
//   } else {
//     console.log("✅ SMTP Gmail sẵn sàng gửi email");
//   }
// });

// // ==================== HÀM GỬI EMAIL XÁC NHẬN ĐƠN HÀNG (HỖ TRỢ CẢ COD & VNPAY) ====================
// export const sendOrderConfirmationEmail = async (user, donHang) => {
//   // Xác định phương thức thanh toán
//   const phuongThuc = donHang.phuongThucThanhToan || "cod";
//   const isCOD = phuongThuc.toLowerCase() === "cod";
//   const isVNPAY = phuongThuc.toLowerCase() === "vnpay";

//   // Tiêu đề email phù hợp
//   const subject = isCOD
//     ? `Đơn hàng #${donHang.maDonHang} đã được đặt thành công! (Thanh toán khi nhận hàng)`
//     : `Xác nhận thanh toán thành công #${donHang.maDonHang} qua VNPAY! 🎉`;

//   // Nội dung chào phù hợp
//   const greetingText = isCOD
//     ? `Chúng tôi đã <strong>nhận đơn hàng</strong> của bạn và sẽ giao hàng sớm nhất. Bạn vui lòng chuẩn bị tiền mặt để <strong>thanh toán khi nhận hàng (COD)</strong>.`
//     : `Chúng tôi đã <strong>nhận thanh toán thành công</strong> qua <strong>VNPAY</strong>. Đơn hàng của bạn đang được xử lý và sẽ giao sớm nhất có thể.`;

//   // Xử lý danh sách sản phẩm trong email
//   const itemsHtml = donHang.items
//     .map(
//       (item) => `
//       <tr>
//         <td style="padding: 12px 0; border-bottom: 1px solid #eee; vertical-align: top;">
//           ${
//             item.hinhAnh
//               ? `<img src="${item.hinhAnh}" alt="${item.tenSanPham}" width="80" style="border-radius: 4px; margin-right: 12px; vertical-align: middle;" />`
//               : ""
//           }
//           <strong style="font-size: 15px;">${item.tenSanPham || "Sản phẩm"}</strong>
//           ${
//             item.thuocTinh?.mauSac || item.thuocTinh?.kichThuoc
//               ? `<br><small style="color: #666;">
//                   ${item.thuocTinh?.mauSac ? "Màu: " + item.thuocTinh.mauSac : ""}
//                   ${item.thuocTinh?.kichThuoc ? " | Size: " + item.thuocTinh.kichThuoc : ""}
//                 </small>`
//               : ""
//           }
//         </td>
//         <td style="text-align: center; font-weight: 600;">${item.soLuong}</td>
//         <td style="text-align: right;">${Number(item.giaBan).toLocaleString("vi-VN")} ₫</td>
//         <td style="text-align: right; font-weight: bold;">${Number(item.thanhTien).toLocaleString("vi-VN")} ₫</td>
//       </tr>
//     `
//     )
//     .join("");

//   const mailOptions = {
//     from: `"Shop của bạn" <quachdangkhoa5656@gmail.com>`,
//     to: user.email,
//     subject,
//     html: `
//       <div style="font-family: Arial, sans-serif; max-width: 640px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background: #ffffff;">
//         <h2 style="color: #2e7d32; text-align: center; margin-bottom: 20px;">
//           ${isCOD ? "Đơn hàng đã được đặt thành công!" : "Thanh toán thành công! 🎉"}
//         </h2>
        
//         <p>Xin chào <strong>${user.name || user.email}</strong>,</p>
//         <p>${greetingText}</p>

//         <div style="background: #f8fff8; padding: 15px; border-radius: 8px; margin: 20px 0;">
//           <h3 style="margin: 0 0 10px 0; color: #1b5e20;">Thông tin đơn hàng</h3>
//           <p style="margin: 5px 0;"><strong>Mã đơn hàng:</strong> <span style="color: #d32f2f;">${donHang.maDonHang}</span></p>
//           <p style="margin: 5px 0;"><strong>Ngày đặt:</strong> ${new Date(donHang.createdAt).toLocaleString("vi-VN")}</p>
//           <p style="margin: 5px 0;"><strong>Phương thức thanh toán:</strong> 
//             <span style="font-weight: bold; color: ${isCOD ? '#ff9800' : '#2e7d32'};">
//               ${isCOD ? "Thanh toán khi nhận hàng (COD)" : "VNPAY (Đã thanh toán)"}
//             </span>
//           </p>
//           <p style="margin: 5px 0;"><strong>Tổng tiền:</strong> 
//             <span style="font-size: 1.2em; color: #d32f2f; font-weight: bold;">
//               ${donHang.tongTien.toLocaleString("vi-VN")} ₫
//             </span>
//           </p>
//         </div>

//         <h3 style="color: #1b5e20;">Chi tiết sản phẩm</h3>
//         <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
//           <thead>
//             <tr style="background: #f0f8f0; text-align: left;">
//               <th style="padding: 12px;">Sản phẩm</th>
//               <th style="padding: 12px; text-align: center;">SL</th>
//               <th style="padding: 12px; text-align: right;">Đơn giá</th>
//               <th style="padding: 12px; text-align: right;">Thành tiền</th>
//             </tr>
//           </thead>
//           <tbody>
//             ${itemsHtml}
//           </tbody>
//           <tfoot>
//             <tr>
//               <td colspan="3" style="text-align: right; padding: 15px 12px 15px 0; font-weight: bold; font-size: 1.1em;">
//                 Tổng cộng:
//               </td>
//               <td style="text-align: right; padding: 15px 12px; font-weight: bold; font-size: 1.2em; color: #d32f2f;">
//                 ${donHang.tongTien.toLocaleString("vi-VN")} ₫
//               </td>
//             </tr>
//           </tfoot>
//         </table>

//         <h3 style="color: #1b5e20; margin-top: 30px;">Địa chỉ giao hàng</h3>
//         <div style="background: #f9f9f9; padding: 15px; border-radius: 8px;">
//           <p style="margin: 5px 0;"><strong>Người nhận:</strong> ${donHang.diaChiGiaoHang?.hoTen || user.name || "Khách hàng"}</p>
//           <p style="margin: 5px 0;"><strong>Điện thoại:</strong> ${donHang.diaChiGiaoHang?.soDienThoai || user.phoneNumber || "Chưa có"}</p>
//           <p style="margin: 5px 0;">
//             <strong>Địa chỉ:</strong><br>
//             <span style="color: #444;">
//               ${donHang.diaChiGiaoHang?.diaChiChiTiet || "Chưa có địa chỉ chi tiết"}
//             </span>
//           </p>
//         </div>

//         <p style="margin-top: 30px; line-height: 1.6;">
//           ${isCOD 
//             ? "Chúng tôi sẽ liên hệ xác nhận và giao hàng trong thời gian sớm nhất."
//             : "Đơn hàng đã được xác nhận và đang được chuẩn bị giao."}
//           <br>
//           Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ chúng tôi qua email hoặc hotline.
//         </p>

//         <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0;">

//         <p style="text-align: center; color: #666; font-size: 14px;">
//           Trân trọng,<br>
//           <strong style="color: #2e7d32;">Táo Shop xin cảm ơn !</strong>
//         </p>
//       </div>
//     `,
//   };

//   try {
//     const info = await transporter.sendMail(mailOptions);
//     console.log(`✅ ĐÃ GỬI EMAIL XÁC NHẬN ĐƠN HÀNG ${donHang.maDonHang} (${phuongThuc.toUpperCase()}) ĐẾN: ${user.email}`);
//     console.log("Message ID:", info.messageId);
//   } catch (error) {
//     console.error(`❌ LỖI GỬI EMAIL ĐẾN ${user.email}:`, error.message);
//     if (error.responseCode) console.error("Response code:", error.responseCode);
//   }
// };

// // ==================== HÀM GỬI EMAIL CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG ====================
// export const sendOrderStatusUpdateEmail = async (user, donHang, trangThaiMoi) => {
//   // Map trạng thái sang tiếng Việt dễ hiểu cho khách hàng
//   const statusMap = {
//     "cho-xac-nhan": "Chờ xác nhận",
//     "da-xac-nhan": "Đã xác nhận",
//     "dang-chuan-bi": "Đang chuẩn bị hàng",
//     "dang-giao": "Đang giao hàng",
//     "hoan-thanh": "Hoàn thành",
//     "da-huy": "Đã hủy",
//     "cho-thanh-toan-online": "Chờ thanh toán online",
//   };

//   const tenTrangThai = statusMap[trangThaiMoi] || trangThaiMoi;

//   const isCOD = donHang.phuongThucThanhToan?.toLowerCase() === "cod";
//   const isVNPAY = donHang.phuongThucThanhToan?.toLowerCase() === "vnpay";

//   const subject = `Cập nhật trạng thái đơn hàng #${donHang.maDonHang} - ${tenTrangThai} 📦`;

//   const statusMessage = {
//     "cho-xac-nhan": "Đơn hàng của bạn đang chờ chúng tôi xác nhận.",
//     "da-xac-nhan": "Đơn hàng đã được xác nhận và sẽ sớm được xử lý.",
//     "dang-chuan-bi": "Đơn hàng đang được chuẩn bị tại kho.",
//     "dang-giao": "Đơn hàng đã được giao cho đơn vị vận chuyển và đang trên đường đến bạn.",
//     "hoan-thanh": "Đơn hàng đã được giao thành công. Cảm ơn bạn đã mua sắm tại Táo Shop! ❤️",
//     "da-huy": "Đơn hàng đã bị hủy. Nếu bạn có thắc mắc, vui lòng liên hệ chúng tôi.",
//     "cho-thanh-toan-online": "Đơn hàng đang chờ bạn hoàn tất thanh toán online.",
//   };

//   const message = statusMessage[trangThaiMoi] || `Trạng thái đơn hàng đã thay đổi thành: ${tenTrangThai}.`;

//   const mailOptions = {
//     from: `"Táo Shop" <quachdangkhoa5656@gmail.com>`,
//     to: user.email,
//     subject,
//     html: `
//       <div style="font-family: Arial, sans-serif; max-width: 640px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background: #ffffff;">
//         <h2 style="color: #2e7d32; text-align: center; margin-bottom: 20px;">
//           Cập nhật trạng thái đơn hàng #${donHang.maDonHang}
//         </h2>
        
//         <p>Xin chào <strong>${user.name || user.email}</strong>,</p>
        
//         <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
//           <h3 style="margin: 0; color: #1565c0;">
//             Trạng thái mới: <strong style="font-size: 1.3em;">${tenTrangThai}</strong>
//           </h3>
//         </div>

//         <p>${message}</p>

//         <div style="background: #f8fff8; padding: 15px; border-radius: 8px; margin: 20px 0;">
//           <p style="margin: 5px 0;"><strong>Mã đơn hàng:</strong> <span style="color: #d32f2f;">${donHang.maDonHang}</span></p>
//           <p style="margin: 5px 0;"><strong>Ngày đặt:</strong> ${new Date(donHang.createdAt).toLocaleString("vi-VN")}</p>
//           <p style="margin: 5px 0;"><strong>Phương thức thanh toán:</strong> 
//             ${isCOD ? "Thanh toán khi nhận hàng (COD)" : "VNPAY (Đã thanh toán)"}
//           </p>
//           <p style="margin: 5px 0;"><strong>Tổng tiền:</strong> 
//             <span style="font-size: 1.2em; color: #d32f2f; font-weight: bold;">
//               ${donHang.tongTien.toLocaleString("vi-VN")} ₫
//             </span>
//           </p>
//         </div>

//         <p style="margin-top: 30px; line-height: 1.6; text-align: center;">
//           Bạn có thể theo dõi chi tiết đơn hàng trong tài khoản của mình.<br>
//           Nếu có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ với chúng tôi nhé!
//         </p>

//         <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0;">

//         <p style="text-align: center; color: #666; font-size: 14px;">
//           Trân trọng,<br>
//           <strong style="color: #2e7d32;">Táo Shop</strong>
//         </p>
//       </div>
//     `,
//   };

//   try {
//     const info = await transporter.sendMail(mailOptions);
//     console.log(`✅ ĐÃ GỬI EMAIL CẬP NHẬT TRẠNG THÁI "${tenTrangThai}" CHO ĐƠN ${donHang.maDonHang} ĐẾN: ${user.email}`);
//     console.log("Message ID:", info.messageId);
//   } catch (error) {
//     console.error(`❌ LỖI GỬI EMAIL CẬP NHẬT TRẠNG THÁI CHO ${user.email}:`, error.message);
//     // Không throw error để không làm fail API cập nhật trạng thái
//   }
// };


// utils/sendEmail.js
import nodemailer from "nodemailer";

// ==================== HARDCODE GMAIL TRANSPORTER (CHỈ DÙNG ĐỂ TEST LOCAL) ====================
// CẢNH BÁO: Không commit file này lên GitHub/public repo vì chứa mật khẩu thật!
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "quachdangkhoa5656@gmail.com",     // Email gửi đi
    pass: "rgadcismgudcimao",                 // App Password 16 ký tự
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Kiểm tra kết nối SMTP
transporter.verify((error, success) => {
  if (error) {
    console.error("⚠️ LỖI KẾT NỐI SMTP GMAIL:", error.message);
  } else {
    console.log("✅ SMTP Gmail sẵn sàng gửi email");
  }
});

// ==================== HÀM GỬI EMAIL XÁC NHẬN ĐƠN HÀNG (HỖ TRỢ CẢ COD & VNPAY) ====================
export const sendOrderConfirmationEmail = async (user, donHang) => {
  // Xác định phương thức thanh toán
  const phuongThuc = donHang.phuongThucThanhToan || "cod";
  const isCOD = phuongThuc.toLowerCase() === "cod";
  const isVNPAY = phuongThuc.toLowerCase() === "vnpay";

  // Tiêu đề email phù hợp
  const subject = isCOD
    ? `Đơn hàng #${donHang.maDonHang} đã được đặt thành công! (Thanh toán khi nhận hàng)`
    : `Xác nhận thanh toán thành công #${donHang.maDonHang} qua VNPAY! 🎉`;

  // Nội dung chào phù hợp
  const greetingText = isCOD
    ? `Chúng tôi đã <strong>nhận đơn hàng</strong> của bạn và sẽ giao hàng sớm nhất. Bạn vui lòng chuẩn bị tiền mặt để <strong>thanh toán khi nhận hàng (COD)</strong>.`
    : `Chúng tôi đã <strong>nhận thanh toán thành công</strong> qua <strong>VNPAY</strong>. Đơn hàng của bạn đang được xử lý và sẽ giao sớm nhất có thể.`;

  // Xử lý danh sách sản phẩm trong email
  const itemsHtml = donHang.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #eee; vertical-align: top;">
          ${
            item.hinhAnh
              ? `<img src="${item.hinhAnh}" alt="${item.tenSanPham}" width="80" style="border-radius: 4px; margin-right: 12px; vertical-align: middle;" />`
              : ""
          }
          <strong style="font-size: 15px;">${item.tenSanPham || "Sản phẩm"}</strong>
          ${
            item.thuocTinh?.mauSac || item.thuocTinh?.kichThuoc
              ? `<br><small style="color: #666;">
                  ${item.thuocTinh?.mauSac ? "Màu: " + item.thuocTinh.mauSac : ""}
                  ${item.thuocTinh?.kichThuoc ? " | Size: " + item.thuocTinh.kichThuoc : ""}
                </small>`
              : ""
          }
        </td>
        <td style="text-align: center; font-weight: 600;">${item.soLuong}</td>
        <td style="text-align: right;">${Number(item.giaBan).toLocaleString("vi-VN")} ₫</td>
        <td style="text-align: right; font-weight: bold;">${Number(item.thanhTien).toLocaleString("vi-VN")} ₫</td>
      </tr>
    `
    )
    .join("");

  const mailOptions = {
    from: `"Táo Shop" <quachdangkhoa5656@gmail.com>`,
    to: user.email,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #2e7d32; text-align: center; margin-bottom: 20px;">
          ${isCOD ? "Đơn hàng đã được đặt thành công!" : "Thanh toán thành công! 🎉"}
        </h2>
        
        <p>Xin chào <strong>${user.name || user.email}</strong>,</p>
        <p>${greetingText}</p>

        <div style="background: #f8fff8; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin: 0 0 10px 0; color: #1b5e20;">Thông tin đơn hàng</h3>
          <p style="margin: 5px 0;"><strong>Mã đơn hàng:</strong> <span style="color: #d32f2f;">${donHang.maDonHang}</span></p>
          <p style="margin: 5px 0;"><strong>Ngày đặt:</strong> ${new Date(donHang.createdAt).toLocaleString("vi-VN")}</p>
          <p style="margin: 5px 0;"><strong>Phương thức thanh toán:</strong> 
            <span style="font-weight: bold; color: ${isCOD ? '#ff9800' : '#2e7d32'};">
              ${isCOD ? "Thanh toán khi nhận hàng (COD)" : "VNPAY (Đã thanh toán)"}
            </span>
          </p>
          <p style="margin: 5px 0;"><strong>Tổng tiền:</strong> 
            <span style="font-size: 1.2em; color: #d32f2f; font-weight: bold;">
              ${donHang.tongTien.toLocaleString("vi-VN")} ₫
            </span>
          </p>
        </div>

        <h3 style="color: #1b5e20;">Chi tiết sản phẩm</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
          <thead>
            <tr style="background: #f0f8f0; text-align: left;">
              <th style="padding: 12px;">Sản phẩm</th>
              <th style="padding: 12px; text-align: center;">SL</th>
              <th style="padding: 12px; text-align: right;">Đơn giá</th>
              <th style="padding: 12px; text-align: right;">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3" style="text-align: right; padding: 15px 12px 15px 0; font-weight: bold; font-size: 1.1em;">
                Tổng cộng:
              </td>
              <td style="text-align: right; padding: 15px 12px; font-weight: bold; font-size: 1.2em; color: #d32f2f;">
                ${donHang.tongTien.toLocaleString("vi-VN")} ₫
              </td>
            </tr>
          </tfoot>
        </table>

        <h3 style="color: #1b5e20; margin-top: 30px;">Địa chỉ giao hàng</h3>
        <div style="background: #f9f9f9; padding: 15px; border-radius: 8px;">
          <p style="margin: 5px 0;"><strong>Người nhận:</strong> ${donHang.diaChiGiaoHang?.hoTen || user.name || "Khách hàng"}</p>
          <p style="margin: 5px 0;"><strong>Điện thoại:</strong> ${donHang.diaChiGiaoHang?.soDienThoai || user.phoneNumber || "Chưa có"}</p>
          <p style="margin: 5px 0;">
            <strong>Địa chỉ:</strong><br>
            <span style="color: #444;">
              ${donHang.diaChiGiaoHang?.diaChiChiTiet || "Chưa có địa chỉ chi tiết"}
            </span>
          </p>
        </div>

        <p style="margin-top: 30px; line-height: 1.6;">
          ${isCOD 
            ? "Chúng tôi sẽ liên hệ xác nhận và giao hàng trong thời gian sớm nhất."
            : "Đơn hàng đã được xác nhận và đang được chuẩn bị giao."}
          <br>
          Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ chúng tôi qua email hoặc hotline.
        </p>

        <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0;">

        <p style="text-align: center; color: #666; font-size: 14px;">
          Trân trọng,<br>
          <strong style="color: #2e7d32;">Táo Shop xin cảm ơn!</strong>
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ ĐÃ GỬI EMAIL XÁC NHẬN ĐƠN HÀNG ${donHang.maDonHang} (${phuongThuc.toUpperCase()}) ĐẾN: ${user.email}`);
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error(`❌ LỖI GỬI EMAIL ĐẾN ${user.email}:`, error.message);
    if (error.responseCode) console.error("Response code:", error.responseCode);
  }
};

// ==================== HÀM GỬI EMAIL CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG ====================
export const sendOrderStatusUpdateEmail = async (user, donHang, trangThaiMoi) => {
  const statusMap = {
    "cho-xac-nhan": "Chờ xác nhận",
    "da-xac-nhan": "Đã xác nhận",
    "dang-chuan-bi": "Đang chuẩn bị hàng",
    "dang-giao": "Đang giao hàng",
    "hoan-thanh": "Hoàn thành",
    "da-huy": "Đã hủy",
    "cho-thanh-toan-online": "Chờ thanh toán online",
  };

  const tenTrangThai = statusMap[trangThaiMoi] || trangThaiMoi;

  const isCOD = donHang.phuongThucThanhToan?.toLowerCase() === "cod";

  const subject = `Cập nhật trạng thái đơn hàng #${donHang.maDonHang} - ${tenTrangThai} 📦`;

  const statusMessage = {
    "cho-xac-nhan": "Đơn hàng của bạn đang chờ chúng tôi xác nhận.",
    "da-xac-nhan": "Đơn hàng đã được xác nhận và sẽ sớm được xử lý.",
    "dang-chuan-bi": "Đơn hàng đang được chuẩn bị tại kho.",
    "dang-giao": "Đơn hàng đã được giao cho đơn vị vận chuyển và đang trên đường đến bạn.",
    "hoan-thanh": "Đơn hàng đã được giao thành công. Cảm ơn bạn đã mua sắm tại Táo Shop! ❤️",
    "da-huy": "Đơn hàng đã bị hủy. Nếu bạn có thắc mắc, vui lòng liên hệ chúng tôi.",
    "cho-thanh-toan-online": "Đơn hàng đang chờ bạn hoàn tất thanh toán online.",
  };

  const message = statusMessage[trangThaiMoi] || `Trạng thái đơn hàng đã thay đổi thành: ${tenTrangThai}.`;

  const mailOptions = {
    from: `"Táo Shop" <quachdangkhoa5656@gmail.com>`,
    to: user.email,
    subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 12px; background: #ffffff;">
        <h2 style="color: #2e7d32; text-align: center; margin-bottom: 20px;">
          Cập nhật trạng thái đơn hàng #${donHang.maDonHang}
        </h2>
        
        <p>Xin chào <strong>${user.name || user.email}</strong>,</p>
        
        <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
          <h3 style="margin: 0; color: #1565c0;">
            Trạng thái đơn hàng của bạn: <strong style="font-size: 1.3em;">${tenTrangThai}</strong>
          </h3>
        </div>

        <p>${message}</p>

        <div style="background: #f8fff8; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>Mã đơn hàng:</strong> <span style="color: #d32f2f;">${donHang.maDonHang}</span></p>
          <p style="margin: 5px 0;"><strong>Ngày đặt:</strong> ${new Date(donHang.createdAt).toLocaleString("vi-VN")}</p>
          <p style="margin: 5px 0;"><strong>Phương thức thanh toán:</strong> 
            ${isCOD ? "Thanh toán khi nhận hàng (COD)" : "VNPAY (Đã thanh toán)"}
          </p>
          <p style="margin: 5px 0;"><strong>Tổng tiền:</strong> 
            <span style="font-size: 1.2em; color: #d32f2f; font-weight: bold;">
              ${donHang.tongTien.toLocaleString("vi-VN")} ₫
            </span>
          </p>
        </div>

        <p style="margin-top: 30px; line-height: 1.6; text-align: center;">
          Bạn có thể theo dõi chi tiết đơn hàng trong tài khoản của mình.<br>
          Nếu có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ với chúng tôi nhé!
        </p>

        <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0;">

        <p style="text-align: center; color: #666; font-size: 14px;">
          Trân trọng,<br>
          <strong style="color: #2e7d32;">Táo Shop</strong>
        </p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ ĐÃ GỬI EMAIL CẬP NHẬT TRẠNG THÁI "${tenTrangThai}" CHO ĐƠN ${donHang.maDonHang} ĐẾN: ${user.email}`);
  } catch (error) {
    console.error(`❌ LỖI GỬI EMAIL CẬP NHẬT TRẠNG THÁI CHO ${user.email}:`, error.message);
  }
};