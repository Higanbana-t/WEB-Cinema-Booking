export const ManageMoviesPage = () => {
  // TODO (TV4):
  // 1. Hiển thị bảng danh sách phim từ GET /api/movies
  // 2. Tạo Modal thêm / chỉnh sửa phim (POST /api/movies, PUT /api/movies/:id)
  // 3. Xác nhận xóa phim (DELETE /api/movies/:id)

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Quản lý phim (Placeholder — TV4)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV4): Xây dựng bảng quản lý phim và CRUD qua API <code>/api/movies</code>.
      </p>
    </div>
  );
};
