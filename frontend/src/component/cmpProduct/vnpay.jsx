

import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import "../../assets/css/bootstrap.min.css";
import "../../assets/css/style.css";
import "../../assets/css/custom.css";

const VNPayResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);

  const [result, setResult] = useState({
    status: "loading",
    title: "Đang xử lý kết quả thanh toán...",
    message: "Vui lòng chờ trong giây lát...",
    details: {},
  });

  const [isConfirming, setIsConfirming] = useState(false);
  const hasProcessed = useRef(false); // Ngăn gọi confirm nhiều lần khi reload

  // Hàm xóa dữ liệu tạm và giỏ hàng
  const clearPaymentData = () => {
    console.log("🗑️ Đang xóa dữ liệu thanh toán tạm thời...");
    localStorage.removeItem("tempVNPayOrder");
    localStorage.removeItem("cart");
    window.dispatchEvent(new Event("cartUpdated")); // Cập nhật header giỏ hàng nếu có
    console.log("✅ Đã xóa tempVNPayOrder và cart thành công");
  };

  // Lấy token (nếu cần cho API confirm)
  const getToken = () => {
    for (let i = 0; i < localStorage.length; i++) {
      const val = localStorage.getItem(localStorage.key(i));
      if (!val) continue;
      if (val.startsWith("eyJ") && val.includes(".")) return val;
      try {
        const parsed = JSON.parse(val);
        if (parsed.token?.startsWith("eyJ")) return parsed.token;
        if (parsed.accessToken?.startsWith("eyJ")) return parsed.accessToken;
      // eslint-disable-next-line no-empty
      } catch {}
    }
    return null;
  };

  useEffect(() => {
    if (hasProcessed.current) return; // Đã xử lý rồi → không chạy lại khi reload

    const responseCode = params.get("vnp_ResponseCode");
    const txnRef = params.get("txnRef") || params.get("vnp_TxnRef") || "N/A";
    const transactionNo = params.get("vnp_TransactionNo") || "N/A";
    const amount = params.get("vnp_Amount")
      ? (Number(params.get("vnp_Amount")) / 100).toLocaleString("vi-VN") + " ₫"
      : "N/A";
    const bankCode = params.get("vnp_BankCode") || "N/A";
    const payDate = params.get("vnp_PayDate")
      ? new Date(
          `${params.get("vnp_PayDate").slice(0, 4)}-${params.get("vnp_PayDate").slice(4, 6)}-${params.get("vnp_PayDate").slice(6, 8)}T${params.get("vnp_PayDate").slice(8, 10)}:${params.get("vnp_PayDate").slice(10, 12)}:00`
        ).toLocaleString("vi-VN")
      : "N/A";

    const responseMap = {
      "00": {
        status: "success",
        title: "Thanh toán thành công!",
        message: "Đang xác nhận và tạo đơn hàng...",
      },
      "24": {
        status: "cancelled",
        title: "Bạn đã hủy thanh toán",
        message: "Giao dịch đã bị hủy theo yêu cầu của bạn.",
      },
      "01": { status: "failed", title: "Giao dịch chưa hoàn tất", message: "Vui lòng thử lại sau." },
      "02": { status: "failed", title: "Giao dịch bị lỗi", message: "Có lỗi xảy ra trong quá trình thanh toán." },
      "04": { status: "failed", title: "Giao dịch bị hoàn tiền", message: "Số tiền đã được hoàn lại." },
      "07": { status: "failed", title: "Giao dịch bị giữ tiền", message: "Ngân hàng đang giữ giao dịch, vui lòng liên hệ ngân hàng." },
      "09": { status: "failed", title: "Thẻ/Tài khoản bị khóa", message: "Thẻ hoặc tài khoản của bạn đang bị khóa." },
      "10": { status: "failed", title: "Không đủ tiền", message: "Tài khoản không đủ số dư để thực hiện giao dịch." },
      "11": { status: "failed", title: "Quá thời gian thanh toán", message: "Bạn đã để quá thời gian cho phép." },
      "13": { status: "failed", title: "Sai mã OTP", message: "Mã xác thực (OTP) không đúng." },
      "51": { status: "failed", title: "Không đủ số dư", message: "Tài khoản không đủ tiền." },
      "75": { status: "failed", title: "Ngân hàng bảo trì", message: "Ngân hàng đang bảo trì, vui lòng thử lại sau." },
      "79": { status: "failed", title: "Sai mật khẩu quá nhiều lần", message: "Bạn đã nhập sai mật khẩu quá số lần quy định." },
    };

    const info = responseMap[responseCode] || {
      status: "error",
      title: "Lỗi không xác định",
      message: `Mã lỗi từ VNPAY: ${responseCode || "Không có mã lỗi"}. Vui lòng liên hệ hỗ trợ.`,
    };

    setResult({
      status: info.status,
      title: info.title,
      message: info.message,
      details: {
        orderRef: txnRef,
        transactionNo,
        amount,
        bankCode,
        payDate,
        responseCode,
      },
    });

    // === XỬ LÝ THANH TOÁN THÀNH CÔNG (MÃ 00) ===
    if (responseCode === "00" && txnRef) {
      const confirmOrder = async () => {
        if (isConfirming || hasProcessed.current) return;
        setIsConfirming(true);
        hasProcessed.current = true;

        try {
          const tempOrderInfoJSON = localStorage.getItem("tempVNPayOrder");

          if (!tempOrderInfoJSON) {
            console.warn("Không tìm thấy tempVNPayOrder trong localStorage");
            setResult(prev => ({
              ...prev,
              status: "error",
              message: "Không tìm thấy thông tin đơn hàng. Vui lòng liên hệ hỗ trợ.",
            }));
            return;
          }

          const tempOrderInfo = JSON.parse(tempOrderInfoJSON);

          if (tempOrderInfo.tempTxnRef !== txnRef) {
            console.warn("txnRef không khớp với tempOrderInfo");
            setResult(prev => ({
              ...prev,
              status: "error",
              message: "Thông tin giao dịch không hợp lệ.",
            }));
            return;
          }

          const res = await axios.post(
            "http://localhost:5000/api/admindonhang/xac-nhan-vnpay",
            { txnRef, tempOrderInfo },
            { headers: { Authorization: `Bearer ${getToken()}` } }
          );

          if (res.data.success) {
            // === CLEAR DATA HOÀN TOÀN SAU KHI THÀNH CÔNG ===
            clearPaymentData();

            setResult(prev => ({
              ...prev,
              message: "Đơn hàng đã được tạo thành công! Giỏ hàng đã được làm trống.",
            }));

            // Tự động về trang chủ sau 5 giây
            setTimeout(() => {
              navigate("/");
            }, 5000);
          } else {
            console.error("Backend trả về success: false", res.data);
            setResult(prev => ({
              ...prev,
              status: "error",
              message: "Thanh toán thành công nhưng tạo đơn hàng thất bại. Vui lòng liên hệ hỗ trợ.",
            }));
          }
        } catch (err) {
          console.error("Lỗi xác nhận đơn hàng:", err);
          setResult(prev => ({
            ...prev,
            status: "error",
            message: "Hệ thống gặp lỗi khi tạo đơn hàng. Giỏ hàng vẫn được giữ lại để bạn thử lại.",
          }));
        } finally {
          setIsConfirming(false);
        }
      };

      confirmOrder();
    } else {
      // === THANH TOÁN THẤT BẠI HOẶC HỦY → CHỈ XÓA TEMP ORDER, GIỮ GIỎ HÀNG ===
      clearPaymentData(); // Vẫn xóa temp để tránh lỗi lần sau, giữ cart để thử lại
      hasProcessed.current = true;
    }
  }, [location.search, navigate]);

  const getIconAndColor = () => {
    switch (result.status) {
      case "success":
        return { icon: "bi-check-circle-fill", color: "text-success", bg: "bg-success-subtle" };
      case "cancelled":
        return { icon: "bi-dash-circle-fill", color: "text-warning", bg: "bg-warning-subtle" };
      case "failed":
      case "error":
        return { icon: "bi-x-circle-fill", color: "text-danger", bg: "bg-danger-subtle" };
      default:
        return { icon: "bi-hourglass-split", color: "text-primary", bg: "bg-primary-subtle" };
    }
  };

  const { icon, color, bg } = getIconAndColor();

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center" style={{ paddingTop: "10%" }}>
          <div className="col-lg-6 col-md-8 col-12">
            <div className={`card shadow-lg border-0 rounded-4 overflow-hidden ${bg}`}>
              {/* Header */}
              <div className="card-header bg-white text-center py-5 border-0">
                <i className={`bi ${icon} display-1 ${color}`}></i>
                <h2 className={`mt-4 fw-bold ${color}`}>{result.title}</h2>
                <p className="mt-3 text-muted fs-5">{result.message}</p>

                {isConfirming && (
                  <div className="mt-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Đang tạo đơn hàng...</p>
                  </div>
                )}

                {result.status === "success" && !isConfirming && (
                  <p className="mt-3 text-success small">
                    <i className="bi bi-info-circle me-2"></i>
                    Trang sẽ tự động chuyển về trang chủ sau 5 giây...
                  </p>
                )}
              </div>

              {/* Body - Chi tiết giao dịch */}
              <div className="card-body bg-white">
                <h5 className="mb-4 text-center text-muted">Thông tin giao dịch</h5>
                <div className="row g-3 text-start">
                  <div className="col-5 fw-medium text-muted">Mã tham chiếu:</div>
                  <div className="col-7">{result.details.orderRef}</div>

                  <div className="col-5 fw-medium text-muted">Mã giao dịch VNPAY:</div>
                  <div className="col-7">{result.details.transactionNo}</div>

                  <div className="col-5 fw-medium text-muted">Số tiền:</div>
                  <div className="col-7 fw-bold text-danger">{result.details.amount}</div>

                  <div className="col-5 fw-medium text-muted">Ngân hàng:</div>
                  <div className="col-7">{result.details.bankCode}</div>

                  <div className="col-5 fw-medium text-muted">Thời gian:</div>
                  <div className="col-7">{result.details.payDate}</div>

                  <div className="col-5 fw-medium text-muted">Mã phản hồi:</div>
                  <div className="col-7">{result.details.responseCode}</div>
                </div>
              </div>

              {/* Footer - Nút hành động */}
              <div className="card-footer bg-white border-0 text-center py-4">
                <div className="d-flex flex-wrap gap-3 justify-content-center">
                  <button
                    onClick={() => navigate("/")}
                    className="btn btn-outline-secondary btn-lg px-5 rounded-pill"
                  >
                    <i className="bi bi-house me-2"></i> Về trang chủ
                  </button>

                  {result.status === "success" && (
                    <button
                      onClick={() => navigate("/profile")}
                      className="btn btn-success btn-lg px-5 rounded-pill shadow"
                    >
                      <i className="bi bi-bag-check me-2"></i> Xem đơn hàng
                    </button>
                  )}

                  {(result.status === "failed" || result.status === "cancelled" || result.status === "error") && (
                    <button
                      onClick={() => navigate("/cart")}
                      className="btn btn-warning btn-lg px-5 rounded-pill"
                    >
                      <i className="bi bi-cart me-2"></i> Quay lại giỏ hàng
                    </button>
                  )}
                </div>

                <p className="mt-4 text-muted small">
                  Cảm ơn bạn đã sử dụng dịch vụ thanh toán VNPAY ❤️
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VNPayResult;