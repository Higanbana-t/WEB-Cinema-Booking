export const createMovie = async (_req, res) => {
  // TODO (TV4): CRUD phim kèm Zod validation (tạo slug duy nhất và thêm phim mới)
  return res.status(501).json({
    success: false,
    message: 'Chức năng thêm phim chưa được triển khai (TODO TV4)',
  });
};

export const updateMovie = async (_req, res) => {
  // TODO (TV4): CRUD phim kèm Zod validation (cập nhật thông tin phim theo id)
  return res.status(501).json({
    success: false,
    message: 'Chức năng cập nhật phim chưa được triển khai (TODO TV4)',
  });
};

export const deleteMovie = async (_req, res) => {
  // TODO (TV4): CRUD phim kèm Zod validation (xóa phim theo id, kiểm tra ràng buộc suất chiếu)
  return res.status(501).json({
    success: false,
    message: 'Chức năng xóa phim chưa được triển khai (TODO TV4)',
  });
};
