export const getRooms = async (_req, res) => {
  // TODO (TV4): Lấy danh sách tất cả phòng chiếu
  return res.status(501).json({
    success: false,
    message: 'Chức năng lấy danh sách phòng chưa được triển khai (TODO TV4)',
  });
};

export const getRoomById = async (_req, res) => {
  // TODO (TV4): Lấy chi tiết phòng chiếu theo req.params.id
  return res.status(501).json({
    success: false,
    message: 'Chức năng xem chi tiết phòng chưa được triển khai (TODO TV4)',
  });
};

export const createRoom = async (_req, res) => {
  // TODO (TV4): Tạo phòng chiếu mới (validate rows, cols, vipRows, normalPrice, vipPrice)
  return res.status(501).json({
    success: false,
    message: 'Chức năng tạo phòng chiếu chưa được triển khai (TODO TV4)',
  });
};

export const updateRoom = async (_req, res) => {
  // TODO (TV4): Cập nhật thông tin phòng chiếu theo req.params.id
  return res.status(501).json({
    success: false,
    message: 'Chức năng cập nhật phòng chiếu chưa được triển khai (TODO TV4)',
  });
};

export const deleteRoom = async (_req, res) => {
  // TODO (TV4): Xóa phòng chiếu theo req.params.id
  return res.status(501).json({
    success: false,
    message: 'Chức năng xóa phòng chiếu chưa được triển khai (TODO TV4)',
  });
};
