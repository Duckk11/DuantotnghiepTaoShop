import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// --- Voucher Schema ---
const voucherSchema = new mongoose.Schema({
  code: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true },
});

// --- User Schema ---
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  name: { type: String, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true },
  phoneNumber: { type: String, trim: true },
  address: { type: String, trim: true },
  role: {
    type: String,
    enum: ["admin", "user", "staff"],
    default: "user",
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
});

// ✅ Hash password trước khi lưu (chỉ hash khi tạo mới hoặc đổi thủ công)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  // Nếu chưa có "name" thì tự ghép
  if (!this.name && this.firstName && this.lastName) {
    this.name = `${this.firstName} ${this.lastName}`;
  }

  next();
});

// ✅ So sánh mật khẩu khi login
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
