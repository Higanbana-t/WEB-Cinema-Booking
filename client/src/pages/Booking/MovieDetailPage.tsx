import { useParams } from 'react-router-dom';
import './MovieDetailPage.css';

export const MovieDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // TODO (TV2):
  // 1. Gọi GET /api/movies/:id lấy thông tin chi tiết phim và nhúng Trailer YouTube (Modal hoặc iframe)
  // 2. Gọi GET /api/showtimes?movieId=:id lấy danh sách suất chiếu, nhóm & lọc theo từng ngày
  // 3. Khi người dùng chọn một suất chiếu, điều hướng sang /booking/:showtimeId

  return (
    <div className="movie-detail-page">
      <h1 className="movie-detail-page__title">
        Chi tiết phim &amp; Lịch chiếu (Placeholder — TV2)
      </h1>
      <p className="movie-detail-page__text">
        Movie ID hiện tại: <code>{id}</code>
      </p>
      <p className="movie-detail-page__text">
        TODO (TV2): Hiển thị poster, mô tả, trailer YouTube và lịch chiếu theo ngày cho phim này.
      </p>
    </div>
  );
};
