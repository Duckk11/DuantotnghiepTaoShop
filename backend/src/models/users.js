import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const voucherSchema = new mongoose.Schema({
  code: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiryDate: { type: Date, required: true }, // thời hạn hết hạn
});

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  name: { // vẫn giữ trường name nếu muốn, có thể là concat của firstName + lastName
    type: String,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    trim: true,
  },
  address: {
    type: String,
    trim: true,
  },
  role: {
    type: String,
    enum: ["admin", "user", "staff"],
    default: "user",
  },
  vouchers: {
    type: [voucherSchema], // mảng voucher object
    default: [],
  },
  age: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  resetToken: { type: String },
  resetTokenExpire: { type: Date },
});

// Hash password trước khi lưu
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);

  // Tự động set trường name nếu chưa có
  if (!this.name && this.firstName && this.lastName) {
    this.name = `${this.firstName} ${this.lastName}`;
  }

  next();
});

const User = mongoose.model("User", userSchema);
export default User;
