export const getCoupons = async (_req, res) => {
  // TODO (TV5): lấy danh sách tất cả mã giảm giá cho Admin
  return res.status(501).json({
    success: false,
    message: 'Chức năng lấy danh sách mã giảm giá chưa được triển khai (TODO TV5)',
  });
};

export const createCoupon = async (_req, res) => {
  // TODO (TV5): tạo mã giảm giá mới (code uppercase, discountPercent, maxDiscount, expiresAt)
  return res.status(501).json({
    success: false,
    message: 'Chức năng tạo mã giảm giá chưa được triển khai (TODO TV5)',
  });
};

export const updateCoupon = async (_req, res) => {
  // TODO (TV5): cập nhật hoặc bật/tắt trạng thái isActive của mã giảm giá
  return res.status(501).json({
    success: false,
    message: 'Chức năng cập nhật mã giảm giá chưa được triển khai (TODO TV5)',
  });
};

export const deleteCoupon = async (_req, res) => {
  // TODO (TV5): xóa mã giảm giá theo req.params.id
  return res.status(501).json({
    success: false,
    message: 'Chức năng xóa mã giảm giá chưa được triển khai (TODO TV5)',
  });
};
