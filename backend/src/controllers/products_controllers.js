

// import mongoose from "mongoose";
// import Product from "../models/product.js";
// import Category from "../models/category.js";

// function formatVND(price) {
//   return price.toLocaleString("vi-VN") + "đ";
// }

// // Format sản phẩm, giữ isFlashSale
// function formatProducts(products) {
//   return products.map(product => ({
//     ...product.toObject(),
//     price: formatVND(product.price),
//     isFlashSale: product.isFlashSale || false,
//   }));
// }

// // Lấy tất cả sản phẩm
// export const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find().populate("category");
//     res.status(200).json({
//       success: true,
//       message: "Lấy danh sách sản phẩm thành công",
//       data: formatProducts(products),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi lấy danh sách sản phẩm",
//       error: error.message,
//     });
//   }
// };

// // Tạo sản phẩm mới
// export const createProduct = async (req, res) => {
//   try {
//     const { name, sku, price, category, stock, imageUrl, description, isFlashSale } = req.body;

//     if (!name || !sku || price == null || !category) {
//       return res.status(400).json({
//         success: false,
//         message: "name, sku, price, category là bắt buộc",
//       });
//     }

//     if (!Array.isArray(imageUrl) || imageUrl.length !== 5) {
//       return res.status(400).json({
//         success: false,
//         message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
//       });
//     }

//     const existed = await Product.findOne({ sku });
//     if (existed) {
//       return res.status(409).json({
//         success: false,
//         message: "SKU đã tồn tại",
//       });
//     }

//     const categoryObj = await Category.findById(category);
//     if (!categoryObj) {
//       return res.status(400).json({
//         success: false,
//         message: "Category không tồn tại",
//       });
//     }

//     const newProduct = new Product({
//       name,
//       sku,
//       price,
//       category,
//       stock: stock || 0,
//       imageUrl,
//       description,
//       isFlashSale: isFlashSale || false, // thêm flash sale
//     });

//     const savedProduct = await newProduct.save();

//     res.status(201).json({
//       success: true,
//       message: "Tạo sản phẩm thành công",
//       data: {
//         ...savedProduct.toObject(),
//         price: formatVND(savedProduct.price),
//         isFlashSale: savedProduct.isFlashSale,
//       },
//     });
//   } catch (error) {
//     console.error("❌ Lỗi tạo sản phẩm:", error);
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi khi tạo sản phẩm",
//       error: error.message,
//     });
//   }
// };

// // Xóa sản phẩm theo _id
// export const deleteProductById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const deletedProduct = await Product.findByIdAndDelete(_id);
//     if (!deletedProduct)
//       return res.status(404).json({
//         success: false,
//         message: "Sản phẩm không tồn tại",
//       });
//     res.status(200).json({
//       success: true,
//       message: "Xóa sản phẩm thành công",
//       data: {
//         ...deletedProduct.toObject(),
//         price: formatVND(deletedProduct.price),
//         isFlashSale: deletedProduct.isFlashSale || false,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi xóa sản phẩm",
//       error: error.message,
//     });
//   }
// };

// // Load products theo category
// export const getProductsByCategoryId = async (req, res) => {
//   try {
//     const { categoryId } = req.params;
//     const products = await Product.find({ category: categoryId }).populate("category");
//     res.status(200).json({
//       success: true,
//       message: "Lấy danh sách sản phẩm theo category thành công",
//       data: formatProducts(products),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi lấy danh sách sản phẩm theo category",
//       error: error.message,
//     });
//   }
// };

// // Lấy sản phẩm theo category (với ObjectId)
// export const getProductsByCategory = async (req, res) => {
//   try {
//     const { categoryId } = req.params;
//     const categoryObjectId = new mongoose.Types.ObjectId(categoryId);
//     const products = await Product.find({ category: categoryObjectId }).populate("category");
//     res.status(200).json({
//       success: true,
//       message: "Lấy sản phẩm theo category thành công",
//       data: formatProducts(products),
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi lấy danh sách sản phẩm theo category",
//       error: error.message,
//     });
//   }
// };

// // Lấy thông tin sản phẩm theo id
// export const getProductById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const product = await Product.findById(_id).populate("category");
//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Sản phẩm không tồn tại",
//       });
//     }
//     res.status(200).json({
//       success: true,
//       message: "Lấy thông tin sản phẩm thành công",
//       data: {
//         ...product.toObject(),
//         price: formatVND(product.price),
//         isFlashSale: product.isFlashSale || false,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi lấy thông tin sản phẩm",
//       error: error.message,
//     });
//   }
// };

// // Edit thông tin sản phẩm
// export const editProductById = async (req, res) => {
//   try {
//     const { _id } = req.params;
//     const updateData = req.body;

//     if (updateData.price !== undefined && updateData.price < 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Giá tiền không hợp lệ",
//       });
//     }

//     if (updateData.imageUrl && (!Array.isArray(updateData.imageUrl) || updateData.imageUrl.length !== 5)) {
//       return res.status(400).json({
//         success: false,
//         message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
//       });
//     }

