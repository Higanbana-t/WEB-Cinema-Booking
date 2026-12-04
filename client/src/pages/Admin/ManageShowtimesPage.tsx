export const ManageShowtimesPage = () => {
  // TODO (TV4):
  // 1. Hiển thị bảng danh sách suất chiếu theo ngày / phòng / phim (GET /api/showtimes)
  // 2. Form tạo suất chiếu mới (POST /api/showtimes) và hiển thị thông báo lỗi nếu bị chồng giờ trong cùng phòng
  // 3. Xóa suất chiếu (DELETE /api/showtimes/:id)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Quản lý suất chiếu (Placeholder — TV4)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV4): Xây dựng bảng suất chiếu, tạo suất chiếu chống chồng giờ và xóa suất chiếu qua <code>/api/showtimes</code>.
      </p>
    </div>
  );
};
