export const createShowtime = async (_req, res) => {
  // TODO (TV4): chặn tạo suất chồng giờ trong cùng phòng, trả 409 (tính endTime theo duration phim)
  return res.status(501).json({
    success: false,
    message: 'Chức năng tạo suất chiếu chưa được triển khai (TODO TV4)',
  });
};

export const deleteShowtime = async (_req, res) => {
  // TODO (TV4): chặn xóa suất đã có người đặt vé
  return res.status(501).json({
    success: false,
    message: 'Chức năng xóa suất chiếu chưa được triển khai (TODO TV4)',
  });
};
