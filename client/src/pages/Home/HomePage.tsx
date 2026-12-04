import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import { MovieCard } from '../../components/common/MovieCard';
import { Spinner } from '../../components/common/Spinner';
import type { IApiResponse, IMovie } from '../../types';

export const HomePage = () => {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axiosClient.get<IApiResponse<IMovie[]>>('/movies');
        setMovies(res.data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Không thể tải danh sách phim');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // TODO (TV1): Xây dựng Hero Banner, tách tab Phim đang chiếu / Sắp chiếu và tối ưu giao diện trang chủ

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 p-8 text-white shadow-md">
        <h1 className="text-3xl font-bold tracking-tight">Chào mừng đến với Mini Cinema</h1>
        <p className="mt-2 max-w-2xl text-sm text-rose-50">
          Bộ khung khởi tạo dự án đã kết nối sẵn API Backend, Auth JWT, Redux Toolkit và Tailwind CSS v4.
        </p>
        <div className="mt-4">
          <Link
            to="/movies"
            className="inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
          >
            Khám phá kho phim
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Kiểm tra kết nối API Phim
          </h2>
          {!loading && !error && (
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Đã tải thành công {movies.length} phim từ /api/movies
            </span>
          )}
        </div>

        {loading && <Spinner label="Đang kết nối tới /api/movies..." />}

        {error && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            Chưa kết nối được API Backend ({error}). Hãy kiểm tra server đang chạy và đã chạy{' '}
            <code>npm run seed</code>.
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {movies.slice(0, 4).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
