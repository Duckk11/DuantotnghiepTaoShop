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
// export const createUser = async (req, res) => {
//   try {
//     const body = req.body; 

//     if (!body?.name || !body?.email || !body?.password) {
//       return res.status(400).json({
//         success: false,
//         message: "❌ name, email, password là bắt buộc",
//       });
//     }

//     const { name, email, password, age, role, phoneNumber, address } = body;

//     const existed = await User.findOne({ email });
//     if (existed) {
//       return res.status(409).json({
//         success: false,
//         message: "Email đã tồn tại",
//       });
//     }

//     // Tạo voucher đầu tiên với timeout 7 ngày
//     const generateVoucher = () => {
//       const randomString = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6 ký tự hex
//       return {
//         code: `TAO${randomString}`,
//         createdAt: new Date(),
//         expiryDate: new Date(Date.now() + 7*24*60*60*1000), // hết hạn sau 7 ngày
//       };
//     };

//     const newUser = new User({
//       name,
//       email,
//       password, // middleware sẽ hash
//       age,
//       role: role || "user",
//       phoneNumber,
//       address,
//       vouchers: [generateVoucher()], // voucher đầu tiên có timeout
//     });

//     const savedUser = await newUser.save();

//     // Ẩn password trước khi trả về client
//     const userResponse = savedUser.toObject();
//     delete userResponse.password;

//     res.status(201).json({
//       success: true,
//       message: "✅ Tạo user thành công",
//       data: userResponse,
//     });
//   } catch (error) {
//     console.error("❌ Lỗi khi tạo user:", error);
//     res.status(400).json({
//       success: false,
//       message: "❌ Error creating user",
//       error: error.message,
//     });
//   }
// };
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
//Done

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

    // Tạo mã reset token (có thể dùng JWT hoặc random string)
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpire = Date.now() + 15 * 60 * 1000; // 15 phút

    // Lưu token vào user (cần thêm trường trong model nếu muốn xác thực token)
    user.resetToken = resetToken;
    user.resetTokenExpire = resetTokenExpire;
    await user.save();

    // Tạo link reset password
    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}&email=${email}`;

    // Cấu hình nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "quachdangkhoa5656@gmail.com", // đổi thành email của bạn
        pass: "rgad cism gudc imao",    // dùng app password, không phải mật khẩu gmail thường
      },
    });

    // Nội dung email
    const mailOptions = {
      from: '"Support" <quachdangkhoa5656@gmail.com>',
      to: email,
      subject: "Yêu cầu đặt lại mật khẩu",
      html: `
        <p>Chào ${user.name || user.email},</p>
        <p>Bạn vừa yêu cầu đặt lại mật khẩu. Nhấn vào link bên dưới để đặt lại:</p>
        <a href="${resetLink}">${resetLink}</a>
        <p>Link này sẽ hết hạn sau 15 phút.</p>
      `,
    };

    // Gửi email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Đã gửi email đặt lại mật khẩu. Vui lòng kiểm tra hộp thư.",
    });
  } catch (error) {
    console.error("❌ Error forgot password:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi gửi email đặt lại mật khẩu.",
      error: error.message,
    });
  }
};
