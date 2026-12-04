export const updateProfile = async (_req, res) => {
  // TODO (TV3): cập nhật thông tin cá nhân (name) cho req.user.id
  return res.status(501).json({
    success: false,
    message: 'Chức năng cập nhật hồ sơ chưa được triển khai (TODO TV3)',
  });
};

export const changePassword = async (_req, res) => {
  // TODO (TV3): kiểm tra mật khẩu cũ (bcrypt.compare), băm và cập nhật mật khẩu mới
  return res.status(501).json({
    success: false,
    message: 'Chức năng đổi mật khẩu chưa được triển khai (TODO TV3)',
  });
};
