export const createBooking = async (_req, res) => {
  // TODO (TV3): chặn trùng ghế nguyên tử 409 bằng findOneAndUpdate $nin, tính tiền & coupon, tạo Booking
  return res.status(501).json({
    success: false,
    message: 'Chức năng đặt vé chưa được triển khai (TODO TV3)',
  });
};

export const getMyBookings = async (_req, res) => {
  // TODO (TV3): lấy danh sách vé của req.user.id (populate showtimeId -> movieId, roomId)
  return res.status(501).json({
    success: false,
    message: 'Chức năng xem vé của tôi chưa được triển khai (TODO TV3)',
  });
};

export const cancelBooking = async (_req, res) => {
  // TODO (TV3): kiểm tra trước giờ chiếu 2 tiếng và $pull nhả ghế
  return res.status(501).json({
    success: false,
    message: 'Chức năng hủy vé chưa được triển khai (TODO TV3)',
  });
};
