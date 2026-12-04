export const MoviesPage = () => {
  // TODO (TV1):
  // 1. Ô tìm kiếm kết hợp custom hook useDebounce
  // 2. Bộ lọc theo thể loại, trạng thái (now_showing / coming_soon), ngày chiếu
  // 3. Phân trang kết quả gọi GET /api/movies và hiển thị danh sách bằng MovieCard

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Danh sách phim (Placeholder — TV1)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV1): Xây dựng tìm kiếm phim với <code>useDebounce</code>, lọc thể loại, lọc ngày chiếu và phân trang.
      </p>
    </div>
  );
};
