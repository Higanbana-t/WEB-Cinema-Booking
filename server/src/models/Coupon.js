import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Vui lòng nhập mã giảm giá'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    discountPercent: {
      type: Number,
      required: [true, 'Vui lòng nhập phần trăm giảm'],
      min: [1, 'Phần trăm giảm tối thiểu 1%'],
      max: [100, 'Phần trăm giảm tối đa 100%'],
    },
    maxDiscount: {
      type: Number,
      required: [true, 'Vui lòng nhập mức giảm tối đa'],
      min: [0, 'Mức giảm tối đa không được âm'],
    },
    expiresAt: {
      type: Date,
      required: [true, 'Vui lòng nhập ngày hết hạn'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Coupon = mongoose.model('Coupon', couponSchema);

export default Coupon;
