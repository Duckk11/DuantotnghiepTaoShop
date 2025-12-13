import User from "../models/users.js";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import crypto from "crypto";
// Lấy danh sách user dùng admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      success: true,
      message: "Lấy danh sách user thành công",
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error retrieving users",
      error: error.message,
    });
  }
};
// Done
// register
export const createUser = async (req, res) => {
  try {
    const body = req.body;

    // Kiểm tra các trường bắt buộc
    if (!body?.firstName || !body?.lastName || !body?.email || !body?.password) {
      return res.status(400).json({
        success: false,
        message: "❌ firstName, lastName, email, password là bắt buộc",
      });
    }

    const { firstName, lastName, email, password, age, role, phoneNumber, address } = body;

    // Kiểm tra email đã tồn tại
    const existed = await User.findOne({ email });
    if (existed) {
      return res.status(409).json({
        success: false,
        message: "Email đã tồn tại",
      });
    }

    // Tạo voucher đầu tiên với timeout 7 ngày
    const generateVoucher = () => {
      const randomString = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6 ký tự hex
      return {
        code: `TAO${randomString}`,
        createdAt: new Date(),
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // hết hạn sau 7 ngày
      };
    };

    // Tạo user mới
    const newUser = new User({
      firstName,
      lastName,
      name: `${firstName} ${lastName}`, // tự set name
      email,
      password, // middleware sẽ hash
      age,
      role: role || "user",
      phoneNumber,
      address,
      vouchers: [generateVoucher()], // voucher đầu tiên có timeout
    });

    const savedUser = await newUser.save();

    // Ẩn password trước khi trả về client
    const userResponse = savedUser.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      message: "✅ Tạo user thành công",
      data: userResponse,
    });
  } catch (error) {
    console.error("❌ Lỗi khi tạo user:", error);
    res.status(400).json({
      success: false,
      message: "❌ Error creating user",
      error: error.message,
    });
  }
};
// Done
// Xóa user theo _id dùng admin
export const deleteUserById = async (req, res) => {
  try {
    const { _id } = req.params;
    const deletedUser = await User.findByIdAndDelete(_id);
    if (!deletedUser)
      return res.status(404).json({
        success: false,
        message: "User không tồn tại",
      });
    res.status(200).json({
      success: true,
      message: "✅ Xóa user thành công",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error deleting user",
      error: error.message,
    });
  }
};
//Done
//Detail user theo _id
export const getUserById = async (req, res) => {
  try {
    const { _id } = req.params;
    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User không tồn tại",
      });
    }
    res.status(200).json({
      success: true,
      message: "Lấy chi tiết user thành công",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error retrieving user details",
      error: error.message,
    });
  }
};

// user _login
export const loginUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if ((!email && !name) || !password) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập email hoặc tên đăng nhập và mật khẩu.",
      });
    }

    const query = email ? { email: email.trim() } : { name: name.trim() };
    const user = await User.findOne(query);
    if (!user) {
      return res.status(401).json({ success: false, message: "Người dùng không tồn tại." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Sai mật khẩu." });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        success: false,
        message: `Tài khoản không có quyền đăng nhập với vai trò "${role}".`,
      });
    }

    const token = jwt.sign(
      { _id: user._id, email: user.email, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: pw, ...safeUser } = user.toObject();

    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công.",
      token,
      password,
      role: user.role,
      isAdmin: user.role === "admin",
      vouchers: user.vouchers, // trả luôn voucher
      data: safeUser,
    });
  } catch (error) {
    console.error("❌ Error login:", error);
    res.status(500).json({
      success: false,
      message: "Đã xảy ra lỗi trong quá trình đăng nhập.",
      error: error.message,
    });
  }
};
//Done
// user_logout
export const logoutUser = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1] || req.body.token;
    const { _id } = req.body;

    if (!token || !_id) {
      return res.status(400).json({
        success: false,
        message: "Thiếu token hoặc _id",
      });
    }

    // dùng token để kiểm tra _id
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded._id !== _id) {
        return res.status(401).json({
          success: false,
          message: "Token không hợp lệ cho user này",
        });
      }
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: "Token không hợp lệ hoặc đã hết hạn",
      });
    }

    res.status(200).json({
      success: true,
      message: "Đăng xuất thành công",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Error logout",
      error: error.message,
    });
  }
};
//Done

