

import mongoose from "mongoose";
import Voucher from "../models/Voucher.js";
import User from "../models/users.js";

export const getVouchers = async (req, res) => {
  try {
    const vouchers = await Voucher.find({})
      .populate("userId", "name email phoneNumber avatar")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: vouchers.length,
      data: vouchers,
    });
  } catch (error) {
    console.error("Lỗi lấy danh sách voucher:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi lấy danh sách voucher",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// @desc    Tạo voucher mới (Admin)
export const createVoucher = async (req, res) => {
  try {
    const {
      code,
      discountType,
      discountValue,
      usageLimit = 1,
      userId,
      startDate,
      endDate,
      minOrderValue = 0,
      applicableProducts = [],
      applicableCategories = [],
      isActive = true,
    } = req.body;

    // Validate bắt buộc
    if (!code || !discountType || !discountValue || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Thiếu các trường bắt buộc: code, discountType, discountValue, startDate, endDate",
      });
    }

    const normalizedCode = code.toUpperCase().trim();

    // Kiểm tra trùng code
    const existingVoucher = await Voucher.findOne({ code: normalizedCode });
    if (existingVoucher) {
      return res.status(400).json({
        success: false,
        message: `Mã voucher "${normalizedCode}" đã tồn tại`,
      });
    }

    // Validate discountType
    if (!["percentage", "fixed"].includes(discountType)) {
      return res.status(400).json({
        success: false,
        message: "discountType phải là 'percentage' hoặc 'fixed'",
      });
    }

    // Nếu có userId → kiểm tra tồn tại
    if (userId) {
      if (!mongoose.Types.ObjectId.isValid(userId)) {
        return res.status(400).json({
          success: false,
          message: "userId không hợp lệ",
        });
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Không tìm thấy người dùng với ID này",
        });
      }
    }

    // Tạo voucher
    const voucher = await Voucher.create({
      code: normalizedCode,
      discountType,
      discountValue,
      usageLimit,
      usedCount: 0,
      usedByUserCount: 0,
      userId: userId || null,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      minOrderValue,
      applicableProducts,
      applicableCategories,
      isActive,
    });

    await voucher.populate("userId", "name email phoneNumber avatar");

    res.status(201).json({
      success: true,
      message: "Tạo voucher thành công",
      data: voucher,
    });
  } catch (error) {
    console.error("Lỗi tạo voucher:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Dữ liệu không hợp lệ",
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: "Lỗi server khi tạo voucher",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// @desc    Cập nhật voucher (Admin)
export const updateVoucher = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "ID voucher không hợp lệ",
      });
    }

    const voucher = await Voucher.findById(req.params.id);
    if (!voucher) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy voucher",
      });
    }

    const {
      code,
      discountType,
      discountValue,
      usageLimit,
      userId,
      startDate,
      endDate,
      minOrderValue,
      applicableProducts,
      applicableCategories,
      isActive,
    } = req.body;

    if (code) {
      const normalizedCode = code.toUpperCase().trim();
      if (normalizedCode !== voucher.code) {
        const existing = await Voucher.findOne({
          code: normalizedCode,
          _id: { $ne: voucher._id },
        });
        if (existing) {
          return res.status(400).json({
            success: false,
            message: `Mã voucher "${normalizedCode}" đã được sử dụng`,
          });
        }
      }
      voucher.code = normalizedCode;
    }

    if (userId !== undefined) {
      if (userId) {
        if (!mongoose.Types.ObjectId.isValid(userId)) {
          return res.status(400).json({
            success: false,
            message: "userId không hợp lệ",
          });
        }
        const user = await User.findById(userId);
        if (!user) {
          return res.status(404).json({
            success: false,
            message: "Không tìm thấy người dùng với ID này",
          });
        }
        voucher.userId = userId;
      } else {
        voucher.userId = null;
        voucher.usedByUserCount = 0;
      }
    }

    if (discountType !== undefined) {
      if (!["percentage", "fixed"].includes(discountType)) {
        return res.status(400).json({
          success: false,
          message: "discountType phải là 'percentage' hoặc 'fixed'",
        });
      }
      voucher.discountType = discountType;
    }

    if (discountValue !== undefined) voucher.discountValue = discountValue;
    if (usageLimit !== undefined) voucher.usageLimit = usageLimit;
    if (startDate) voucher.startDate = new Date(startDate);
    if (endDate) voucher.endDate = new Date(endDate);
    if (minOrderValue !== undefined) voucher.minOrderValue = minOrderValue;
    if (applicableProducts !== undefined) voucher.applicableProducts = applicableProducts;
    if (applicableCategories !== undefined) voucher.applicableCategories = applicableCategories;
    if (isActive !== undefined) voucher.isActive = isActive;

    await voucher.save();
    await voucher.populate("userId", "name email phoneNumber avatar");

    res.json({
      success: true,
      message: "Cập nhật voucher thành công",
      data: voucher,
    });
  } catch (error) {
    console.error("Lỗi cập nhật voucher:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Dữ liệu không hợp lệ",
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: "Lỗi server khi cập nhật voucher",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// @desc    Xóa voucher (Admin)
export const deleteVoucher = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "ID voucher không hợp lệ",
      });
    }

    const voucher = await Voucher.findById(req.params.id);
    if (!voucher) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy voucher để xóa",
      });
    }

    await Voucher.deleteOne({ _id: req.params.id });

    res.json({
      success: true,
      message: "Xóa voucher thành công",
    });
  } catch (error) {
    console.error("Lỗi xóa voucher:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi xóa voucher",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

// ==================== TÌM KIẾM USER CHO MODAL TẠO VOUCHER ====================
export const searchUsersForVoucher = async (req, res) => {
  try {
    const { q } = req.query;

    // Validate query
    if (!q || q.trim().length < 2) {
      return res.json({
        success: true,
        message: "Query quá ngắn",
        data: [],
      });
    }

    const searchQuery = q.trim();
    const searchRegex = new RegExp(searchQuery, "i"); // Không phân biệt hoa thường

    // Tìm theo tên, email, số điện thoại
    const users = await User.find({
      $or: [
        { name: searchRegex },
        { email: searchRegex },
        { phoneNumber: searchRegex },
      ],
    })
      .select("name email phoneNumber avatar") // Chỉ lấy các field cần thiết
      .limit(10) 
      .sort({ name: 1 }); 

    res.json({
      success: true,
      data: users,
      count: users.length,
    });
  } catch (error) {
    console.error("Lỗi tìm kiếm user cho voucher:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi tìm kiếm người dùng",
    });
  }
};

// @desc    Lấy chi tiết một voucher theo ID (Admin)
export const getVoucherById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ID voucher không hợp lệ",
      });
    }

    // Tìm voucher và populate thông tin user nếu có
    const voucher = await Voucher.findById(id)
      .populate("userId", "name email phoneNumber avatar _id");

    if (!voucher) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy voucher với ID này",
      });
    }

    res.json({
      success: true,
      data: voucher,
    });
  } catch (error) {
    console.error("Lỗi lấy chi tiết voucher:", error);
    res.status(500).json({
      success: false,
      message: "Lỗi server khi lấy thông tin voucher",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};