//     // Cho phép cập nhật isFlashSale
//     const updatedProduct = await Product.findByIdAndUpdate(_id, updateData, { new: true }).populate("category");
//     if (!updatedProduct) {
//       return res.status(404).json({
//         success: false,
//         message: "Sản phẩm không tồn tại",
//       });
//     }
//     res.status(200).json({
//       success: true,
//       message: "Cập nhật sản phẩm thành công",
//       data: {
//         ...updatedProduct.toObject(),
//         price: formatVND(updatedProduct.price),
//         isFlashSale: updatedProduct.isFlashSale || false,
//       },
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: "❌ Lỗi cập nhật sản phẩm",
//       error: error.message,
//     });
//   }
// };

// // Lấy sản phẩm Flash Sale


// export const getFlashSaleProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ isFlashSale: true }).populate("category");

//     // ✅ Debug dữ liệu trả về
//     console.log("Flash Sale Products:", products);

//     res.status(200).json({
//       success: true,
//       message: "Lấy danh sách sản phẩm Flash Sale thành công",
//       data: formatProducts(products),
//     });
//   } catch (error) {
//     console.error("🔥 Lỗi getFlashSaleProducts:", error);
//     res.status(500).json({
//       success: false,
//       message: "❌ Lỗi lấy danh sách Flash Sale",
//       error: error.message,
//     });
//   }
// };

import mongoose from "mongoose";
import Product from "../models/product.js";
import Category from "../models/category.js";

function formatVND(price) {
  return price.toLocaleString("vi-VN") + "đ";
}

// ✅ Format sản phẩm (giữ specifications)
function formatProducts(products) {
  return products.map(product => ({
    ...product.toObject(),
    price: formatVND(product.price),
    isFlashSale: product.isFlashSale || false,
    specifications: product.specifications || {}  // ✅ giữ specs
  }));
}

// ✅ Lấy tất cả sản phẩm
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

// ✅ Tạo sản phẩm mới
export const createProduct = async (req, res) => {
  try {
    const { name, sku, price, category, stock, imageUrl, description, isFlashSale, specifications } = req.body;

    if (!name || !sku || price == null || !category) {
      return res.status(400).json({
        success: false,
        message: "name, sku, price, category là bắt buộc",
      });
    }

    if (!Array.isArray(imageUrl) || imageUrl.length !== 5) {
      return res.status(400).json({
        success: false,
        message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
      });
    }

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

    const newProduct = new Product({
      name,
      sku,
      price,
      category,
      stock: stock || 0,
      imageUrl,
      description,
      isFlashSale: isFlashSale || false,
      specifications: specifications || {}  // ✅ Thêm specs vào DB
    });

    const savedProduct = await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Tạo sản phẩm thành công",
      data: {
        ...savedProduct.toObject(),
        price: formatVND(savedProduct.price),
        isFlashSale: savedProduct.isFlashSale,
        specifications: savedProduct.specifications
      },
    });
  } catch (error) {
    console.error("❌ Lỗi tạo sản phẩm:", error);
    res.status(500).json({
      success: false,
      message: "❌ Lỗi khi tạo sản phẩm",
      error: error.message,
    });
  }
};

// ✅ Xóa sản phẩm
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
      message: "Xóa sản phẩm thành công",
      data: {
        ...deletedProduct.toObject(),
        price: formatVND(deletedProduct.price),
        isFlashSale: deletedProduct.isFlashSale || false,
        specifications: deletedProduct.specifications || {}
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

// ✅ Load products theo category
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

// ✅ Lấy sản phẩm theo ObjectId
export const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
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

// ✅ Lấy sản phẩm theo id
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
        price: formatVND(product.price),
        isFlashSale: product.isFlashSale || false,
        specifications: product.specifications || {}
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

// ✅ Edit sản phẩm (cho phép update specifications)
export const editProductById = async (req, res) => {
  try {
    const { _id } = req.params;
    const updateData = req.body;

    if (updateData.price !== undefined && updateData.price < 0) {
      return res.status(400).json({
        success: false,
        message: "Giá tiền không hợp lệ",
      });
    }

    if (updateData.imageUrl && (!Array.isArray(updateData.imageUrl) || updateData.imageUrl.length !== 5)) {
      return res.status(400).json({
        success: false,
        message: "imageUrl phải là mảng gồm đúng 5 đường dẫn hình ảnh",
      });
    }

    // ✅ Cập nhật specifications không cần validate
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
        price: formatVND(updatedProduct.price),
        isFlashSale: updatedProduct.isFlashSale || false,
        specifications: updatedProduct.specifications || {}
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

// ✅ Lấy sản phẩm Flash Sale
export const getFlashSaleProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFlashSale: true }).populate("category");

    console.log("Flash Sale Products:", products);

    res.status(200).json({
      success: true,
      message: "Lấy danh sách sản phẩm Flash Sale thành công",
      data: formatProducts(products),
    });
  } catch (error) {
    console.error("🔥 Lỗi getFlashSaleProducts:", error);
    res.status(500).json({
      success: false,
      message: "❌ Lỗi lấy danh sách Flash Sale",
      error: error.message,
    });
  }
};