// API gửi email quên mật khẩu

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập email.",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email không tồn tại.",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOTP = otp;
    user.resetOTPExpire = Date.now() + 5 * 60 * 1000; // 5 phút
    await user.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "quachdangkhoa5656@gmail.com", // Gmail của bạn
        pass: "rgad cism gudc imao", // App password (16 ký tự) — KHÔNG phải mật khẩu Gmail
      },
    });

    // 5️⃣ Soạn nội dung email
    const mailOptions = {
      from: '"Support" <quachdangkhoa5656@gmail.com>',
      to: email,
      subject: "Mã OTP đặt lại mật khẩu",
      html: `
        <p>Xin chào ${user.name || user.email},</p>
        <p>Bạn vừa yêu cầu đặt lại mật khẩu.</p>
        <p>Mã OTP của bạn là:</p>
        <h2 style="color: #2e6c80">${otp}</h2>
        <p>OTP này có hiệu lực trong <b>5 phút</b>.</p>
        <p>Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "✅ Đã gửi mã OTP đến email của bạn.",
    });
  } catch (error) {
    console.error("❌ Error forgot password:", error);
    res.status(500).json({
      success: false,
      message: "❌ Lỗi gửi mã OTP.",
      error: error.message,
    });
  }
};

// kiểm tra mã OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập đầy đủ email và mã OTP.",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy người dùng với email này.",
      });
    }

    if (user.resetOTP !== otp) {
      return res.status(400).json({
        success: false,
        message: "Mã OTP không chính xác.",
      });
    }

    if (user.resetOTPExpire < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "Mã OTP đã hết hạn. Vui lòng yêu cầu mã mới.",
      });
    }

    // ✅ OTP hợp lệ
    res.status(200).json({
      success: true,
      message: "✅ Mã OTP hợp lệ. Bạn có thể đặt lại mật khẩu.",
    });

  } catch (error) {
    console.error("❌ Lỗi khi kiểm tra OTP:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi khi kiểm tra OTP.",
      error: error.message,
    });
  }
};

// reset password
export const resetPassword = async (req, res) => {
  try {
    console.log("🔹 Received reset password request body:", req.body);

    // ✅ Chỉ nhận email và newPassword (không cần OTP nữa)
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      const responseData = {
        success: false,
        message: "❌ Thiếu email hoặc mật khẩu mới.",
      };
      console.log("🔹 Response data (missing fields):", responseData);
      return res.status(400).json(responseData);
    }

    // ✅ Tìm user
    const user = await User.findOne({ email: email.toLowerCase() });
    console.log("🔹 User found:", user);

    if (!user) {
      const responseData = {
        success: false,
        message: "❌ Không tìm thấy người dùng.",
      };
      console.log("🔹 Response data (user not found):", responseData);
      return res.status(404).json(responseData);
    }

    // ✅ Hash mật khẩu mới
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    console.log("🔹 Hashed password:", hashedPassword);

    // ✅ Cập nhật password và xóa OTP (nếu còn)
    const updatedUser = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { 
        password: hashedPassword,
        resetOTP: undefined,
        resetOTPExpire: undefined,
      },
      { new: true }
    );

    console.log("🔹 Updated user:", updatedUser);

    const responseData = {
      success: true,
      message: "✅ Đổi mật khẩu thành công!",
    };
    console.log("🔹 Response data (success):", responseData);

    res.json(responseData);

  } catch (err) {
    console.error("❌ Lỗi resetPassword:", err);
    const responseData = {
      success: false,
      message: "❌ Lỗi server khi đổi mật khẩu.",
      error: err.message,
    };
    console.log("🔹 Response data (server error):", responseData);
    res.status(500).json(responseData);
  }
};

// Update thông tin user
export const updateUserById = async (req, res) => {
  try {
    const { _id } = req.params;
    const { firstName, lastName, name, email, phoneNumber, address } = req.body;

    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User không tồn tại" });
    }

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.name = name || user.name;
    user.email = email || user.email;
    user.phoneNumber = phoneNumber || user.phoneNumber;
    user.address = address || user.address;

    const updated = await user.save();

    res.status(200).json({
      success: true,
      message: "Cập nhật thông tin user thành công",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi khi cập nhật thông tin user",
      error: error.message,
    });
  }
};

// PUT /api/users/change-password/:_id
export const changePassword = async (req, res) => {
  try {
    const { _id } = req.params;
    const { currentPassword, newPassword } = req.body;

    console.log("🔐 Change password for user:", _id);

    const user = await User.findById(_id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User không tồn tại" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Mật khẩu hiện tại không đúng" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    res.json({ success: true, message: "Đổi mật khẩu thành công" });
  } catch (error) {
    console.error("❌ Lỗi khi đổi mật khẩu:", error);
    res.status(500).json({ success: false, message: "Lỗi máy chủ", error: error.message });
  }
};


// // controllers/authController.js
// import User from "../models/users.js";
// import bcrypt from "bcryptjs";
// import nodemailer from "nodemailer";
// import jwt from "jsonwebtoken";
// import crypto from "crypto";

// // ====================== TOKEN HELPER ======================
// const generateAccessToken = (user) => {
//   return jwt.sign(
//     {
//       _id: user._id,
//       email: user.email,
//       name: user.name || `${user.firstName} ${user.lastName}`,
//       role: user.role,
//     },
//     process.env.JWT_SECRET,
//     { expiresIn: "7d" } // 7 ngày – cực thoải mái khi viết đánh giá
//   );
// };

// const generateRefreshToken = (user) => {
//   return jwt.sign(
//     { _id: user._id },
//     process.env.REFRESH_TOKEN_SECRET,
//     { expiresIn: "30d" }
//   );
// };

// // ====================== 1. LẤY DANH SÁCH USER ======================
// export const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select("-password -refreshToken");
//     res.status(200).json({
//       success: true,
//       message: "Lấy danh sách user thành công",
//       data: users,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Lỗi khi lấy danh sách user",
//       error: error.message,
//     });
//   }
// };

// // ====================== 2. ĐĂNG KÝ ======================
// export const createUser = async (req, res) => {
//   try {
//     const body = req.body;

//     if (!body?.firstName || !body?.lastName || !body?.email || !body?.password) {
//       return res.status(400).json({
//         success: false,
//         message: "firstName, lastName, email, password là bắt buộc",
//       });
//     }

//     const { firstName, lastName, email, password, age, role, phoneNumber, address } = body;

//     const existed = await User.findOne({ email });
//     if (existed) {
//       return res.status(409).json({
//         success: false,
//         message: "Email đã tồn tại",
//       });
//     }

//     const generateVoucher = () => {
//       const randomString = crypto.randomBytes(3).toString("hex").toUpperCase();
//       return {
//         code: `TAO${randomString}`,
//         createdAt: new Date(),
//         expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//       };
//     };

//     const newUser = new User({
//       firstName,
//       lastName,
//       name: `${firstName} ${lastName}`,
//       email,
//       password,
//       age,
//       role: role || "user",
//       phoneNumber,
//       address,
//       vouchers: [generateVoucher()],
//     });

//     const savedUser = await newUser.save();
//     const userResponse = savedUser.toObject();
//     delete userResponse.password;
//     delete userResponse.refreshToken;

//     res.status(201).json({
//       success: true,
//       message: "Tạo user thành công",
//       data: userResponse,
//     });
//   } catch (error) {
//     console.error("Lỗi khi tạo user:", error);
//     res.status(400).json({
//       success: false,
//       message: "Lỗi tạo user",
//       error: error.message,
//     });
//   }
// };

// // ====================== 3. XÓA USER ======================
// export const deleteUserById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const deletedUser = await User.findByIdAndDelete(_id);
//     if (!deletedUser)
//       return res.status(404).json({
//         success: false,
//         message: "User không tồn tại",
//       });
//     res.status(200).json({
//       success: true,
//       message: "Xóa user thành công",
//       data: deletedUser,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Lỗi xóa user",
//       error: error.message,
//     });
//   }
// };

// // ====================== 4. CHI TIẾT USER ======================
// export const getUserById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const user = await User.findById(_id).select("-password -refreshToken");
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User không tồn tại",
//       });
//     }
//     res.status(200).json({
//       success: true,
//       message: "Lấy chi tiết user thành công",
//       data: user,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Lỗi lấy thông tin user",
//       error: error.message,
//     });
//   }
// };

// // ====================== 5. LOGIN (ĐÃ CẬP NHẬT REFRESH TOKEN) ======================
// export const loginUser = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     if ((!email && !name) || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Vui lòng nhập email hoặc tên đăng nhập và mật khẩu.",
//       });
//     }

//     const query = email ? { email: email.trim() } : { name: name.trim() };
//     const user = await User.findOne(query);
//     if (!user || !user.isActive) {
//       return res.status(401).json({ success: false, message: "Tài khoản không tồn tại hoặc bị khóa." });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Sai mật khẩu." });
//     }

//     if (role && user.role !== role) {
//       return res.status(403).json({
//         success: false,
//         message: `Không có quyền đăng nhập với vai trò "${role}".`,
//       });
//     }

//     // Tạo Access Token + Refresh Token
//     const accessToken = generateAccessToken(user);
//     const refreshToken = generateRefreshToken(user);

//     // Lưu refreshToken vào DB
//     user.refreshToken = refreshToken;
//     user.lastActivity = new Date();
//     await user.save();

//     // Gửi refreshToken qua httpOnly cookie (siêu an toàn)
//     res.cookie("refreshToken", refreshToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 30 * 24 * 60 * 60 * 1000, // 30 ngày
//     });

//     const { password: pw, refreshToken: rt, ...safeUser } = user.toObject();

//     res.status(200).json({
//       success: true,
//       message: "Đăng nhập thành công!",
//       accessToken,
//       role: user.role,
//       isAdmin: user.role === "admin",
//       vouchers: user.vouchers,
//       data: safeUser,
//     });
//   } catch (error) {
//     console.error("Lỗi login:", error);
//     res.status(500).json({ success: false, message: "Lỗi server", error: error.message });
//   }
// };

// // ====================== 6. REFRESH TOKEN (MỚI - QUAN TRỌNG NHẤT) ======================
// // export const refreshToken = async (req, res) => {
// //   try {
// //     const oldRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

// //     if (!oldRefreshToken) {
// //       return res.status(401).json({ success: false, message: "Không có refresh token" });
// //     }

// //     const decoded = jwt.verify(oldRefreshToken, process.env.REFRESH_TOKEN_SECRET);
// //     const user = await User.findById(decoded._id);

// //     if (!user || user.refreshToken !== oldRefreshToken) {
// //       return res.status(401).json({ success: false, message: "Refresh token không hợp lệ" });
// //     }

// //     const newAccessToken = generateAccessToken(user);
// //     const newRefreshToken = generateRefreshToken(user);

// //     user.refreshToken = newRefreshToken;
// //     user.lastActivity = new Date();
// //     await user.save();

// //     res.cookie("refreshToken", newRefreshToken, {
// //       httpOnly: true,
// //       secure: process.env.NODE_ENV === "production",
// //       sameSite: "strict",
// //       maxAge: 30 * 24 * 60 * 60 * 1000,
// //     });

// //     res.json({
// //       success: true,
// //       accessToken: newAccessToken,
// //     });
// //   } catch (error) {
// //     console.log("Refresh token hết hạn:", error.message);
// //     res.status(401).json({ success: false, message: "Phiên hết hạn, vui lòng đăng nhập lại" });
// //   }
// // };

// export const refreshToken = async (req, res) => {
//   try {
//     const oldRefreshToken = req.cookies.refreshToken || req.body.refreshToken;

//     if (!oldRefreshToken) {
//       return res.status(401).json({ success: false, message: "Không có refresh token" });
//     }

//     const decoded = jwt.verify(oldRefreshToken, process.env.REFRESH_TOKEN_SECRET);
//     const user = await User.findById(decoded._id);

//     if (!user || user.refreshToken !== oldRefreshToken) {
//       return res.status(401).json({ success: false, message: "Refresh token không hợp lệ" });
//     }

//     const newAccessToken = generateAccessToken(user);
//     const newRefreshToken = generateRefreshToken(user);

//     user.refreshToken = newRefreshToken;
//     user.lastActivity = new Date();
//     await user.save();

//     // ✅ CONSOLE LOG KHI RESET TOKEN THÀNH CÔNG
//     console.log("✅ Reset refresh token thành công:", {
//       userId: user._id.toString(),
//       email: user.email,
//       time: new Date().toLocaleString(),
//     });

//     res.cookie("refreshToken", newRefreshToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 30 * 24 * 60 * 60 * 1000,
//     });

//     res.json({
//       success: true,
//       accessToken: newAccessToken,
//     });
//   } catch (error) {
//     console.log("Refresh token hết hạn:", error.message);
//     res.status(401).json({ success: false, message: "Phiên hết hạn, vui lòng đăng nhập lại" });
//   }
// };


// // ====================== 7. LOGOUT (CẬP NHẬT) ======================
// export const logoutUser = async (req, res) => {
//   try {
//     const userId = req.user?._id || req.body._id;
//     if (userId) {
//       await User.findByIdAndUpdate(userId, { $unset: { refreshToken: "" } });
//     }

//     res.clearCookie("refreshToken", {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//     });

//     res.json({ success: true, message: "Đăng xuất thành công" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi logout", error: error.message });
//   }
// };

// // ====================== 8. QUÊN MẬT KHẨU ======================
// export const forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;
//     if (!email) return res.status(400).json({ success: false, message: "Vui lòng nhập email." });

//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ success: false, message: "Email không tồn tại." });

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();
//     user.resetOTP = otp;
//     user.resetOTPExpire = Date.now() + 5 * 60 * 1000;
//     await user.save();

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "quachdangkhoa5656@gmail.com",
//         pass: "rgad cism gudc imao",
//       },
//     });

//     await transporter.sendMail({
//       from: '"Support" <quachdangkhoa5656@gmail.com>',
//       to: email,
//       subject: "Mã OTP đặt lại mật khẩu",
//       html: `<h2>Mã OTP: ${otp}</h2><p>Hiệu lực 5 phút</p>`,
//     });

//     res.json({ success: true, message: "Đã gửi mã OTP đến email" });
//   } catch (error) {
//     console.error("Lỗi gửi OTP:", error);
//     res.status(500).json({ success: false, message: "Lỗi gửi email" });
//   }
// };

// // ====================== 9. XÁC NHẬN OTP ======================
// export const verifyOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     const user = await User.findOne({ email, resetOTP: otp, resetOTPExpire: { $gt: Date.now() } });
//     if (!user) return res.status(400).json({ success: false, message: "OTP không hợp lệ hoặc đã hết hạn" });

//     res.json({ success: true, message: "OTP hợp lệ" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// // ====================== 10. ĐẶT LẠI MẬT KHẨU ======================
// export const resetPassword = async (req, res) => {
//   try {
//     const { email, newPassword } = req.body;
//     if (!email || !newPassword) return res.status(400).json({ success: false, message: "Thiếu thông tin" });

//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ success: false, message: "User không tồn tại" });

//     user.password = newPassword;
//     user.resetOTP = undefined;
//     user.resetOTPExpire = undefined;
//     await user.save();

//     res.json({ success: true, message: "Đặt lại mật khẩu thành công" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };

// // ====================== 11. CẬP NHẬT THÔNG TIN ======================
// export const updateUserById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const updates = req.body;

//     const user = await User.findByIdAndUpdate(_id, updates, { new: true }).select("-password -refreshToken");
//     if (!user) return res.status(404).json({ success: false, message: "User không tồn tại" });

//     res.json({ success: true, message: "Cập nhật thành công", data: user });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi cập nhật" });
//   }
// };

// // ====================== 12. ĐỔI MẬT KHẨU ======================
// export const changePassword = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const { currentPassword, newPassword } = req.body;

//     const user = await User.findById(_id);
//     if (!user) return res.status(404).json({ success: false, message: "User không tồn tại" });

//     const isMatch = await bcrypt.compare(currentPassword, user.password);
//     if (!isMatch) return res.status(400).json({ success: false, message: "Mật khẩu hiện tại sai" });

//     user.password = newPassword;
//     await user.save();

//     res.json({ success: true, message: "Đổi mật khẩu thành công" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Lỗi server" });
//   }
// };