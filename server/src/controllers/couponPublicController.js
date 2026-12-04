export const validateCoupon = async (_req, res) => {
  // TODO (TV3): kiểm tra mã giảm giá tồn tại, isActive, còn hạn expiresAt và tính số tiền giảm
  return res.status(501).json({
    success: false,
    message: 'Chức năng kiểm tra mã giảm giá chưa được triển khai (TODO TV3)',
  });
};
