export const getRevenueStats = async (_req, res) => {
  // TODO (TV5): Aggregation Pipeline $group theo phim và theo ngày (lọc booking status: 'confirmed')
  return res.status(501).json({
    success: false,
    message: 'Chức năng thống kê doanh thu chưa được triển khai (TODO TV5)',
  });
};
