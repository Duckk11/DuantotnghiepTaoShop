import User from "../models/users.js";

// Lấy danh sách tất cả user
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

// Tạo user mới
export const createUser = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "name, email, password là bắt buộc",
      });
    }
    const existed = await User.findOne({ email });
    if (existed) {
      return res.status(409).json({
        success: false,
        message: "Email đã tồn tại",
      });
    }
    const newUser = new User({ name, email, password, age });
    const savedUser = await newUser.save();
    res.status(201).json({
      success: true,
      message: "Tạo user thành công",
      data: savedUser,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "❌ Error creating user",
      error: error.message,
    });
  }
};

// Xóa user theo _id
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
