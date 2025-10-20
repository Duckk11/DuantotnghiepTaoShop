import mongoose from "mongoose";
import Product from "../models/product.js";
import Category from "../models/category.js";

function formatVND(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

// Format price  sản phẩm
function formatProducts(products) {
  return products.map(product => ({
    ...product.toObject(),
    price: formatVND(product.price)
  }));
}

// Lấy tất cả sản phẩm
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.status(200).json({
      success: true,
      message: "Lấy danh sách sản phẩm thành công",
      data: formatProducts(products),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy danh sách sản phẩm",
      error: error.message,
    });
  }
};
//Done
// Tạo sản phẩm mới/admin
export const createProduct = async (req, res) => {
  try {
    const { name, sku, price, category, stock, imageUrl, description } = req.body;

    // req`.body bắt buộc
    if (!name || !sku || price == null || !category) {
      return res.status(400).json({
        success: false,
        message: "name, sku, price, category là bắt buộc",
      });
    }

    // check img bắt buộc đủ 5 hình
    if (!Array.isArray(imageUrl) || imageUrl.length !== 5) {
      return res.status(400).json({
        success: false,
        message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
      });
    }

    // Kiểm tra SKU trùng
    const existed = await Product.findOne({ sku });
    if (existed) {
      return res.status(409).json({
        success: false,
        message: "SKU đã tồn tại",
      });
    }

    const categoryObj = await Category.findById(category);
    if (!categoryObj) {
      return res.status(400).json({
        success: false,
        message: "Category không tồn tại",
      });
    }

    // Tạo sản phẩm mới
    const newProduct = new Product({
      name,
      sku,
      price,
      category,
      stock: stock || 0,
      imageUrl,
      description,
    });

    const savedProduct = await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Tạo sản phẩm thành công",
      data: {
        ...savedProduct.toObject(),
        price: formatVND(savedProduct.price)
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "❌ Lỗi tạo sản phẩm",
      error: error.message,
    });
  }
};
//Done
// Xóa sản phẩm theo _id admin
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
      data: {
        ...deletedProduct.toObject(),
        price: formatVND(deletedProduct.price)
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi xóa sản phẩm",
      error: error.message,
    });
  }
};
//Done
//Load products theo category _id admin / users
export const getProductsByCategoryId = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const products = await Product.find({ category: categoryId }).populate("category");
    res.status(200).json({
      success: true,
      message: "Lấy danh sách sản phẩm theo category thành công",
      data: formatProducts(products),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy danh sách sản phẩm theo category",
      error: error.message,
    });
  }
};
export const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    // convert categoryId string  sang ObjectId
    const categoryObjectId = new mongoose.Types.ObjectId(categoryId);

    const products = await Product.find({ category: categoryObjectId }).populate("category");
    res.status(200).json({
      success: true,
      message: "Lấy sản phẩm theo category thành công",
      data: formatProducts(products),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy danh sách sản phẩm theo category",
      error: error.message,
    });
  }
};
//test  http://localhost:5000/api/products/category/idcategory
//Done

//lấy thông tin sản phẩm theo id detaile sản phẩm users/admin
export const getProductById = async (req, res) => {
  try {
    const { _id } = req.params;
    const product = await Product.findById(_id).populate("category");
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại",
      });
    }
    res.status(200).json({
      success: true,
      message: "Lấy thông tin sản phẩm thành công",
      data: {
        ...product.toObject(),
        price: formatVND(product.price)
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy thông tin sản phẩm",
      error: error.message,
    });
  }
};
//Done
//edit thông tin sản phẩm đã lấy theo _id admin
export const editProductById = async (req, res) => {
  try {
    const { _id } = req.params;
    const updateData = req.body;

    // Nếu có trường price thì kiểm tra hợp lệ
    if (updateData.price !== undefined && updateData.price < 0) {
      return res.status(400).json({
        success: false,
        message: "Giá tiền không hợp lệ",
      });
    }

    // Nếu có imageUrl thì kiểm tra đúng 5 hình
    if (updateData.imageUrl && (!Array.isArray(updateData.imageUrl) || updateData.imageUrl.length !== 5)) {
      return res.status(400).json({
        success: false,
        message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(_id, updateData, { new: true }).populate("category");
    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại",
      });
    }
    res.status(200).json({
      success: true,
      message: "Cập nhật sản phẩm thành công",
      data: {
        ...updatedProduct.toObject(),
        price: formatVND(updatedProduct.price)
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "❌ Lỗi cập nhật sản phẩm",
      error: error.message,
    });
  }
};
//Done