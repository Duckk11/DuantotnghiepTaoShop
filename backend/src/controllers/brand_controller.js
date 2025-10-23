import Brand from "../models/brand.js";

// Lấy tất cả brand
export const getAllBrands = async (req, res) => {
  try {
    const brands = await Brand.find(); 
    res.status(200).json({
      success: true,
      count: brands.length,
      data: brands,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy danh sách brand",
      error: error.message,
    });
  }
};
//Done

