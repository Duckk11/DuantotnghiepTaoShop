import Product from "../models/product.js";

// Lấy tất cả sản phẩm
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      success: true,
      message: "Lấy danh sách sản phẩm thành công",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy danh sách sản phẩm",
      error: error.message,
    });
  }
};

// Tạo sản phẩm mới
export const createProduct = async (req, res) => {
  try {
    const { name, sku, price } = req.body;
    if (!name || !sku || price == null) {
      return res.status(400).json({
        success: false,
        message: "name, sku, price là bắt buộc",
      });
    }
    const existed = await Product.findOne({ sku });
    if (existed) {
      return res.status(409).json({
        success: false,
        message: "SKU đã tồn tại",
      });
    }
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();
    res.status(201).json({
      success: true,
      message: "Tạo sản phẩm thành công",
      data: savedProduct,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "❌ Lỗi tạo sản phẩm",
      error: error.message,
    });
  }
};

// Xóa sản phẩm theo _id
export const deleteProductById = async (req, res) => {
  try {
    const { _id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(_id);
    if (!deletedProduct)
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại",
      });
    res.status(200).json({
      success: true,
      message: "✅ Xóa sản phẩm thành công",
      data: deletedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi xóa sản phẩm",
      error: error.message,
    });
  }
};