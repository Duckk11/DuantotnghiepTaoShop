
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// --- Voucher Schema (giữ nguyên) ---
const voucherSchema = new mongoose.Schema({
  code: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true },
});

// --- User Schema – ĐÃ CẬP NHẬT ĐỊA CHỈ CHI TIẾT ---
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  name: { type: String, trim: true }, // tự động ghép từ firstName + lastName
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  phoneNumber: { type: String, trim: true },

  // ĐỊA CHỈ CHI TIẾT MỚI – 4 CẤP (dùng cho giỏ hàng, hồ sơ, giao hàng)
  diaChiChiTiet: { type: String, trim: true },     // Số nhà, tên đường
  phuongXa:      { type: String, trim: true },     // Phường/Xã
  maPhuongXa:    { type: String },                 // Mã phường (tính phí ship sau này)
  quanHuyen:     { type: String, trim: true },     // Quận/Huyện
  maQuanHuyen:   { type: String },
  tinhThanh:     { type: String, trim: true },     // Tỉnh/Thành phố
  maTinhThanh:   { type: String },

  // Giữ lại field cũ để tương thích (có thể bỏ sau này)
  address: { type: String, trim: true }, // sẽ tự động cập nhật từ 4 trường trên

  role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User",
  },
  vouchers: {
    type: [voucherSchema],
    default: [],
  },
  age: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  resetOTP: { type: String },
  resetOTPExpire: { type: Date },
  refreshToken: { type: String },
  lastActivity: { type: Date, default: Date.now },
});

// Hash password trước khi lưu
userSchema.pre("save", async function (next) {
  // Chỉ hash khi password bị thay đổi
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  // Tự động tạo `name` nếu chưa có
  if (!this.name && this.firstName && this.lastName) {
    this.name = `${this.firstName} ${this.lastName}`.trim();
  }

  // Tự động tạo chuỗi địa chỉ đầy đủ để lưu vào field `address` (giữ tương thích cũ)
  const parts = [
    this.diaChiChiTiet,
    this.phuongXa,
    this.quanHuyen,
    this.tinhThanh,
  ].filter(Boolean);

  if (parts.length > 0) {
    this.address = parts.join(", ");
  }

  next();
});

// So sánh mật khẩu
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Export model
const User = mongoose.model("User", userSchema);
export default User;

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// // --- Voucher Schema (giữ nguyên) ---
// const voucherSchema = new mongoose.Schema({
//   code: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
//   expiryDate: { type: Date, required: true },
// });

// // --- User Schema – ĐÃ CẬP NHẬT ---
// const userSchema = new mongoose.Schema({
//   firstName: { type: String, required: true, trim: true },
//   lastName: { type: String, required: true, trim: true },
//   name: { type: String, trim: true }, // tự động ghép từ firstName + lastName
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true,
//   },
//   password: { type: String, required: true },
//   phoneNumber: { type: String, trim: true },

//   // ĐỊA CHỈ CHI TIẾT (4 cấp)
//   diaChiChiTiet: { type: String, trim: true },
//   phuongXa: { type: String, trim: true },
//   maPhuongXa: { type: String },
//   quanHuyen: { type: String, trim: true },
//   maQuanHuyen: { type: String },
//   tinhThanh: { type: String, trim: true },
//   maTinhThanh: { type: String },

//   // Giữ lại field cũ để tương thích
//   address: { type: String, trim: true },

//   // THÊM TRƯỜNG STATUS
//   status: {
//     type: String,
//     enum: ["active", "inactive", "banned", "pending"], // bạn có thể tùy chỉnh thêm
//     default: "active",
//   },

//   role: {
//     type: String,
//     enum: ["User", "Admin"],
//     default: "User",
//   },

//   vouchers: {
//     type: [voucherSchema],
//     default: [],
//   },

//   age: { type: String },
//   isActive: { type: Boolean, default: true },
//   createdAt: { type: Date, default: Date.now },
//   resetOTP: { type: String },
//   resetOTPExpire: { type: Date },
//   refreshToken: { type: String },
//   lastActivity: { type: Date, default: Date.now },
// });

// // Hash password trước khi lưu
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();

//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);

//   // Tự động tạo name
//   if (!this.name && this.firstName && this.lastName) {
//     this.name = `${this.firstName} ${this.lastName}`.trim();
//   }

//   // Tự động tạo chuỗi address cũ để tương thích
//   const parts = [
//     this.diaChiChiTiet,
//     this.phuongXa,
//     this.quanHuyen,
//     this.tinhThanh,
//   ].filter(Boolean);
//   if (parts.length > 0) {
//     this.address = parts.join(", ");
//   }

//   next();
// });

// // So sánh mật khẩu
// userSchema.methods.comparePassword = async function (enteredPassword) {
//   return bcrypt.compare(enteredPassword, this.password);
// };

// // === VIRTUAL POPULATE ĐẾN ĐƠN HÀNG ===
// // Cho phép lấy danh sách đơn hàng của user mà không cần lưu mảng _id trong user
// userSchema.virtual("donHangs", {
//   ref: "DonHang",           // tên model DonHang (phải đúng chính tả model của bạn)
//   localField: "_id",        // trường trong User
//   foreignField: "user",     // trường trong DonHang trỏ về user (user: ObjectId)
//   justOne: false,           // trả về mảng đơn hàng
// });

// // Bật virtuals khi chuyển sang JSON hoặc Object (rất quan trọng!)
// userSchema.set("toJSON", { virtuals: true });
// userSchema.set("toObject", { virtuals: true });

// // Export model
// const User = mongoose.model("User", userSchema);

// export default User;