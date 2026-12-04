import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vui lòng nhập tên phòng chiếu'],
      unique: true,
      trim: true,
    },
    rows: {
      type: Number,
      required: [true, 'Vui lòng nhập số hàng ghế'],
      min: [1, 'Số hàng ghế phải lớn hơn 0'],
    },
    cols: {
      type: Number,
      required: [true, 'Vui lòng nhập số cột ghế'],
      min: [1, 'Số cột ghế phải lớn hơn 0'],
    },
    vipRows: {
      type: [String],
      default: [],
    },
    normalPrice: {
      type: Number,
      required: [true, 'Vui lòng nhập giá ghế thường'],
      min: [0, 'Giá vé không được âm'],
    },
    vipPrice: {
      type: Number,
      required: [true, 'Vui lòng nhập giá ghế VIP'],
      min: [0, 'Giá vé không được âm'],
    },
  },
  {
    timestamps: true,
  }
);

const Room = mongoose.model('Room', roomSchema);

export default Room;
