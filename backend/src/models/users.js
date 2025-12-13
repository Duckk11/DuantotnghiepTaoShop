// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// // --- Voucher Schema ---
// const voucherSchema = new mongoose.Schema({
//   code: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
//   expiryDate: { type: Date, required: true },
// });

// // --- User Schema ---
// const userSchema = new mongoose.Schema({
//   firstName: { type: String, required: true, trim: true },
//   lastName: { type: String, required: true, trim: true },
//   name: { type: String, trim: true },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     trim: true,
//   },
//   password: { type: String, required: true },
//   phoneNumber: { type: String, trim: true },
//   address: { type: String, trim: true },
//   role: {
//     type: String,
//     enum: ["User", "Admin"],  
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
//   refreshToken: { type: String }, // Lưu refresh token hiện tại
//   lastActivity: { type: Date, default: Date.now }, // Theo dõi hoạt động
// });

// // ✅ Hash password trước khi lưu (chỉ hash khi tạo mới hoặc đổi thủ công)
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);

//   // Nếu chưa có "name" thì tự ghép
//   if (!this.name && this.firstName && this.lastName) {
//     this.name = `${this.firstName} ${this.lastName}`;
//   }

//   next();
// });

// // ✅ So sánh mật khẩu khi login
// userSchema.methods.comparePassword = async function (enteredPassword) {
//   return bcrypt.compare(enteredPassword, this.password);
// };

// const User = mongoose.model("User", userSchema);
// export default User;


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