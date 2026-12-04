import mongoose from 'mongoose';

const showtimeSchema = new mongoose.Schema(
  {
    movieId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie',
      required: [true, 'Vui lòng chọn phim'],
    },
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: [true, 'Vui lòng chọn phòng chiếu'],
    },
    startTime: {
      type: Date,
      required: [true, 'Vui lòng nhập thời gian bắt đầu'],
    },
    endTime: {
      type: Date,
      required: [true, 'Vui lòng nhập thời gian kết thúc'],
    },
    bookedSeats: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Showtime = mongoose.model('Showtime', showtimeSchema);

export default Showtime;
