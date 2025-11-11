import Category from "../models/category.js";

// load (category) dùng trong admin / users
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      success: true,
      message: "✅ Lấy danh sách category thành công",
      data: categories,
    });
  } catch (error) {
    console.log("❌ Lỗi khi lấy danh sách category:", error); // 👉 log chi tiết lỗi ra console

    res.status(500).json({
      success: false,
      message: "❌ Error retrieving categories",
      error: error.message,
    });
  }
};

//Done
// New(category) dùng admin
export const createCategory = async (req, res) => {
  try {
    const { category_name, description } = req.body;

    // 1️⃣ Kiểm tra dữ liệu bắt buộc
    if (!category_name) {
      return res.status(400).json({
        success: false,
        message: "❌ category_name là bắt buộc",
      });
    }

    // 2️⃣ Kiểm tra category_name đã tồn tại chưa
    const existed = await Category.findOne({ category_name: category_name.trim() });
    if (existed) {
      return res.status(400).json({
        success: false,
        message: "❌ Category đã tồn tại",
      });
    }

    // 3️⃣ Tạo slug tự động (vd: "iPhone 15 Pro" -> "iphone-15-pro")
    const slug = category_name.trim().toLowerCase().replace(/\s+/g, "-");

    // 4️⃣ Tạo category mới
    const newCategory = new Category({
      category_name,
      description,
      slug,
    });

    // 5️⃣ Lưu vào MongoDB
    const savedCategory = await newCategory.save();

    // 6️⃣ Phản hồi thành công
    res.status(201).json({
      success: true,
      message: "✅ Tạo category thành công",
      data: savedCategory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi khi tạo category",
      error: error.message,
    });
  }
};
//Done
// Del(category) _ID
export const deleteCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Category.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Category không tồn tại",
      });
    }
    res.status(200).json({
      success: true,
      message: "Xóa category thành công",
      data: deleted,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi xóa category",
      error: error.message,
    });
  }
};
//Done
//edit category by id dùng admin
export const editCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_name, description } = req.body;

    if (!category_name) {
      return res.status(400).json({
        success: false,
        message: "❌ category_name là bắt buộc",
      });
    }

    // check category_name đã tồn tại chưa
    const existed = await Category.findOne({ category_name: category_name.trim() });
    if (existed) {
      return res.status(400).json({
        success: false,
        message: "❌ Category đã tồn tại",
      });
    }

    //update category
    const updatedCategory = await Category.findByIdAndUpdate(id, {
      category_name,
      description,
      slug: category_name.trim().toLowerCase().replace(/\s+/g, "-"),
    }, { new: true });

    if (!updatedCategory) {
      return res.status(404).json({
        success: false,
        message: "❌ Category không tồn tại",
      });
    }

    res.status(200).json({
      success: true,
      message: "✅ Cập nhật category thành công",
      data: updatedCategory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi khi cập nhật category",
      error: error.message,
    });
  }
};
//load edtail category by id dùng admin
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "❌ Category không tồn tại",
      });
    }
    res.status(200).json({
      success: true,
      message: "✅ Lấy thông tin category thành công",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi khi lấy thông tin category",
      error: error.message,
    });
  }
};