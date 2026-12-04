import { useParams } from 'react-router-dom';

export const MovieDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // TODO (TV2):
  // 1. Gọi GET /api/movies/:id lấy thông tin chi tiết phim và nhúng Trailer YouTube (Modal hoặc iframe)
  // 2. Gọi GET /api/showtimes?movieId=:id lấy danh sách suất chiếu, nhóm & lọc theo từng ngày
  // 3. Khi người dùng chọn một suất chiếu, điều hướng sang /booking/:showtimeId

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 dark:border-slate-700 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
        Chi tiết phim &amp; Lịch chiếu (Placeholder — TV2)
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Movie ID hiện tại: <code>{id}</code>
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        TODO (TV2): Hiển thị poster, mô tả, trailer YouTube và lịch chiếu theo ngày cho phim này.
      </p>
    </div>
  );
};
