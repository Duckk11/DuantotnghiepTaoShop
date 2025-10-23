import mongoose from "mongoose";

const brandSchema = new mongoose.Schema(
  {
    BrandName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      unique: true,
    },
    Country: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    LogoURL: {
      type: String,
      trim: true,
      maxlength: 255,
    },
  },
  { versionKey: false }
);

const Brand = mongoose.model("Brand", brandSchema);
export default Brand;
