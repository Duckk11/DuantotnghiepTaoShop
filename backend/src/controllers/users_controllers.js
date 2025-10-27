import User from "../models/users.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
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

    if (!body?.name || !body?.email || !body?.password) {
      return res.status(400).json({
        success: false,
        message: "❌ name, email, password là bắt buộc",
      });
    }
    

    const { name, email, password, age, role, phoneNumber, address } = body;

    const existed = await User.findOne({ email });
    if (existed) {
      return res.status(409).json({
        success: false,
        message: " Email đã tồn tại",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      age,
      role: role || "user", // mặc định là user nếu không gửi role
      phoneNumber,
      address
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
// export const loginUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if ((!email && !name) || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Vui lòng nhập email hoặc name và password",
//       });
//     }

//     // Tìm user theo email hoặc name
//     const user = await User.findOne(email ? { email } : { name });
//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "User không tồn tại",
//       });
//     }

//     // Kiểm tra password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Sai mật khẩu",
//       });
//     }

//     // Tạo JWT token
//     const token = jwt.sign(
//       { _id: user._id, email: user.email, name: user.name },
//       process.env.JWT_SECRET || "@Ch3ntz1n",
//       { expiresIn: "1d" }
//     );

//     // Ẩn password trước khi trả về client
//     const userResponse = user.toObject();
//     delete userResponse.password;

//     res.status(200).json({
//       success: true,
//       message: "Đăng nhập thành công",
//       data: userResponse,
//       token: token,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Error login",
//       error: error.message,
//     });
//   }
// };

// export const loginUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if ((!email && !name) || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Vui lòng nhập email hoặc name và password",
//       });
//     }

//     const user = await User.findOne(email ? { email } : { name });
//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "User không tồn tại",
//       });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Sai mật khẩu",
//       });
//     }

//     const token = jwt.sign(
//       {
//         _id: user._id,
//         email: user.email,
//         name: user.name,
//         role: user.role, 
//       },
//       process.env.JWT_SECRET || "Ch3ntz1n",
//       { expiresIn: "1d" }
//     );

//     const userResponse = user.toObject();
//     delete userResponse.password;

//     res.status(200).json({
//       success: true,
//       message: "Đăng nhập thành công",
//       role: user.role, 
//       token: token,
//       data: userResponse,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Error login",
//       error: error.message,
//     });
//   }
// };


export const loginUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Kiểm tra thông tin đầu vào
    if ((!email && !name) || !password) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập email hoặc tên đăng nhập và mật khẩu.",
      });
    }

    // Tìm user theo email hoặc name
    const user = await User.findOne(email ? { email } : { name });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Người dùng không tồn tại.",
      });
    }

    // So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Sai mật khẩu.",
      });
    }

    // ✅ Kiểm tra role nếu có truyền trong body
    if (role && user.role !== role) {
      return res.status(403).json({
        success: false,
        message: `Tài khoản không có quyền đăng nhập với vai trò "${role}".`,
      });
    }

    // Tạo JWT token
    const token = jwt.sign(
      {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      process.env.JWT_SECRET || "Ch3ntz1n",
      { expiresIn: "1d" }
    );

    // Xóa mật khẩu khỏi kết quả trả về
    const userResponse = user.toObject();
    delete userResponse.password;

    // Gửi phản hồi thành công
    res.status(200).json({
      success: true,
      message: "Đăng nhập thành công.",
      token,
      role: user.role,
      isAdmin: user.role === "admin", // Thêm trường này
      data: userResponse,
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

// //login admin
// export const loginAdmin = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Vui lòng nhập email và password",
//       });
//     }

//     // Tìm admin theo email
//     const admin = await User.findOne({ email, role: "admin" });
//     if (!admin) {
//       return res.status(401).json({
//         success: false,
//         message: "Admin không tồn tại",
//       });
//     }

//     // Kiểm tra password
//     const isMatch = await bcrypt.compare(password, admin.password);
//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Sai mật khẩu",
//       });
//     }

//     // Tạo JWT token
//     const token = jwt.sign(
//       { _id: admin._id, email: admin.email, name: admin.name },
//       process.env.JWT_SECRET || "your_jwt_secret_key",
//       { expiresIn: "1d" }
//     );

//     // Ẩn password trước khi trả về client
//     const adminResponse = admin.toObject();
//     delete adminResponse.password;

//     res.status(200).json({
//       success: true,
//       message: "Đăng nhập admin thành công",
//       data: adminResponse,
//       token: token,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Error login admin",
//       error: error.message,
//     });
//   }
// };
// //Done

// //logout admin
// export const logoutAdmin = async (req, res) => {
//   try {
//     const token = req.headers.authorization?.split(" ")[1] || req.body.token;
//     const { _id } = req.body;

//     if (!token || !_id) {
//       return res.status(400).json({
//         success: false,
//         message: "Thiếu token hoặc _id",
//       });
//     }

//     // dùng token để kiểm tra _id
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       if (decoded._id !== _id) {
//         return res.status(401).json({
//           success: false,
//           message: "Token không hợp lệ cho admin này",
//         });
//       }
//     } catch (err) {
//       return res.status(401).json({
//         success: false,
//         message: "Token không hợp lệ hoặc đã hết hạn",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Đăng xuất admin thành công",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Error logout admin",
//       error: error.message,
//     });
//   }
// };
// //Done